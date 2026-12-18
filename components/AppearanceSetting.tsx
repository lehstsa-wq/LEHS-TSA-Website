import React, { useState } from 'react';
import { Moon, Sun, Monitor } from 'lucide-react';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'theme';
const THEME_COLOR: Record<Theme, string> = { light: '#FBFBF9', dark: '#0E1621' };

/** The theme on <html>, set before first paint by the script in index.html. Light unless dark was chosen. */
const currentTheme = (): Theme =>
  document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';

const applyTheme = (t: Theme) => {
  document.documentElement.setAttribute('data-theme', t);
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[t]);
  try { localStorage.setItem(STORAGE_KEY, t); } catch { /* private mode: still applies for this visit */ }
};

const OPTIONS: { value: Theme; label: string; icon: React.ElementType }[] = [
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'dark',  label: 'Dark',  icon: Moon },
];

/** Settings card for picking light or dark mode. Saved in this browser. */
export const AppearanceSetting: React.FC = () => {
  const [theme, setTheme] = useState<Theme>(currentTheme);

  const choose = (t: Theme) => {
    applyTheme(t);
    setTheme(t);
  };

  return (
    <div className="bg-space-800 rounded-2xl shadow-card border border-space-500/30 overflow-hidden">
      <div className="px-6 pt-6 pb-4 border-b border-space-500/30 flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-space-700">
          <Monitor size={18} className="text-ink-muted" />
        </div>
        <div>
          <h3 id="appearance-title" className="font-bold text-ink text-sm">Appearance</h3>
          <p className="text-xs text-ink-muted mt-0.5">Pick how the site looks. This only changes it on this device.</p>
        </div>
      </div>
      <div role="radiogroup" aria-labelledby="appearance-title" className="px-6 py-5 grid grid-cols-2 gap-3">
        {OPTIONS.map(({ value, label, icon: Icon }) => {
          const selected = theme === value;
          return (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => choose(value)}
              className={`flex items-center justify-center gap-2 p-3 rounded-xl border-2 text-sm font-semibold transition-colors ${
                selected
                  ? 'border-electric-500 text-electric-500 bg-electric-50'
                  : 'border-space-500/50 text-ink-dim hover:text-ink hover:border-electric-300'
              }`}
            >
              <Icon size={16} /> {label}
            </button>
          );
        })}
      </div>
    </div>
  );
};
