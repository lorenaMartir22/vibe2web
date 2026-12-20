import { useState } from 'react';
import { ROLE_LABELS } from '../lib/theme.js';
import { bestOn } from '../lib/color.js';

function LockIcon({ locked }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
      <rect x="5" y="11" width="14" height="10" rx="2" fill={locked ? 'currentColor' : 'none'} />
      <path d={locked ? 'M8 11V7a4 4 0 0 1 8 0v4' : 'M8 11V7a4 4 0 0 1 7.5-2'} />
    </svg>
  );
}

export default function Swatches({ colors, lockedRoles, onToggleLock, onEdit }) {
  const [copied, setCopied] = useState('');

  const copy = async (hex) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopied(hex);
      setTimeout(() => setCopied(''), 1200);
    } catch {
      /* el portapapeles puede no estar disponible */
    }
  };

  return (
    <section className="swatches" aria-label="Paleta de colores">
      {Object.entries(colors).map(([role, hex]) => {
        const ink = bestOn(hex);
        const locked = lockedRoles.includes(role);
        return (
          <div key={role} className="swatch" style={{ background: hex, color: ink }}>
            <span className="swatch-role">{ROLE_LABELS[role]}</span>
            <div className="swatch-foot">
              <button type="button" className="swatch-hex" onClick={() => copy(hex)} title="Copiar">
                {copied === hex ? 'Copiado' : hex}
              </button>
              <div className="swatch-tools">
                <label className="swatch-tool" title={`Editar ${ROLE_LABELS[role].toLowerCase()}`}>
                  <span className="sr-only">Editar {ROLE_LABELS[role]}</span>
                  <input type="color" value={hex.toLowerCase()} onChange={(e) => onEdit(role, e.target.value.toUpperCase())} />
                  <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M4 20h4L19 9l-4-4L4 16z" /></svg>
                </label>
                <button
                  type="button"
                  className="swatch-tool"
                  aria-pressed={locked}
                  title={locked ? 'Desbloquear' : 'Bloquear al regenerar'}
                  onClick={() => onToggleLock(role)}
                >
                  <span className="sr-only">{locked ? 'Desbloquear' : 'Bloquear'} {ROLE_LABELS[role]}</span>
                  <LockIcon locked={locked} />
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}
