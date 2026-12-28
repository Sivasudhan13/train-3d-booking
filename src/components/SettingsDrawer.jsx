import React from 'react';

const TIME_MODES = [
  { id: 'sunrise', label: '🌄 Sunrise' },
  { id: 'day', label: '☀️ Pagal' },
  { id: 'sunset', label: '🌇 Sunset' },
  { id: 'night', label: '🌙 Night' },
];

export default function SettingsDrawer({ open, opt, onUpdateOpt }) {
  if (!open) return null;

  return (
    <div id="opts" className="settings-drawer">
      <div className="settings-title">Neram / mode</div>
      <div className="modes">
        {TIME_MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            aria-pressed={opt.time === m.id}
            onClick={() => onUpdateOpt('time', m.id)}
          >
            {m.label}
          </button>
        ))}
      </div>

      <label className="settings-range">
        <span>Sound volume</span>
        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={opt.vol}
          onChange={(e) => onUpdateOpt('vol', parseFloat(e.target.value))}
        />
      </label>

      <label className="settings-check">
        <input
          type="checkbox"
          checked={opt.vendor}
          onChange={(e) => onUpdateOpt('vendor', e.target.checked)}
        />
        <span>Vendor</span>
      </label>

      <label className="settings-check">
        <input
          type="checkbox"
          checked={opt.people}
          onChange={(e) => onUpdateOpt('people', e.target.checked)}
        />
        <span>Passengers</span>
      </label>

      <label className="settings-check">
        <input
          type="checkbox"
          checked={opt.shake}
          onChange={(e) => onUpdateOpt('shake', e.target.checked)}
        />
        <span>Camera kulukkam</span>
      </label>

      <label className="settings-check">
        <input
          type="checkbox"
          checked={opt.shadow}
          onChange={(e) => onUpdateOpt('shadow', e.target.checked)}
        />
        <span>Nizhal (off = fast)</span>
      </label>
    </div>
  );
}
