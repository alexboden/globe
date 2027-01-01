import { useEffect, useImperativeHandle, useRef, forwardRef } from 'react';
import {
  GlobeEngine,
  type CapitalPinData,
  type CountryState,
  type GlobeHoverEvent,
  type GlobeTheme,
  type ViewportKeyboardInsets,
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
  showDistanceArc: (from: [number, number], to: [number, number], durationMs?: number) => void;
  setViewportInsets: (insets: ViewportKeyboardInsets) => void;
}

interface GlobeCanvasProps {
  theme: GlobeTheme;
  colorblindMode?: boolean;
  countryStates: Map<string, CountryState>;
  capitalPin?: CapitalPinData | null;
  showMicrostateDots: boolean;
  showLabels?: boolean;
  showWaterLabels?: boolean;
  hideSpoilerWaterLabels?: boolean;
  transparentGlobe?: boolean;
  autoRotate?: boolean;
  onCountryClick?: (feature: GlobeFeature) => void;
  onHoverChange?: (event: GlobeHoverEvent) => void;
}

export const GlobeCanvas = forwardRef<GlobeCanvasHandle, GlobeCanvasProps>(function GlobeCanvas(
  {
    theme,
    colorblindMode = false,
    countryStates,
    capitalPin = null,
    showMicrostateDots,
    showLabels = false,
    showWaterLabels = true,
    hideSpoilerWaterLabels = false,
    transparentGlobe = false,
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

  const initialOptionsRef = useRef({
    theme,
    colorblindMode,
    countryStates,
    capitalPin,
    showMicrostateDots,
    showLabels,
    showWaterLabels,
    hideSpoilerWaterLabels,
    transparentGlobe,
    autoRotate,
  });
  initialOptionsRef.current = {
    theme,
    colorblindMode,
    countryStates,
    capitalPin,
    showMicrostateDots,
    showLabels,
    showWaterLabels,
    hideSpoilerWaterLabels,
    transparentGlobe,
    autoRotate,
  };

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const engine = new GlobeEngine(
      el,
      {
        onCountryClick: (feat) => clickCbRef.current?.(feat),
        onHoverChange: (ev) => hoverCbRef.current?.(ev),
      },
      initialOptionsRef.current,
    );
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
    engineRef.current?.setColorblindMode(colorblindMode);
  }, [colorblindMode]);

  useEffect(() => {
    engineRef.current?.setCountryStates(countryStates);
  }, [countryStates]);

  useEffect(() => {
    engineRef.current?.setCapitalPin(capitalPin);
  }, [capitalPin]);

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
    engineRef.current?.setTransparentGlobe(transparentGlobe);
  }, [transparentGlobe]);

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
    showDistanceArc: (from, to, dur) => engineRef.current?.showDistanceArc(from, to, dur),
    setViewportInsets: (insets) => engineRef.current?.setViewportInsets(insets),
  }));

  return (
    <div
      ref={containerRef}
      className="globe-viewport"
      role="region"
      aria-label="Interactive 3D World Globe"
    />
  );
});
