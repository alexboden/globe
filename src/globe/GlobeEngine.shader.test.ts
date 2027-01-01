import fs from 'node:fs';
import path from 'node:path';
import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import { DEFAULT_PREFERENCES, sanitizePreferences } from '../game/preferences';
import { computeCameraViewOffsetY } from './GlobeEngine';

function resolveThreeIncludes(shader: string): string {
  return shader.replace(/^[ \t]*#include[ \t]+<([\w\d./]+)>/gm, (_match, chunkName: string) => {
    const chunk = (THREE.ShaderChunk as Record<string, string | undefined>)[chunkName];
    if (chunk === undefined) {
      throw new Error(`Unknown Three.js ShaderChunk: <${chunkName}>`);
    }
    return resolveThreeIncludes(chunk);
  });
}

describe('GlobeEngine custom shaders & transparentGlobe setting', () => {
  const engineSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/globe/GlobeEngine.ts'),
    'utf8',
  );

  it('ocean ShaderMaterial is opaque, writes depth, and includes dithering dependencies', () => {
    const oceanBlockMatch = engineSrc.match(
      /this\.oceanMaterial\s*=\s*new THREE\.ShaderMaterial\(\{([\s\S]*?)\n    \}\);/,
    );
    expect(oceanBlockMatch).not.toBeNull();
    const oceanBlock = oceanBlockMatch![1];

    // Must remain opaque and write depth so back-side countries/borders/graticule are occluded
    expect(oceanBlock).toContain('transparent: false');
    expect(oceanBlock).toContain('depthWrite: true');

    const fragMatch = oceanBlock.match(/fragmentShader:\s*`([\s\S]*?)`/);
    expect(fragMatch).not.toBeNull();
    const fragSrc = fragMatch![1];

    const resolvedFrag = resolveThreeIncludes(fragSrc);

    // Three.js ShaderMaterial defines #define DITHERING when dithering: true,
    // but does NOT auto-prepend <common> (rand) or <dithering_pars_fragment> (dithering()).
    if (fragSrc.includes('#include <dithering_fragment>')) {
      expect(fragSrc).toContain('#include <common>');
      expect(fragSrc).toContain('#include <dithering_pars_fragment>');
      expect(resolvedFrag).toContain('vec3 dithering(');
      expect(resolvedFrag).toContain('float rand(');
    }

    // Ensure opaque alpha output
    expect(fragSrc).toContain('gl_FragColor = vec4(col, 1.0);');
  });

  it('all #include chunks referenced in GlobeEngine shaders exist in THREE.ShaderChunk', () => {
    const includeMatches = [...engineSrc.matchAll(/#include\s+<([\w\d./]+)>/g)];
    expect(includeMatches.length).toBeGreaterThan(0);
    for (const [, chunkName] of includeMatches) {
      expect(
        (THREE.ShaderChunk as Record<string, string | undefined>)[chunkName],
        `Missing Three.js ShaderChunk <${chunkName}>`,
      ).toBeTypeOf('string');
    }
  });

  it('transparentGlobe preference defaults to false and toggles oceanMesh visibility', () => {
    expect(DEFAULT_PREFERENCES.transparentGlobe).toBe(false);
    expect(sanitizePreferences({ transparentGlobe: true }).transparentGlobe).toBe(true);
    expect(sanitizePreferences({ transparentGlobe: 'yes' }).transparentGlobe).toBe(false);
    expect(engineSrc).toContain('public setTransparentGlobe(enabled: boolean): void');
    expect(engineSrc).toContain('this.oceanMesh.visible = !enabled;');
  });

  it('re-centers the 3D globe upward into the visible band when a mobile virtual keyboard opens', () => {
    // Idle phone (390x744): negative viewOffsetY shifts optical center downward below top prompt card
    const idleOffset = computeCameraViewOffsetY(390, 744, {
      kbOpen: false,
      kbBottom: 0,
      vvOffsetTop: 0,
    });
    expect(idleOffset).toBeLessThan(0);

    // iOS Safari overlay keyboard (300px tall): positive viewOffsetY shifts optical center UPWARD above keyboard
    const iosKbOffset = computeCameraViewOffsetY(390, 744, {
      kbOpen: true,
      kbBottom: 300,
      vvOffsetTop: 0,
    });
    expect(iosKbOffset).toBeGreaterThan(80);

    // iOS Safari with visualViewport scrolled (vvOffsetTop=80, kbBottom=220): shifts less than vvOffsetTop=0
    const iosScrolledOffset = computeCameraViewOffsetY(390, 744, {
      kbOpen: true,
      kbBottom: 220,
      vvOffsetTop: 80,
    });
    expect(iosScrolledOffset).toBeGreaterThan(0);
    expect(iosScrolledOffset).toBeLessThan(iosKbOffset);

    // Android Chrome with interactive-widget=resizes-content (layout viewport shrunk to 390x444)
    const androidResizedOffset = computeCameraViewOffsetY(390, 444, {
      kbOpen: true,
      kbBottom: 0,
      vvOffsetTop: 0,
    });
    // Optical center at 444/2 - androidResizedOffset sits midway between compact top prompt (~96) and dock (~376)
    const opticalCenterY = 444 * 0.5 - androidResizedOffset;
    expect(opticalCenterY).toBeGreaterThan(210);
    expect(opticalCenterY).toBeLessThan(260);
  });
});
