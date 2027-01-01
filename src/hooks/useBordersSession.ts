import { useCallback, useEffect, useMemo, useRef, useState, type RefObject } from 'react';
import {
  COUNTRIES,
  COUNTRY_BY_ID,
  iso2ToFlag,
  matchCountryExact,
  matchCountryFuzzy,
  type CountryMeta,
} from '../data/countries';
import {
  areCountriesAdjacent,
  findShortestBorderPath,
  generateBorderChainChallenge,
  getCountriesWithLandNeighbors,
  getLandNeighbors,
  type BorderChainChallenge,
} from '../game/borders';
import { computeCameraForCountries } from '../game/customLists';
import type { BordersSubMode, FeedbackMessage } from '../game/types';
import type { GlobeCanvasHandle } from '../globe/GlobeCanvas';
import type { CountryState } from '../globe/GlobeEngine';
import type { GlobeFeature, WorldGeoDataset } from '../globe/geoData';
import { sfx } from '../utils/sound';

interface UseBordersSessionArgs {
  dataset: WorldGeoDataset;
  globeRef: RefObject<GlobeCanvasHandle | null>;
  showToast: (
    tone: FeedbackMessage['tone'],
    title: string,
    subtitle?: string,
    ms?: number,
  ) => void;
  showCountryFact: (country: CountryMeta) => void;
}

