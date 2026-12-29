import * as topojson from 'topojson-client';
import type { GeometryCollection, Topology } from 'topojson-specification';
import worldAtlasRaw from 'world-atlas/countries-50m.json';
import { COUNTRY_BY_ID, type CountryMeta } from '../data/countries';

/**
 * Curated land-border corrections for microstates, enclaves, and tiny border segments
 * that 50m TopoJSON occasionally misses or mis-attaches (e.g., French Guiana is split out).
 */
const MANUAL_ADD_BORDERS: [string, string][] = [
  ['336', '380'], // Vatican City <-> Italy
  ['674', '380'], // San Marino <-> Italy
  ['492', '250'], // Monaco <-> France
  ['020', '250'], // Andorra <-> France
  ['020', '724'], // Andorra <-> Spain
  ['438', '040'], // Liechtenstein <-> Austria
  ['438', '756'], // Liechtenstein <-> Switzerland
  ['426', '710'], // Lesotho <-> South Africa
  ['096', '458'], // Brunei <-> Malaysia
  ['626', '360'], // Timor-Leste <-> Indonesia
  ['826', '372'], // UK <-> Ireland
  ['275', '376'], // Palestine <-> Israel
  ['275', '400'], // Palestine <-> Jordan
  ['275', '818'], // Palestine <-> Egypt
  ['072', '894'], // Botswana <-> Zambia (Kazungula border)
];

/** Remove overseas-territory border artifacts (e.g. France <-> Brazil/Suriname via French Guiana) */
const MANUAL_REMOVE_BORDERS: [string, string][] = [
  ['250', '076'], // France <-> Brazil (French Guiana is rendered as a separate territory)
  ['250', '740'], // France <-> Suriname
  ['528', '250'], // Netherlands <-> France (Saint Martin)
  ['724', '504'], // Spain <-> Morocco (Ceuta/Melilla enclaves aren't visible at globe scale)
  ['208', '124'], // Denmark <-> Canada (Hans Island)
];

let cachedAdjacency: Map<string, Set<string>> | null = null;

export function getBorderAdjacencyGraph(): Map<string, Set<string>> {
  if (cachedAdjacency) return cachedAdjacency;

  const topo = worldAtlasRaw as unknown as Topology<{
    countries: GeometryCollection<{ name: string }>;
  }>;

  const geoms = topo.objects.countries.geometries;
  const rawNeighbors = topojson.neighbors(geoms);

  // Map geometry index -> sovereign country ID (if sovereign)
  const indexToCountryId: (string | null)[] = geoms.map((g) => {
    const props = (g as { properties?: { name?: string } }).properties;
    const rawName = String(props?.name ?? '');
    const rawId = g.id !== undefined ? String(g.id) : null;
    if (rawName === 'Kosovo') return 'XKX';
    if (rawId === '036' && rawName !== 'Australia') return null;
    if (rawId && COUNTRY_BY_ID[rawId]) return rawId;
    return null;
  });

  const graph = new Map<string, Set<string>>();
  const ensure = (id: string) => {
    let set = graph.get(id);
    if (!set) {
      set = new Set<string>();
      graph.set(id, set);
    }
    return set;
  };

  for (let i = 0; i < rawNeighbors.length; i++) {
    const a = indexToCountryId[i];
    if (!a) continue;
    const setA = ensure(a);
    for (const j of rawNeighbors[i]) {
      const b = indexToCountryId[j];
      if (!b || b === a) continue;
      setA.add(b);
      ensure(b).add(a);
    }
  }

  for (const [a, b] of MANUAL_ADD_BORDERS) {
    if (COUNTRY_BY_ID[a] && COUNTRY_BY_ID[b]) {
      ensure(a).add(b);
      ensure(b).add(a);
    }
  }

  for (const [a, b] of MANUAL_REMOVE_BORDERS) {
    graph.get(a)?.delete(b);
    graph.get(b)?.delete(a);
  }

  cachedAdjacency = graph;
  return graph;
}

export function getLandNeighbors(countryId: string): string[] {
  const set = getBorderAdjacencyGraph().get(countryId);
  if (!set) return [];
  return [...set].sort((a, b) => {
    const na = COUNTRY_BY_ID[a]?.name ?? a;
    const nb = COUNTRY_BY_ID[b]?.name ?? b;
    return na.localeCompare(nb);
  });
}

export function areCountriesAdjacent(a: string, b: string): boolean {
  return Boolean(getBorderAdjacencyGraph().get(a)?.has(b));
}

/**
 * Shortest land-border path between two sovereign countries using BFS.
 * Returns `[startId, ..., endId]` or `null` if disconnected (e.g. across oceans).
 */
