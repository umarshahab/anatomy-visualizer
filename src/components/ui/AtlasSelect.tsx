import { useEffect, useId, useRef, useState } from 'react';
import type { ReactNode } from 'react';

export interface AtlasSelectOption<T extends string> {
  value: T;
  label: string;
}

interface AtlasSelectProps<T extends string> {
  id?: string;
  ariaLabel: string;
  value: T;
  options: AtlasSelectOption<T>[];
  onChange: (value: T) => void;
  leadingIcon?: ReactNode;
  size?: 'md' | 'sm';
  className?: string;
  surface?: 'white' | 'tile';
  menuPlacement?: 'top' | 'bottom';
}

/**
 * Dropdown presisi bergaya instrumen optik agar tinggi, tipografi, chevron, dan menu
 * konsisten di semua sistem operasi tanpa panah native OS yang tidak rata.
 */
export function AtlasSelect<T extends string>({
  id,
  ariaLabel,
  value,
  options,
  onChange,
  leadingIcon,
  size = 'md',
  className = '',
  surface = 'white',
  menuPlacement = 'bottom',
}: AtlasSelectProps<T>) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const generatedId = useId();
  const listboxId = `${id ?? generatedId}-listbox`;

  const selected = options.find((opt) => opt.value === value) ?? options[0];

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const handleButtonKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    const idx = Math.max(
      0,
      options.findIndex((o) => o.value === value)
    );
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (!open) {
        setOpen(true);
      } else {
        const next = options[(idx + 1) % options.length];
        if (next) onChange(next.value);
      }
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (!open) {
        setOpen(true);
      } else {
        const prev = options[(idx - 1 + options.length) % options.length];
        if (prev) onChange(prev.value);
      }
    }
  };

  const heightClass = size === 'sm' ? 'h-8 px-2.5 text-xs' : 'h-10 px-3 text-[13px]';
  const bgClass = surface === 'tile' ? 'bg-tile border-line' : 'bg-surface border-line-strong/75';
  const radiusClass = size === 'sm' ? 'rounded-[2px]' : 'rounded-[3px]';

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      <button
        ref={buttonRef}
        id={id}
        type="button"
        role="combobox"
        aria-label={ariaLabel}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={listboxId}
        onClick={() => setOpen((prev) => !prev)}
        onKeyDown={handleButtonKeyDown}
        className={`flex w-full items-center justify-between gap-2 border font-medium text-ink transition-colors hover:border-ink focus-visible:border-ink ${heightClass} ${bgClass} ${radiusClass}`}
      >
        <span className="flex min-w-0 items-center gap-2">
          {leadingIcon && <span className="shrink-0">{leadingIcon}</span>}
          <span className="truncate">{selected?.label}</span>
        </span>
        <svg
          viewBox="0 0 12 12"
          aria-hidden="true"
          className={`h-3 w-3 shrink-0 text-muted transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          }`}
          fill="none"
        >
          <path
            d="M2.5 4.5L6 8l3.5-3.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {open && (
        <ul
          id={listboxId}
          role="listbox"
          aria-label={ariaLabel}
          className={`absolute left-0 z-50 max-h-64 min-w-full overflow-y-auto border border-ink/25 bg-surface py-1 ${
            menuPlacement === 'top' ? 'bottom-[calc(100%+4px)]' : 'top-[calc(100%+4px)]'
          }`}
        >
          {options.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <li
                key={opt.value}
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                  buttonRef.current?.focus();
                }}
                className={`cursor-pointer border-l-2 px-3 py-2 text-xs transition-colors ${
                  isSelected
                    ? 'border-l-primary bg-primary-wash/60 font-semibold text-ink'
                    : 'border-l-transparent font-normal text-ink-soft hover:bg-tile'
                }`}
              >
                {opt.label}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
