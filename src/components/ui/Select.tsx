import { createPortal } from "react-dom";
import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { ChevronDown } from "lucide-react";

import { cn } from "../../lib/utils";

export interface SelectOption {
  label: string;
  value: string;
}

interface SelectProps {
  label: string;
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  disabled?: boolean;
  error?: string;
  className?: string;
}

export function Select({
  label,
  value,
  options,
  onChange,
  disabled,
  error,
  className,
}: SelectProps) {
  const id = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(() =>
    Math.max(
      0,
      options.findIndex((option) => option.value === value),
    ),
  );
  const [listRect, setListRect] = useState<null | {
    top: number;
    left: number;
    width: number;
  }>(null);

  const selectedOption = options.find((option) => option.value === value);

  useEffect(() => {
    setHoveredIndex(
      Math.max(
        0,
        options.findIndex((option) => option.value === value),
      ),
    );
  }, [value, options]);

  useEffect(() => {
    if (!isOpen) return;

    function handleOutsideClick(event: MouseEvent) {
      if (
        buttonRef.current?.contains(event.target as Node) ||
        listRef.current?.contains(event.target as Node)
      ) {
        return;
      }
      setIsOpen(false);
    }

    function handleEscape(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  useLayoutEffect(() => {
    if (!isOpen || !buttonRef.current) {
      setListRect(null);
      return;
    }

    const rect = buttonRef.current.getBoundingClientRect();
    setListRect({
      top: rect.bottom + window.scrollY,
      left: rect.left + window.scrollX,
      width: rect.width,
    });
  }, [isOpen]);

  function handleToggle() {
    if (disabled) {
      return;
    }
    setIsOpen((current) => !current);
  }

  function handleOptionSelect(selectedValue: string) {
    onChange(selectedValue);
    setIsOpen(false);
    buttonRef.current?.focus();
  }

  function handleKeyDown(event: ReactKeyboardEvent<HTMLButtonElement>) {
    if (disabled) {
      return;
    }

    switch (event.key) {
      case "ArrowDown":
      case "ArrowUp": {
        event.preventDefault();
        const nextIndex =
          event.key === "ArrowDown"
            ? Math.min(options.length - 1, hoveredIndex + 1)
            : Math.max(0, hoveredIndex - 1);
        setHoveredIndex(nextIndex);
        setIsOpen(true);
        break;
      }
      case "Enter":
      case " ": {
        event.preventDefault();
        if (isOpen) {
          handleOptionSelect(options[hoveredIndex]?.value ?? value);
        } else {
          setIsOpen(true);
        }
        break;
      }
      case "Home": {
        event.preventDefault();
        setHoveredIndex(0);
        setIsOpen(true);
        break;
      }
      case "End": {
        event.preventDefault();
        setHoveredIndex(options.length - 1);
        setIsOpen(true);
        break;
      }
    }
  }

  return (
    <label className="flex flex-col gap-2 text-sm font-medium text-[var(--color-text)]">
      <span className="text-sm font-semibold">{label}</span>
      <div className={cn("relative overflow-visible", className)}>
        <button
          id={id}
          type="button"
          ref={buttonRef}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-labelledby={id}
          disabled={disabled}
          onClick={handleToggle}
          onKeyDown={handleKeyDown}
          className={cn(
            "min-h-12 w-full rounded-2xl border px-4 py-3 text-left text-sm text-[var(--color-text)] shadow-sm outline-none transition focus:border-[var(--color-primary-mid)] focus:ring-2 focus:ring-[var(--color-primary-soft)]/35 disabled:cursor-not-allowed disabled:opacity-60",
            "border-[var(--color-border)] bg-[var(--color-card)]",
            disabled && "bg-[var(--color-bg)]",
          )}
        >
          <span>{selectedOption?.label ?? "Select"}</span>
          <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-muted)]" />
        </button>
        {isOpen && listRect
          ? createPortal(
              <ul
                ref={listRef}
                role="listbox"
                aria-labelledby={id}
                tabIndex={-1}
                className="absolute z-[9999] max-h-60 overflow-auto rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.25)]"
                style={{
                  top: listRect.top,
                  left: listRect.left,
                  width: listRect.width,
                }}
              >
                {options.map((option, index) => (
                  <li
                    key={option.value}
                    role="option"
                    aria-selected={option.value === value}
                    className={cn(
                      "cursor-pointer px-4 py-3 text-sm transition",
                      option.value === value &&
                        "bg-[var(--color-primary)] text-white",
                      hoveredIndex === index &&
                        option.value !== value &&
                        "bg-[var(--color-bg)]",
                    )}
                    onClick={() => handleOptionSelect(option.value)}
                    onMouseEnter={() => setHoveredIndex(index)}
                  >
                    {option.label}
                  </li>
                ))}
              </ul>,
              document.body,
            )
          : null}
      </div>
      {error ? (
        <span className="text-xs font-medium text-rose-600">{error}</span>
      ) : null}
    </label>
  );
}
