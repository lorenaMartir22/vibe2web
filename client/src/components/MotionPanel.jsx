import { useState } from 'react';
import { MOTION_PRESETS } from '../../../shared/fonts.js';

export default function MotionPanel({ motion, color, onChange }) {
  const [run, setRun] = useState(0);

  return (
    <section className="panel">
      <h2>Movimiento</h2>
      {motion.description && <p className="panel-note">{motion.description}</p>}

      <div className="motion-controls">
        <label>
          Personalidad
          <select
            value={motion.personality}
            onChange={(e) => onChange({ personality: e.target.value, easing: MOTION_PRESETS[e.target.value].easing })}
          >
            {Object.entries(MOTION_PRESETS).map(([key, p]) => (
              <option key={key} value={key}>{p.label}</option>
            ))}
          </select>
        </label>
        <label>
          Duración: {motion.duration} ms
          <input
            type="range"
            min="120"
            max="900"
            step="20"
            value={motion.duration}
            onChange={(e) => onChange({ duration: Number(e.target.value) })}
          />
        </label>
      </div>

      <div className="motion-track">
        <span
          key={run}
          className="motion-dot"
          style={{
            background: color,
            animationDuration: `${motion.duration * 2}ms`,
            animationTimingFunction: motion.easing
          }}
        />
      </div>
      <button type="button" className="btn secondary small" onClick={() => setRun((n) => n + 1)}>
        Probar movimiento
      </button>
    </section>
  );
}
