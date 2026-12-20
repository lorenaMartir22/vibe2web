import { useState } from 'react';
import { ROLE_LABELS } from '../lib/theme.js';
import { bestOn } from '../lib/color.js';

// Tintes de cada color al 75 %, 50 % y 25 %, como los parches de densidad de una tira de control.
const TINTS = [75, 50, 25];

function LockIcon({ locked }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
      <rect x="5" y="11" width="14" height="10" rx="1.5" fill={locked ? 'currentColor' : 'none'} />
      <path d={locked ? 'M8 11V7a4 4 0 0 1 8 0v4' : 'M8 11V7a4 4 0 0 1 7.5-2'} />
    </svg>
  );
}

function PenIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 20h4L19 9l-4-4L4 16z" />
    </svg>
  );
}

export default function ColorStrip({ theme, printKey, lockedRoles, onToggleLock, onEdit }) {
  const [copied, setCopied] = useState('');
  const { colors } = theme;

  const copy = async (hex) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopied(hex);
      setTimeout(() => setCopied(''), 1200);
    } catch {
      /* el portapapeles puede no estar disponible */
    }
  };

  const roles = Object.keys(colors);

  return (
    <section className="strip printing" key={printKey} aria-label="Paleta de colores">
      {roles.map((role, i) => {
        const hex = colors[role];
        const label = ROLE_LABELS[role];
        const locked = lockedRoles.includes(role);
        return (
          <div key={role} className="patch" style={{ '--i': i }}>
            <div className="patch-ink" style={{ background: hex, color: bestOn(hex) }}>
              <span className="patch-role">{label}</span>
              <button type="button" className="patch-hex" onClick={() => copy(hex)} title={`Copiar ${hex}`}>
                {copied === hex ? 'Copiado' : hex}
              </button>
            </div>
            <div className="patch-tints" aria-hidden="true">
              {TINTS.map((t) => (
                <span key={t} style={{ background: `color-mix(in srgb, ${hex} ${t}%, white)` }} />
              ))}
            </div>
            <div className="patch-tools">
              <label className="tool" title={`Editar ${label.toLowerCase()}`}>
                <span className="sr-only">Editar {label}</span>
                <input type="color" value={hex.toLowerCase()} onChange={(e) => onEdit(role, e.target.value.toUpperCase())} />
                <PenIcon />
              </label>
              <button
                type="button"
                className="tool"
                aria-pressed={locked}
                title={locked ? `Desbloquear ${label.toLowerCase()}` : `Bloquear ${label.toLowerCase()} al regenerar`}
                onClick={() => onToggleLock(role)}
              >
                <span className="sr-only">{locked ? 'Desbloquear' : 'Bloquear'} {label}</span>
                <LockIcon locked={locked} />
              </button>
            </div>
          </div>
        );
      })}

      <figure className="overprint" style={{ '--i': roles.length }} aria-label="Muestra combinada de la paleta">
        <div className="overprint-stack" style={{ background: colors.background }}>
          <span className="op-layer l1" style={{ background: colors.surface }} />
          <span className="op-layer l2" style={{ background: colors.primary }} />
          <span
            className="op-layer l3"
            style={{ background: colors.accent, color: theme.onAccent, borderRadius: Math.min(theme.radius, 10) }}
          >
            Aa
          </span>
        </div>
        <figcaption className="overprint-label">Combinada: fondo, superficie, principal y acento</figcaption>
      </figure>
    </section>
  );
}
