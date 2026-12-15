import React from 'react';
import { Gauge } from 'lucide-react';
import { GraphicsQuality } from '../types/globe';

export const GRAPHICS_LEVELS: { id: GraphicsQuality; label: string; hint: string }[] = [
  { id: 'low', label: 'Low', hint: '1x resolution, fewer clouds & ships. Best for phones.' },
  { id: 'balanced', label: 'Balanced', hint: '1.5x resolution, most clouds & ships.' },
  { id: 'ultra', label: 'Ultra', hint: 'Full resolution, all clouds & ships.' },
];

interface GraphicsQualityControlProps {
  value: GraphicsQuality;
  onChange: (q: GraphicsQuality) => void;
}

/** Compact segmented Low / Balanced / Ultra switch in the voxel HUD style. */
export const GraphicsQualityControl: React.FC<GraphicsQualityControlProps> = ({ value, onChange }) => (
  <div className="gfx-control" role="radiogroup" aria-label="Graphics quality">
    <div className="gfx-control-label">
      <Gauge size={14} color="#fbbf24" />
      <span>Graphics Quality</span>
    </div>
    <div className="gfx-segments">
      {GRAPHICS_LEVELS.map((lvl) => (
        <button
          key={lvl.id}
          type="button"
          role="radio"
          aria-checked={value === lvl.id}
          className={`gfx-seg ${value === lvl.id ? 'active' : ''}`}
          title={lvl.hint}
          onClick={() => onChange(lvl.id)}
        >
          {lvl.label}
        </button>
      ))}
    </div>
  </div>
);