export function findShortestBorderPath(
  startId: string,
  endId: string,
  allowedIds?: Set<string>,
): string[] | null {
  if (startId === endId) return [startId];
  const graph = getBorderAdjacencyGraph();
  if (!graph.has(startId) || !graph.has(endId)) return null;

  const visited = new Set<string>([startId]);
  const parent = new Map<string, string>();
  const queue: string[] = [startId];
  let head = 0;

  while (head < queue.length) {
    const cur = queue[head++];
    const neighbors = graph.get(cur);
    if (!neighbors) continue;
    for (const nxt of neighbors) {
      if (visited.has(nxt)) continue;
      if (allowedIds && !allowedIds.has(nxt)) continue;
      visited.add(nxt);
      parent.set(nxt, cur);
      if (nxt === endId) {
        const path: string[] = [endId];
        let node = endId;
        while (parent.has(node)) {
          node = parent.get(node)!;
          path.push(node);
        }
        return path.reverse();
      }
      queue.push(nxt);
    }
  }

  return null;
}

export interface BorderChainChallenge {
  start: CountryMeta;
  end: CountryMeta;
  optimalPath: string[];
  parHops: number;
}

/** Generate a fun land-border chain challenge (between `minHops` and `maxHops` borders apart) */
export function generateBorderChainChallenge(
  pool: CountryMeta[],
  minHops = 3,
  maxHops = 6,
  rng: () => number = Math.random,
): BorderChainChallenge | null {
  const graph = getBorderAdjacencyGraph();
  const poolIds = new Set(pool.map((c) => c.id));
  const candidates = pool.filter((c) => (graph.get(c.id)?.size ?? 0) >= 1);
  if (candidates.length < 2) return null;

  // Try up to 40 random starts to find a clean route within [minHops, maxHops]
  for (let attempt = 0; attempt < 40; attempt++) {
    const start = candidates[Math.floor(rng() * candidates.length)];
    // BFS distances from start within pool
    const dist = new Map<string, number>([[start.id, 0]]);
    const parent = new Map<string, string>();
    const queue: string[] = [start.id];
    let head = 0;

    while (head < queue.length) {
      const cur = queue[head++];
      const d = dist.get(cur)!;
      if (d >= maxHops) continue;
      for (const nxt of graph.get(cur) ?? []) {
        if (!poolIds.has(nxt) || dist.has(nxt)) continue;
        dist.set(nxt, d + 1);
        parent.set(nxt, cur);
        queue.push(nxt);
      }
    }

    const validEnds = [...dist.entries()].filter(
      ([, d]) => d >= minHops && d <= maxHops,
    );
    if (validEnds.length > 0) {
      const [endId] = validEnds[Math.floor(rng() * validEnds.length)];
      const end = COUNTRY_BY_ID[endId];
      if (!end) continue;
      const optimalPath: string[] = [endId];
      let node = endId;
      while (parent.has(node)) {
        node = parent.get(node)!;
        optimalPath.push(node);
      }
      optimalPath.reverse();
      return {
        start,
        end,
        optimalPath,
        parHops: optimalPath.length - 1,
      };
    }
  }

  // Fallback: relax minHops (e.g., smaller custom lists or North America) while respecting rng & maxHops
  const fallbackMin = Math.min(2, maxHops);
  for (let attempt = 0; attempt < 25; attempt++) {
    const start = candidates[Math.floor(rng() * candidates.length)];
    const dist = new Map<string, number>([[start.id, 0]]);
    const parent = new Map<string, string>();
    const queue: string[] = [start.id];
    let head = 0;

    while (head < queue.length) {
      const cur = queue[head++];
      const d = dist.get(cur)!;
      if (d >= maxHops) continue;
      for (const nxt of graph.get(cur) ?? []) {
        if (!poolIds.has(nxt) || dist.has(nxt)) continue;
        dist.set(nxt, d + 1);
        parent.set(nxt, cur);
        queue.push(nxt);
      }
    }

    const validEnds = [...dist.entries()].filter(
      ([, d]) => d >= fallbackMin && d <= maxHops,
    );
    if (validEnds.length > 0) {
      const [endId] = validEnds[Math.floor(rng() * validEnds.length)];
      const end = COUNTRY_BY_ID[endId];
      if (!end) continue;
      const optimalPath: string[] = [endId];
      let node = endId;
      while (parent.has(node)) {
        node = parent.get(node)!;
        optimalPath.push(node);
      }
      optimalPath.reverse();
      return {
        start,
        end,
        optimalPath,
        parHops: optimalPath.length - 1,
      };
    }
  }

  return null;
}

/** Return countries from `pool` that have at least 2 land neighbors (great for Find Neighbors mode) */
export function getCountriesWithLandNeighbors(pool: CountryMeta[], minNeighbors = 2): CountryMeta[] {
  const graph = getBorderAdjacencyGraph();
  const matched = pool.filter((c) => (graph.get(c.id)?.size ?? 0) >= minNeighbors);
  if (matched.length > 0) return matched;
  return pool.filter((c) => (graph.get(c.id)?.size ?? 0) >= 1);
}
