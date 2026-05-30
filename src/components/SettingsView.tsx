'use client';
import { useState } from 'react';
import type { RegionComponentProps } from '@/layout-engine/types';

const LANGUAGES = ['English', 'Русский', 'Deutsch', 'Español', 'Français'];

export default function SettingsView({ data, theme }: RegionComponentProps) {
  const [name, setName]   = useState(data.user.name);
  const [lang, setLang]   = useState(LANGUAGES[0]);
  const [saved, setSaved] = useState(false);

  function handleSave() {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  const inputStyle = {
    backgroundColor: theme.bgColor,
    borderColor: theme.mutedColor,
    color: theme.textColor,
  };

  return (
    <div
      className="rounded-xl p-6 max-w-md flex flex-col gap-6"
      style={{ backgroundColor: theme.surfaceColor, color: theme.textColor }}
    >
      <h2 className="text-lg font-semibold">Settings</h2>

      <div className="flex flex-col gap-1">
        <label className="text-xs font-medium opacity-60 uppercase tracking-wide">Display Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="px-3 py-2 rounded-lg border text-sm outline-none"
          style={inputStyle}
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-xs font-medium opacity-60 uppercase tracking-wide">Language</label>
        <select
          value={lang}
          onChange={(e) => setLang(e.target.value)}
          className="px-3 py-2 rounded-lg border text-sm outline-none"
          style={inputStyle}
        >
          {LANGUAGES.map((l) => <option key={l}>{l}</option>)}
        </select>
      </div>

      <button
        onClick={handleSave}
        className="self-start px-5 py-2 rounded-lg text-sm font-medium transition-opacity"
        style={{ backgroundColor: theme.primaryColor, color: '#fff' }}
      >
        {saved ? 'Saved ✓' : 'Save changes'}
      </button>
    </div>
  );
}
