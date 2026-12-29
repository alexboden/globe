import { CircleDot, Compass, Minus, Plus, Tag, Waves } from 'lucide-react';

interface GlobeControlsProps {
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetView: () => void;
  showMicrostateDots: boolean;
  onToggleMicrostateDots: () => void;
  showWaterLabels: boolean;
  onToggleWaterLabels: () => void;
  showLabelsToggle?: boolean;
  labelsEnabled?: boolean;
  onToggleLabels?: () => void;
}

export function GlobeControls({
  onZoomIn,
  onZoomOut,
  onResetView,
  showMicrostateDots,
  onToggleMicrostateDots,
  showWaterLabels,
  onToggleWaterLabels,
  showLabelsToggle = false,
  labelsEnabled = true,
  onToggleLabels,
}: GlobeControlsProps) {
  return (
    <div className="globe-controls hud-interactive">
      <div className="globe-control-stack glass-panel">
        <button
          type="button"
          className="globe-ctrl-btn"
          onClick={onZoomIn}
          title="Zoom in"
          aria-label="Zoom in"
        >
          <Plus size={18} />
        </button>
        <button
          type="button"
          className="globe-ctrl-btn"
          onClick={onZoomOut}
          title="Zoom out"
          aria-label="Zoom out"
        >
          <Minus size={18} />
        </button>
        <button
          type="button"
          className="globe-ctrl-btn"
          onClick={onResetView}
          title="Reset camera view"
          aria-label="Reset camera view"
        >
          <Compass size={17} />
        </button>
      </div>

      {showLabelsToggle && onToggleLabels && (
        <button
          type="button"
          className={`icon-btn glass-panel ${labelsEnabled ? 'active' : ''}`}
          onClick={onToggleLabels}
          title={labelsEnabled ? 'Hide country labels' : 'Show country labels'}
          aria-label="Toggle country labels"
          aria-pressed={labelsEnabled}
        >
          <Tag size={16} />
        </button>
      )}

      <button
        type="button"
        className={`icon-btn glass-panel ${showWaterLabels ? 'active' : ''}`}
        onClick={onToggleWaterLabels}
        title={showWaterLabels ? 'Hide ocean & sea labels' : 'Show ocean & sea labels'}
        aria-label="Toggle ocean and sea labels"
        aria-pressed={showWaterLabels}
      >
        <Waves size={16} />
      </button>

      <button
        type="button"
        className={`icon-btn glass-panel ${showMicrostateDots ? 'active' : ''}`}
        onClick={onToggleMicrostateDots}
        title={
          showMicrostateDots
            ? 'Hide microstate locator rings'
            : 'Show microstate locator rings (helps spot tiny islands & city-states)'
        }
        aria-label="Toggle microstate rings"
        aria-pressed={showMicrostateDots}
      >
        <CircleDot size={17} />
      </button>
    </div>
  );
}
