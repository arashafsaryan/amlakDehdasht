"use client";

import { useEffect, useId, useRef, useState } from "react";
import Icon from "./Icon";
import styles from "./Select.module.css";

/**
 * Premium custom select (listbox) with full keyboard support.
 * variant: "search" (inside the hero search bar) | "pill" (compact filters)
 */
export default function Select({
  value,
  onChange,
  options,
  ariaLabel,
  variant = "pill",
  className = "",
}) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const rootRef = useRef(null);
  const buttonRef = useRef(null);
  const listId = useId();
  const selected = options.find((option) => option.value === value) || options[0];
  const selectedIndex = options.findIndex((option) => option.value === value);

  const openMenu = (highlight = selectedIndex) => {
    setActiveIndex(highlight);
    setOpen(true);
  };

  const closeMenu = (refocus = false) => {
    setOpen(false);
    setActiveIndex(-1);
    if (refocus && buttonRef.current) buttonRef.current.focus();
  };

  // Close on outside click.
  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) closeMenu();
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  const commit = (index) => {
    const option = options[index];
    if (option) onChange(option.value);
    closeMenu(true);
  };

  const onKeyDown = (event) => {
    const { key } = event;
    if (key === "ArrowDown" || key === "ArrowUp") {
      event.preventDefault();
      if (!open) {
        openMenu(selectedIndex);
        return;
      }
      const step = key === "ArrowDown" ? 1 : -1;
      const start = activeIndex === -1 ? selectedIndex : activeIndex;
      setActiveIndex((start + step + options.length) % options.length);
    } else if (key === "Enter" || key === " ") {
      event.preventDefault();
      if (!open) openMenu(selectedIndex);
      else commit(activeIndex === -1 ? selectedIndex : activeIndex);
    } else if (key === "Escape") {
      if (open) {
        event.preventDefault();
        closeMenu(true);
      }
    } else if (key === "Tab") {
      closeMenu();
    } else if (key === "Home" && open) {
      event.preventDefault();
      setActiveIndex(0);
    } else if (key === "End" && open) {
      event.preventDefault();
      setActiveIndex(options.length - 1);
    }
  };

  return (
    <div ref={rootRef} className={`${styles.wrap} ${styles[variant]} ${className}`}>
      <button
        ref={buttonRef}
        type="button"
        className={styles.control}
        onClick={() => (open ? closeMenu() : openMenu())}
        onKeyDown={onKeyDown}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={ariaLabel}
      >
        <span className={styles.value}>{selected?.label}</span>
        <Icon name="chevron-down" className={`${styles.chevron} ${open ? styles.chevronOpen : ""}`} />
      </button>

      {open ? (
        <ul id={listId} role="listbox" className={styles.menu} aria-label={ariaLabel}>
          {options.map((option, index) => {
            const isSelected = option.value === value;
            return (
              <li
                key={option.value}
                role="option"
                aria-selected={isSelected}
                className={`${styles.option} ${isSelected ? styles.optionSelected : ""} ${
                  index === activeIndex ? styles.optionActive : ""
                }`}
                onMouseEnter={() => setActiveIndex(index)}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => commit(index)}
              >
                <span>{option.label}</span>
                {isSelected ? <Icon name="check" /> : null}
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
