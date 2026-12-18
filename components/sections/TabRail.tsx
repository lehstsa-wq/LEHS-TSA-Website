import React, { useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export interface TabItem {
  label: string;
  description: string;
  /** Photo shown in the panel for this tab. */
  image: string;
  /** Alt text for that photo. */
  imageAlt: string;
  /** Accent color for the panel's top rule. */
  accent: string;
  /** Page the panel's "Learn more" link opens. */
  href: string;
}

interface TabRailProps {
  items: TabItem[];
  className?: string;
}

/**
 * Vertical tab rail: each tab carries a bold label plus a description line, and
 * switches a panel alongside it. Full tablist semantics: arrow keys move
 * selection and focus together, Home/End jump to the ends.
 */
export const TabRail: React.FC<TabRailProps> = ({ items, className = '' }) => {
  const baseId = useId().replace(/:/g, '');
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (i: number) => {
    setActive(i);
    tabs.current[i]?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    let next: number;
    switch (e.key) {
      case 'ArrowDown':
      case 'ArrowRight':
        next = (index + 1) % items.length;
        break;
      case 'ArrowUp':
      case 'ArrowLeft':
        next = (index - 1 + items.length) % items.length;
        break;
      case 'Home':
        next = 0;
        break;
      case 'End':
        next = items.length - 1;
        break;
      default:
        return;
    }
    e.preventDefault();
    select(next);
  };

  return (
    <div className={`grid gap-6 lg:items-start lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] ${className}`}>
      <div role="tablist" aria-orientation="vertical" className="flex flex-col gap-2">
        {items.map((item, i) => {
          const selected = i === active;
          return (
            <button
              key={item.label}
              ref={el => { tabs.current[i] = el; }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${i}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${i}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => select(i)}
              onKeyDown={e => handleKeyDown(e, i)}
              className="text-left transition-colors duration-300"
              style={{
                borderRadius: 'var(--card-radius)',
                padding: '0.875rem 1.25rem',
                background: selected ? 'var(--c-card)' : 'transparent',
                border: `1px solid ${selected ? 'var(--accent)' : 'var(--c-border-muted)'}`,
                boxShadow: selected ? 'var(--shadow-card)' : 'none',
              }}
            >
              <span className="block font-bold text-ink">{item.label}</span>
              <span className="block text-base text-ink-dim mt-1 leading-relaxed">
                {item.description}
              </span>
            </button>
          );
        })}
      </div>

      {items.map((item, i) => (
        <div
          key={item.label}
          role="tabpanel"
          id={`${baseId}-panel-${i}`}
          aria-labelledby={`${baseId}-tab-${i}`}
          hidden={i !== active}
          tabIndex={0}
          className={`relative overflow-hidden ${i === active ? 'flex flex-col' : ''}`}
          style={{
            borderRadius: 'var(--card-radius)',
            background: 'var(--c-card)',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-1 z-10"
            style={{ background: item.accent }}
          />
          {/* Fixed 4:3 photo; the crop is biased upward so faces stay in frame. */}
          <div className="overflow-hidden" style={{ aspectRatio: '4 / 3' }}>
            <img
              src={item.image}
              alt={item.imageAlt}
              className="h-full w-full object-cover"
              style={{ objectPosition: 'center 28%' }}
              decoding="async"
            />
          </div>
          <div className="shrink-0" style={{ padding: 'var(--card-pad)' }}>
            <Link to={item.href} className="inline-flex items-center gap-1.5 text-sm font-semibold text-electric-500 hover:text-electric-600 transition-colors">
              Learn more about {item.label.toLowerCase()} <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
};
