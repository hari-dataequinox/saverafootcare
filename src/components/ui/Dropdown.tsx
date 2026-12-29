"use client";

import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { Check, ChevronDown, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type DropdownOption<T extends string = string> = {
  value: T;
  label: string;
  disabled?: boolean;
};

type Props<T extends string = string> = {
  id?: string;
  options: DropdownOption<T>[];
  value: T | "";
  onChange: (value: T | "") => void;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyMessage?: string;
  disabled?: boolean;
  clearable?: boolean;
  searchable?: boolean;
  className?: string;
  "aria-label"?: string;
};

export function Dropdown<T extends string = string>({
  id,
  options,
  value,
  onChange,
  placeholder = "Select…",
  searchPlaceholder,
  emptyMessage = "No matches",
  disabled,
  clearable = true,
  searchable = true,
  className,
  "aria-label": ariaLabel,
}: Props<T>) {
  const autoId = useId();
  const listboxId = `${autoId}-listbox`;
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [highlight, setHighlight] = useState(0);

  const selected = useMemo(
    () => options.find((o) => o.value === value) ?? null,
    [options, value]
  );

  const filtered = useMemo(() => {
    if (!searchable || !open || !query.trim()) return options;
    const q = query.trim().toLowerCase();
    return options.filter((o) => o.label.toLowerCase().includes(q));
  }, [options, query, searchable, open]);

  const close = () => {
    setOpen(false);
    setQuery("");
  };

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) close();
    };
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    setHighlight(0);
  }, [open, query]);

  const pick = (next: T | "") => {
    onChange(next);
    setOpen(false);
    setQuery("");
  };

  const openList = () => {
    if (disabled) return;
    setOpen(true);
    if (searchable) {
      setQuery("");
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  };

  const onInputKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!open) {
        openList();
        return;
      }
      setHighlight((h) => Math.min(h + 1, Math.max(filtered.length - 1, 0)));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlight((h) => Math.max(h - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (!open) {
        openList();
        return;
      }
      const opt = filtered[highlight];
      if (opt && !opt.disabled) pick(opt.value);
    } else if (e.key === "Escape") {
      e.preventDefault();
      close();
    }
  };

  const onTriggerKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;
    if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setOpen(true);
    }
  };

  const inputValue = open ? query : selected?.label ?? "";
  const inputPlaceholder = searchPlaceholder || placeholder;

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <div className="relative">
        {searchable ? (
          <input
            ref={inputRef}
            id={id}
            type="text"
            disabled={disabled}
            role="combobox"
            aria-expanded={open}
            aria-controls={listboxId}
            aria-autocomplete="list"
            aria-label={ariaLabel}
            aria-activedescendant={
              open && filtered[highlight]
                ? `${listboxId}-opt-${highlight}`
                : undefined
            }
            value={inputValue}
            placeholder={inputPlaceholder}
            onFocus={() => {
              if (!disabled) openList();
            }}
            onChange={(e) => {
              setQuery(e.target.value);
              if (!open) setOpen(true);
            }}
            onKeyDown={onInputKeyDown}
            className={cn(
              "input pr-12",
              clearable && selected && "pr-16",
              disabled && "pointer-events-none opacity-50",
              open &&
                "border-primary shadow-[0_0_0_3px_color-mix(in_srgb,var(--primary)_25%,transparent)]"
            )}
            autoComplete="off"
          />
        ) : (
          <button
            type="button"
            id={id}
            disabled={disabled}
            aria-haspopup="listbox"
            aria-expanded={open}
            aria-controls={listboxId}
            aria-label={ariaLabel}
            onClick={() => {
              if (disabled) return;
              setOpen((v) => !v);
            }}
            onKeyDown={onTriggerKeyDown}
            className={cn(
              "input items-center justify-between gap-2 pr-12 text-left",
              clearable && selected && "pr-16",
              disabled && "pointer-events-none opacity-50",
              open &&
                "border-primary shadow-[0_0_0_3px_color-mix(in_srgb,var(--primary)_25%,transparent)]"
            )}
          >
            <span
              className={cn(
                "min-w-0 flex-1 truncate",
                !selected && "text-muted-foreground"
              )}
            >
              {selected?.label ?? placeholder}
            </span>
          </button>
        )}

        <div className="pointer-events-none absolute inset-y-0 right-2 flex items-center gap-0.5">
          {clearable && selected && !disabled ? (
            <button
              type="button"
              tabIndex={-1}
              aria-label="Clear"
              className="pointer-events-auto rounded-full p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                pick("");
                if (searchable) {
                  requestAnimationFrame(() => inputRef.current?.focus());
                }
              }}
            >
              <X className="h-3.5 w-3.5" />
            </button>
          ) : null}
          <button
            type="button"
            tabIndex={-1}
            aria-label={open ? "Close options" : "Open options"}
            disabled={disabled}
            className="pointer-events-auto rounded-full p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              if (disabled) return;
              if (open) {
                close();
              } else {
                openList();
              }
            }}
          >
            <ChevronDown
              className={cn("h-4 w-4 transition", open && "rotate-180")}
              aria-hidden
            />
          </button>
        </div>
      </div>

      {open ? (
        <div
          className="absolute left-0 right-0 z-50 mt-2 overflow-hidden rounded-[18px] border border-border bg-card shadow-[var(--shadow-card)]"
          role="presentation"
        >
          <ul
            id={listboxId}
            role="listbox"
            aria-label={ariaLabel || placeholder}
            className="max-h-56 overflow-y-auto py-1.5"
          >
            {filtered.length === 0 ? (
              <li className="px-4 py-3 text-sm text-muted-foreground">
                {emptyMessage}
              </li>
            ) : (
              filtered.map((opt, index) => {
                const active = opt.value === value;
                const highlighted = index === highlight;
                return (
                  <li key={opt.value} role="presentation">
                    <button
                      type="button"
                      id={`${listboxId}-opt-${index}`}
                      role="option"
                      aria-selected={active}
                      disabled={opt.disabled}
                      onMouseEnter={() => setHighlight(index)}
                      onClick={() => {
                        if (!opt.disabled) pick(opt.value);
                      }}
                      className={cn(
                        "flex w-full items-center justify-between gap-2 px-4 py-2.5 text-left text-sm transition",
                        highlighted && "bg-primary-soft/70",
                        active && "font-bold text-primary",
                        opt.disabled && "opacity-40"
                      )}
                    >
                      <span className="truncate">{opt.label}</span>
                      {active ? <Check className="h-4 w-4 shrink-0" /> : null}
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
