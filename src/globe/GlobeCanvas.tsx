import { useEffect, useImperativeHandle, useRef, forwardRef } from 'react';
import {
  GlobeEngine,
  type CountryState,
  type GlobeHoverEvent,
  type GlobeTheme,
} from './GlobeEngine';
import type { GlobeFeature } from './geoData';

export interface GlobeCanvasHandle {
  flyToCountry: (countryId: string, durationMs?: number, zoomMultiplier?: number) => void;
  flyToFeatureKey: (featureKey: string, durationMs?: number, zoomMultiplier?: number) => void;
  panToFeatureIfOutOfView: (featureKey: string, durationMs?: number) => void;
  flyTo: (lon: number, lat: number, distance?: number, durationMs?: number) => void;
  zoomBy: (factor: number) => void;
  resetView: () => void;
  flashWrongCountry: (key: string, durationMs?: number) => void;
}

interface GlobeCanvasProps {
  theme: GlobeTheme;
  countryStates: Map<string, CountryState>;
  showMicrostateDots: boolean;
  showLabels?: boolean;
  showWaterLabels?: boolean;
  hideSpoilerWaterLabels?: boolean;
  autoRotate?: boolean;
  onCountryClick?: (feature: GlobeFeature) => void;
  onHoverChange?: (event: GlobeHoverEvent) => void;
}

export const GlobeCanvas = forwardRef<GlobeCanvasHandle, GlobeCanvasProps>(function GlobeCanvas(
  {
    theme,
    countryStates,
    showMicrostateDots,
    showLabels = false,
    showWaterLabels = true,
    hideSpoilerWaterLabels = false,
    autoRotate = false,
    onCountryClick,
    onHoverChange,
  },
  ref,
) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const engineRef = useRef<GlobeEngine | null>(null);

  const clickCbRef = useRef(onCountryClick);
  const hoverCbRef = useRef(onHoverChange);
  clickCbRef.current = onCountryClick;
  hoverCbRef.current = onHoverChange;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const engine = new GlobeEngine(el, {
      onCountryClick: (feat) => clickCbRef.current?.(feat),
      onHoverChange: (ev) => hoverCbRef.current?.(ev),
    });
    engineRef.current = engine;

    return () => {
      engine.dispose();
      engineRef.current = null;
    };
  }, []);

  useEffect(() => {
    engineRef.current?.setTheme(theme);
  }, [theme]);

  useEffect(() => {
    engineRef.current?.setCountryStates(countryStates);
  }, [countryStates]);

  useEffect(() => {
    engineRef.current?.setShowMicrostateDots(showMicrostateDots);
  }, [showMicrostateDots]);

  useEffect(() => {
    engineRef.current?.setShowLabels(showLabels);
  }, [showLabels]);

  useEffect(() => {
    engineRef.current?.setShowWaterLabels(showWaterLabels);
  }, [showWaterLabels]);

  useEffect(() => {
    engineRef.current?.setHideSpoilerWaterLabels(hideSpoilerWaterLabels);
  }, [hideSpoilerWaterLabels]);

  useEffect(() => {
    engineRef.current?.setAutoRotate(autoRotate);
  }, [autoRotate]);

  useImperativeHandle(ref, () => ({
    flyToCountry: (id, dur, mult) => engineRef.current?.flyToCountry(id, dur, mult),
    flyToFeatureKey: (key, dur, mult) => engineRef.current?.flyToFeatureKey(key, dur, mult),
    panToFeatureIfOutOfView: (key, dur) => engineRef.current?.panToFeatureIfOutOfView(key, dur),
    flyTo: (lon, lat, dist, dur) => engineRef.current?.flyTo(lon, lat, dist, dur),
    zoomBy: (factor) => engineRef.current?.zoomBy(factor),
    resetView: () => engineRef.current?.resetView(),
    flashWrongCountry: (key, dur) => engineRef.current?.flashWrongCountry(key, dur),
  }));

  return <div ref={containerRef} className="globe-viewport" aria-label="Interactive 3D World Globe" />;
});