export function useBordersSession({
  dataset,
  globeRef,
  showToast,
  showCountryFact,
}: UseBordersSessionArgs) {
  const [chainChallenge, setChainChallenge] = useState<BorderChainChallenge | null>(null);
  const [chainPath, setChainPath] = useState<string[]>([]);
  const [chainComplete, setChainComplete] = useState(false);
  const [chainRevealed, setChainRevealed] = useState(false);
  const [chainMistakes, setChainMistakes] = useState(0);

  const [neighborsTarget, setNeighborsTarget] = useState<CountryMeta | null>(null);
  const [neighborsExpectedIds, setNeighborsExpectedIds] = useState<string[]>([]);
  const [neighborsFoundIds, setNeighborsFoundIds] = useState<Set<string>>(() => new Set());
  const [neighborsComplete, setNeighborsComplete] = useState(false);
  const [neighborsRevealed, setNeighborsRevealed] = useState(false);
  const [neighborsMistakes, setNeighborsMistakes] = useState(0);

  const [roundsSolved, setRoundsSolved] = useState(0);
  const activePoolIdsRef = useRef<Set<string> | undefined>(undefined);
  const cameraTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (cameraTimerRef.current !== null) {
        window.clearTimeout(cameraTimerRef.current);
        cameraTimerRef.current = null;
      }
    };
  }, []);

  const startBordersRound = useCallback(
    (subMode: BordersSubMode, pool: CountryMeta[]) => {
      activePoolIdsRef.current = new Set(pool.map((c) => c.id));
      if (cameraTimerRef.current !== null) {
        window.clearTimeout(cameraTimerRef.current);
        cameraTimerRef.current = null;
      }
      if (subMode === 'chain') {
        const challenge = generateBorderChainChallenge(pool, 3, 6);
        setChainChallenge(challenge);
        setChainPath(challenge ? [challenge.start.id] : []);
        setChainComplete(false);
        setChainRevealed(false);
        setChainMistakes(0);
        if (challenge) {
          const cam = computeCameraForCountries([challenge.start, challenge.end], dataset);
          cameraTimerRef.current = window.setTimeout(() => {
            cameraTimerRef.current = null;
            globeRef.current?.flyTo(cam.lon, cam.lat, cam.distance, 780);
          }, 50);
        }
      } else {
        const candidates = getCountriesWithLandNeighbors(pool, 2);
        const picked =
          candidates.length > 0
            ? candidates[Math.floor(Math.random() * candidates.length)]
            : null;
        setNeighborsTarget(picked);
        setNeighborsExpectedIds(picked ? getLandNeighbors(picked.id) : []);
        setNeighborsFoundIds(new Set());
        setNeighborsComplete(false);
        setNeighborsRevealed(false);
        setNeighborsMistakes(0);
        if (picked) {
          cameraTimerRef.current = window.setTimeout(() => {
            cameraTimerRef.current = null;
            globeRef.current?.flyToCountry(picked.id, 780, 1.15);
          }, 50);
        }
      }
    },
    [dataset, globeRef],
  );

  const handleBordersSubmit = useCallback(
    (subMode: BordersSubMode, rawInput: string): boolean => {
      const trimmed = rawInput.trim();
      if (!trimmed) return false;

      if (subMode === 'chain') {
        if (!chainChallenge || chainComplete || chainRevealed) return false;
        const frontierId = chainPath[chainPath.length - 1];
        if (!frontierId) return false;

        const matched =
          matchCountryExact(trimmed, COUNTRIES) ?? matchCountryFuzzy(trimmed, COUNTRIES);
        if (!matched) {
          sfx.playWrong();
          showToast('wrong', 'Country not recognized', 'Check spelling or try another name', 1700);
          return false;
        }

        if (matched.id === frontierId) {
          showToast('info', `You're already at ${matched.name}`, undefined, 1400);
          return true;
        }

        if (chainPath.includes(matched.id)) {
          showToast(
            'info',
            `${matched.name} is already in your route`,
            'Click a trail step or Undo to backtrack',
            1800,
          );
          return true;
        }

        if (areCountriesAdjacent(frontierId, matched.id)) {
          const nextPath = [...chainPath, matched.id];
          setChainPath(nextPath);
          if (matched.id === chainChallenge.end.id) {
            setChainComplete(true);
            setRoundsSolved((n) => n + 1);
            sfx.playComplete();
            showToast(
              'correct',
              `Route complete: ${chainChallenge.start.name} → ${chainChallenge.end.name}!`,
              `${nextPath.length - 1} hops (Par ${chainChallenge.parHops})`,
              2600,
            );
            showCountryFact(chainChallenge.end);
          } else {
            sfx.playCorrect(nextPath.length - 1);
            showToast(
              'correct',
              matched.name,
              `Borders ${COUNTRY_BY_ID[frontierId]?.name}`,
              1400,
            );
            globeRef.current?.panToFeatureIfOutOfView(matched.id, 520);
          }
          return true;
        }

        setChainMistakes((m) => m + 1);
        const wrongFeat = dataset.featureByCountryId.get(matched.id);
        if (wrongFeat) {
          globeRef.current?.flashWrongCountry(wrongFeat.key, 700);
        }
        sfx.playWrong();
        const frontierName = COUNTRY_BY_ID[frontierId]?.name ?? 'current country';
        showToast('wrong', `${matched.name} doesn't border ${frontierName}`, undefined, 1900);
        return false;
      }

      // Find Neighbors mode
      if (!neighborsTarget || neighborsComplete || neighborsRevealed) return false;

      const matched =
        matchCountryExact(trimmed, COUNTRIES) ?? matchCountryFuzzy(trimmed, COUNTRIES);
      if (!matched) {
        sfx.playWrong();
        showToast('wrong', 'Country not recognized', 'Check spelling or try another name', 1700);
        return false;
      }

      if (matched.id === neighborsTarget.id) {
        showToast(
          'info',
          `${matched.name} is the target country`,
          'Type its land neighbors',
          1500,
        );
        return true;
      }

      if (neighborsFoundIds.has(matched.id)) {
        showToast('info', `${matched.name} already found!`, undefined, 1200);
        return true;
      }

      if (neighborsExpectedIds.includes(matched.id)) {
        const nextFound = new Set(neighborsFoundIds);
        nextFound.add(matched.id);
        setNeighborsFoundIds(nextFound);
        globeRef.current?.panToFeatureIfOutOfView(matched.id, 520);
        if (nextFound.size >= neighborsExpectedIds.length) {
          setNeighborsComplete(true);
          setRoundsSolved((n) => n + 1);
          sfx.playComplete();
          showToast(
            'correct',
            `All ${neighborsExpectedIds.length} neighbors of ${neighborsTarget.name} found!`,
            undefined,
            2400,
          );
          showCountryFact(neighborsTarget);
        } else {
          sfx.playCorrect(nextFound.size);
          showToast(
            'correct',
            matched.name,
            `${nextFound.size}/${neighborsExpectedIds.length} neighbors found`,
            1500,
          );
        }
        return true;
      }

      setNeighborsMistakes((m) => m + 1);
      const wrongFeat = dataset.featureByCountryId.get(matched.id);
      if (wrongFeat) {
        globeRef.current?.flashWrongCountry(wrongFeat.key, 700);
      }
      sfx.playWrong();
      showToast(
        'wrong',
        `${matched.name} doesn't share a land border with ${neighborsTarget.name}`,
        undefined,
        1900,
      );
      return false;
    },
    [
      chainChallenge,
      chainPath,
      chainComplete,
      chainRevealed,
      neighborsTarget,
      neighborsExpectedIds,
      neighborsFoundIds,
      neighborsComplete,
      neighborsRevealed,
      dataset,
      globeRef,
      showToast,
      showCountryFact,
    ],
  );

  // Clicking on the globe never submits guesses in Borders mode — inspect revealed countries only
  const handleBordersClick = useCallback(
    (subMode: BordersSubMode, feature: GlobeFeature) => {
      const clickedId = feature.countryId;
      const clickedMeta = clickedId ? COUNTRY_BY_ID[clickedId] : undefined;

      if (subMode === 'chain') {
        if (!chainChallenge) return;
        const isRevealedCountry =
          Boolean(clickedId) &&
          (chainComplete ||
            chainRevealed ||
            chainPath.includes(clickedId!) ||
            clickedId === chainChallenge.end.id);
        if (isRevealedCountry && clickedMeta) {
          showToast(
            'info',
            `${iso2ToFlag(clickedMeta.iso2)} ${clickedMeta.name}`,
            `Capital: ${clickedMeta.capital}`,
            1800,
          );
          return;
        }
        if (!chainComplete && !chainRevealed) {
          showToast('info', 'Type the country name below to guess', undefined, 1600);
        }
        return;
      }

      if (!neighborsTarget) return;
      const isRevealedCountry =
        Boolean(clickedId) &&
        (neighborsComplete ||
          neighborsRevealed ||
          clickedId === neighborsTarget.id ||
          neighborsFoundIds.has(clickedId!));
      if (isRevealedCountry && clickedMeta) {
        showToast(
          'info',
          `${iso2ToFlag(clickedMeta.iso2)} ${clickedMeta.name}`,
          `Capital: ${clickedMeta.capital}`,
          1800,
        );
        return;
      }
      if (!neighborsComplete && !neighborsRevealed) {
        showToast('info', 'Type the country name below to guess', undefined, 1600);
      }
    },
    [
      chainChallenge,
      chainPath,
      chainComplete,
      chainRevealed,
      neighborsTarget,
      neighborsFoundIds,
      neighborsComplete,
      neighborsRevealed,
      showToast,
    ],
  );

  const handleChainUndo = useCallback(() => {
    setChainPath((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev));
  }, []);

  const handleChainBacktrack = useCallback(
    (index: number) => {
      if (chainComplete || chainRevealed) return;
      setChainPath((prev) =>
        index >= 0 && index < prev.length - 1 ? prev.slice(0, index + 1) : prev,
      );
    },
    [chainComplete, chainRevealed],
  );

  const handleChainHint = useCallback(() => {
    if (!chainChallenge || chainComplete || chainRevealed) return;
    const frontierId = chainPath[chainPath.length - 1];
    if (!frontierId) return;
    const shortestFromHere =
      findShortestBorderPath(frontierId, chainChallenge.end.id, activePoolIdsRef.current) ??
      findShortestBorderPath(frontierId, chainChallenge.end.id);
    const nextStepId = shortestFromHere?.[1];
    if (!nextStepId) return;
    const nextMeta = COUNTRY_BY_ID[nextStepId];
    if (!nextMeta) return;
    showToast('info', `Hint: try ${nextMeta.name}`, `Borders ${COUNTRY_BY_ID[frontierId]?.name}`, 2400);
    globeRef.current?.panToFeatureIfOutOfView(nextStepId, 580);
  }, [chainChallenge, chainPath, chainComplete, chainRevealed, globeRef, showToast]);

  const handleChainReveal = useCallback(() => {
    if (!chainChallenge || chainComplete || chainRevealed) return;
    setChainRevealed(true);
    setChainPath(chainChallenge.optimalPath);
    sfx.playWrong();
    const cam = computeCameraForCountries(
      chainChallenge.optimalPath
        .map((id) => COUNTRY_BY_ID[id])
        .filter((c): c is CountryMeta => Boolean(c)),
      dataset,
    );
    globeRef.current?.flyTo(cam.lon, cam.lat, cam.distance, 760);
  }, [chainChallenge, chainComplete, chainRevealed, dataset, globeRef]);

  const handleNeighborsHint = useCallback(() => {
    if (!neighborsTarget || neighborsComplete || neighborsRevealed) return;
    const missingId = neighborsExpectedIds.find((id) => !neighborsFoundIds.has(id));
    if (!missingId) return;
    const missingMeta = COUNTRY_BY_ID[missingId];
    if (!missingMeta) return;
    const nextFound = new Set(neighborsFoundIds);
    nextFound.add(missingId);
    setNeighborsFoundIds(nextFound);
    showToast('info', `Revealed neighbor: ${missingMeta.name}`, undefined, 2000);
    if (nextFound.size >= neighborsExpectedIds.length) {
      setNeighborsComplete(true);
      sfx.playComplete();
    }
  }, [neighborsTarget, neighborsExpectedIds, neighborsFoundIds, neighborsComplete, neighborsRevealed, showToast]);

  const handleNeighborsReveal = useCallback(() => {
    if (!neighborsTarget || neighborsComplete || neighborsRevealed) return;
    setNeighborsRevealed(true);
    sfx.playWrong();
    globeRef.current?.flyToCountry(neighborsTarget.id, 720, 1.15);
  }, [neighborsTarget, neighborsComplete, neighborsRevealed, globeRef]);

  const recenterBorders = useCallback(
    (subMode: BordersSubMode) => {
      if (subMode === 'chain' && chainChallenge) {
        const frontierId = chainPath[chainPath.length - 1] ?? chainChallenge.start.id;
        globeRef.current?.flyToCountry(frontierId, 650, 1.15);
      } else if (subMode === 'neighbors' && neighborsTarget) {
        globeRef.current?.flyToCountry(neighborsTarget.id, 650, 1.15);
      }
    },
    [chainChallenge, chainPath, neighborsTarget, globeRef],
  );

  const applyBordersGlobeStates = useCallback(
    (subMode: BordersSubMode, map: Map<string, CountryState>) => {
      if (subMode === 'chain' && chainChallenge) {
        if (chainRevealed) {
          for (const id of chainChallenge.optimalPath) map.set(id, 'familiar');
        }
        chainPath.forEach((id, idx) => {
          if (idx === 0) map.set(id, 'selected');
          else if (id === chainChallenge.end.id) map.set(id, 'correct');
          else map.set(id, 'correct');
        });
        if (!chainComplete) {
          map.set(chainChallenge.end.id, 'target');
        }
      } else if (subMode === 'neighbors' && neighborsTarget) {
        map.set(neighborsTarget.id, 'target');
        for (const id of neighborsFoundIds) {
          map.set(id, 'correct');
        }
        if (neighborsRevealed) {
          for (const id of neighborsExpectedIds) {
            if (!neighborsFoundIds.has(id)) {
              map.set(id, 'missed');
            }
          }
        }
      }
    },
    [
      chainChallenge,
      chainPath,
      chainComplete,
      chainRevealed,
      neighborsTarget,
      neighborsExpectedIds,
      neighborsFoundIds,
      neighborsRevealed,
    ],
  );

  return useMemo(
    () => ({
      chainChallenge,
      chainPath,
      chainComplete,
      chainRevealed,
      chainMistakes,
      neighborsTarget,
      neighborsExpectedIds,
      neighborsFoundIds,
      neighborsComplete,
      neighborsRevealed,
      neighborsMistakes,
      roundsSolved,
      startBordersRound,
      handleBordersSubmit,
      handleBordersClick,
      handleChainUndo,
      handleChainBacktrack,
      handleChainHint,
      handleChainReveal,
      handleNeighborsHint,
      handleNeighborsReveal,
      recenterBorders,
      applyBordersGlobeStates,
    }),
    [
      chainChallenge,
      chainPath,
      chainComplete,
      chainRevealed,
      chainMistakes,
      neighborsTarget,
      neighborsExpectedIds,
      neighborsFoundIds,
      neighborsComplete,
      neighborsRevealed,
      neighborsMistakes,
      roundsSolved,
      startBordersRound,
      handleBordersSubmit,
      handleBordersClick,
      handleChainUndo,
      handleChainBacktrack,
      handleChainHint,
      handleChainReveal,
      handleNeighborsHint,
      handleNeighborsReveal,
      recenterBorders,
      applyBordersGlobeStates,
    ],
  );
}
