"use client";

import { Children, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

interface EventTabsProps {
  labels: { when: string; title: string }[];
  children: ReactNode;
}

/** Shows one event story at a time; the tabs switch between them with a soft fade. */
export function EventTabs({ labels, children }: EventTabsProps) {
  const panels = Children.toArray(children);
  const [active, setActive] = useState(0);
  const id = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  if (panels.length <= 1) return <>{panels}</>;

  const onKeyDown = (e: KeyboardEvent) => {
    const delta = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!delta) return;
    e.preventDefault();
    const next = (active + delta + panels.length) % panels.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="ev-tabs">
      <div className="ev-tablist" role="tablist" aria-label="Hosted events" onKeyDown={onKeyDown}>
        {labels.map((label, i) => (
          <button
            key={label.title}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${i}`}
            aria-controls={`${id}-panel-${i}`}
            aria-selected={i === active}
            tabIndex={i === active ? 0 : -1}
            className="ev-tab"
            onClick={() => setActive(i)}
          >
            <span className="mono plain">{label.when}</span>
            <b>{label.title}</b>
          </button>
        ))}
      </div>
      {panels.map((panel, i) => (
        <div
          key={i}
          role="tabpanel"
          id={`${id}-panel-${i}`}
          aria-labelledby={`${id}-tab-${i}`}
          hidden={i !== active}
          className="ev-panel"
        >
          {panel}
        </div>
      ))}
    </div>
  );
}
