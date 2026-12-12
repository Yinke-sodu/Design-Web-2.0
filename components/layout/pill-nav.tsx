"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import "./pill-nav.css";

type PillNavItem = { label: string; href: string; ariaLabel?: string; icon?: ReactNode };

type PillNavProps = {
  items: readonly PillNavItem[];
  activeIndex: number;
  theme: "dark" | "light";
  bounce?: number;
  stretch?: number;
  ariaLabel?: string;
  className?: string;
};

const THEMES = {
  dark: {
    "--pn-surface": "rgba(38, 35, 46, 0.66)",
    "--pn-solid": "#26232e",
    "--pn-edge": "rgba(255, 255, 255, 0.08)",
    "--pn-rim": "rgba(255, 255, 255, 0.07)",
    "--pn-shadow": "0 22px 44px -20px rgba(0, 0, 0, 0.8), 0 6px 16px -8px rgba(0, 0, 0, 0.5)",
    "--pn-text": "rgba(244, 244, 245, 0.64)",
    "--pn-strong": "#f4f4f5",
    "--pn-pill": "linear-gradient(180deg, #ffffff 0%, #ebebf0 100%)",
    "--pn-pill-ink": "#121016",
    "--pn-pill-shadow": "inset 0 1px 0 rgba(255, 255, 255, 0.9), 0 6px 16px -6px rgba(0, 0, 0, 0.6)",
    "--pn-dot": "#f4f4f5",
    "--pn-ring": "rgba(244, 244, 245, 0.55)",
    "--pn-row-hover": "rgba(255, 255, 255, 0.06)",
    "--pn-blur": "blur(20px) saturate(1.6)",
  },
  light: {
    "--pn-surface": "rgba(240, 240, 243, 0.8)",
    "--pn-solid": "#f0f0f3",
    "--pn-edge": "rgba(24, 24, 27, 0.07)",
    "--pn-rim": "rgba(255, 255, 255, 0.95)",
    "--pn-shadow": "0 22px 44px -22px rgba(24, 24, 27, 0.3), 0 6px 16px -10px rgba(24, 24, 27, 0.16)",
    "--pn-text": "rgba(24, 24, 27, 0.6)",
    "--pn-strong": "#18181b",
    "--pn-pill": "linear-gradient(180deg, #2c2c31 0%, #18181b 100%)",
    "--pn-pill-ink": "#ffffff",
    "--pn-pill-shadow": "inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 6px 14px -6px rgba(24, 24, 27, 0.45)",
    "--pn-dot": "#18181b",
    "--pn-ring": "rgba(24, 24, 27, 0.45)",
    "--pn-row-hover": "rgba(24, 24, 27, 0.05)",
    "--pn-blur": "blur(20px) saturate(1.6)",
  },
} as const;

const SIZES = {
  md: {
    "--pn-h": "44px",
    "--pn-pad": "4px",
    "--pn-inner": "36px",
    "--pn-x": "16px",
    "--pn-font": "14px",
    "--pn-gap": "8px",
    "--pn-mark": "22px",
  },
} as const;

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
const EASE_OUT = "cubic-bezier(0.22, 1, 0.36, 1)";

export default function PillNav({
  items,
  activeIndex,
  theme,
  bounce = 0.3,
  stretch = 0.5,
  ariaLabel = "Main",
  className = "",
}: PillNavProps): ReactNode {
  const rootRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const glideRef = useRef<HTMLSpanElement>(null);
  const inkRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);
  const slotRefs = useRef<(HTMLLIElement | null)[]>([]);
  const engineRef = useRef<{
    enter: (i: number, e: React.PointerEvent) => void;
    leave: () => void;
    focus: (i: number, e: React.FocusEvent) => void;
    blur: () => void;
    refresh: () => void;
  } | null>(null);
  const [, forceRender] = useState(0);

  const vars: Record<string, string> = {
    ...(THEMES[theme] as Record<string, string>),
    ...(SIZES.md as Record<string, string>),
  };

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const state = {
      x0: 0, x1: 0, v0: 0, v1: 0,
      alpha: 0, pop: 1,
      hover: -1, focus: false,
    };
    const rects: { left: number; width: number }[] = [];
    let trackHeight = 0;
    let raf = 0;
    let last = 0;

    const settingsRef = { bounce: clamp(bounce, 0, 1), stretch: clamp(stretch, 0, 1), activeIndex };

    const measure = () => {
      const track = trackRef.current;
      if (!track) return;
      trackHeight = track.offsetHeight;
      slotRefs.current.forEach((slot) => {
        if (!slot) return;
        const i = slotRefs.current.indexOf(slot);
        rects[i] = { left: slot.offsetLeft, width: slot.offsetWidth };
        const reach = Math.ceil(2 * Math.sqrt((slot.offsetWidth / 2) ** 2 + slot.offsetHeight ** 2)) + 2;
        slot.style.setProperty("--pn-fill", `${reach}px`);
      });
    };

    const render = () => {
      const glideEl = glideRef.current;
      const ink = inkRef.current;
      const width = Math.max(0, state.x1 - state.x0);
      const scale = state.pop;
      const target = rects[state.hover >= 0 ? state.hover : settingsRef.activeIndex];
      const squash = target ? 1 - clamp((width / Math.max(target.width, 1) - 1) * 0.3, 0, 0.14) : 1;
      if (glideEl) {
        glideEl.style.width = `${width}px`;
        glideEl.style.transform = `translate3d(${state.x0}px, 0, 0) scale(${scale}, ${scale * squash})`;
        glideEl.style.opacity = `${state.alpha}`;
      }
      if (ink) {
        const half = (width * scale) / 2;
        const center = (state.x0 + state.x1) / 2;
        const inset = (trackHeight * (1 - scale * squash)) / 2;
        ink.style.clipPath = `inset(${inset}px ${(ink.offsetWidth - center - half)}px ${inset}px ${center - half}px round ${trackHeight / 2}px)`;
        ink.style.opacity = `${state.alpha}`;
      }
    };

    const tick = (now: number) => {
      raf = 0;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
      last = now;
      const target = rects[state.hover >= 0 ? state.hover : settingsRef.activeIndex];
      const zeta = 1 - 0.55 * settingsRef.bounce;
      const base = 520;
      let busy = false;

      if (target) {
        const t0 = target.left;
        const t1 = target.left + target.width;
        if (state.alpha < 0.02) { state.x0 = t0; state.x1 = t1; state.v0 = 0; state.v1 = 0; state.pop = 0.9; }
        if (reduce) { state.x0 = t0; state.x1 = t1; state.v0 = 0; state.v1 = 0; }
        else {
          const direction = Math.sign((t0 + t1) / 2 - (state.x0 + state.x1) / 2);
          const lead = base * (1 + 0.9 * settingsRef.stretch);
          const trail = base * (1 - 0.5 * settingsRef.stretch);
          const k0 = direction < 0 ? lead : direction > 0 ? trail : base;
          const k1 = direction > 0 ? lead : direction < 0 ? trail : base;
          const steps = Math.ceil(dt / (1 / 240));
          const h = dt / steps;
          for (let i = 0; i < steps; i++) {
            state.v0 += (-k0 * (state.x0 - t0) - 2 * zeta * Math.sqrt(k0) * state.v0) * h;
            state.x0 += state.v0 * h;
            state.v1 += (-k1 * (state.x1 - t1) - 2 * zeta * Math.sqrt(k1) * state.v1) * h;
            state.x1 += state.v1 * h;
          }
        }
        state.alpha += (1 - state.alpha) * (reduce ? 1 : 1 - Math.exp(-dt / 0.06));
        busy = Math.abs(state.x0 - t0) > 0.05 || Math.abs(state.x1 - t1) > 0.05 || state.alpha < 0.999;
      } else {
        state.alpha += (0 - state.alpha) * (reduce ? 1 : 1 - Math.exp(-dt / 0.07));
        busy = state.alpha > 0.002;
      }
      state.pop += (1 - state.pop) * (reduce ? 1 : 1 - Math.exp(-dt / 0.09));
      if (Math.abs(1 - state.pop) > 0.001) busy = true;
      render();
      if (busy) raf = requestAnimationFrame(tick);
    };

    const wake = () => { if (!raf) { last = 0; raf = requestAnimationFrame(tick); } };

    measure();
    render();
    wake();

    const engine = {
      enter: (i: number, e: React.PointerEvent) => { if (e.pointerType === "touch") return; state.hover = i; state.focus = false; wake(); },
      leave: () => { if (state.focus) return; state.hover = -1; wake(); },
      focus: (i: number, e: React.FocusEvent) => {
        const el = e.target as HTMLElement;
        state.focus = el.matches(":focus-visible");
        state.hover = state.focus ? i : state.hover; wake();
      },
      blur: () => { if (!state.focus) return; state.focus = false; state.hover = -1; wake(); },
      refresh: () => { measure(); render(); wake(); },
    };
    engineRef.current = engine;

    const ro = new ResizeObserver(() => { measure(); render(); wake(); });
    if (trackRef.current) ro.observe(trackRef.current);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [activeIndex, bounce, stretch]);

  useEffect(() => { engineRef.current?.refresh(); forceRender((n) => n + 1); });

  const face = (item: PillNavItem) => (<>{item.icon}{item.label}</>);

  return (
    <nav
      ref={rootRef}
      className={`pill-nav ${className}`}
      data-layout="split"
      data-items="pill"
      data-hover-effect="fill"
      data-indicator="pill"
      style={vars as React.CSSProperties}
      aria-label={ariaLabel}
    >
      <div className="pill-nav__surface pill-nav__bar">
        <div ref={trackRef} className="pill-nav__track" onPointerLeave={() => engineRef.current?.leave()}>
          <ul className="pill-nav__list">
            {items.map((item, index) => {
              const isActive = index === activeIndex;
              const common: Record<string, unknown> = {
                className: "pill-nav__item",
                onFocus: (e: React.FocusEvent) => engineRef.current?.focus(index, e),
                onBlur: () => engineRef.current?.blur(),
              };
              if (isActive) common["aria-current"] = "page";
              if (item.ariaLabel) common["aria-label"] = item.ariaLabel;
              return (
                <li
                  key={item.href}
                  ref={(el) => { slotRefs.current[index] = el; }}
                  className="pill-nav__slot"
                  data-on={isActive ? "" : undefined}
                  onPointerEnter={(e) => engineRef.current?.enter(index, e)}
                >
                  <Link href={item.href} {...common}>
                    <span className="pill-nav__fill" aria-hidden="true" />
                    <span className="pill-nav__face">{face(item)}</span>
                    <span className="pill-nav__face-alt" aria-hidden="true">{face(item)}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <span ref={glideRef} className="pill-nav__glide" aria-hidden="true" />
          <div ref={inkRef} className="pill-nav__ink" aria-hidden="true">
            {items.map((item) => (
              <span key={item.href} className="pill-nav__ink-item">{face(item)}</span>
            ))}
          </div>
        </div>
        <span className="pill-nav__rim" />
      </div>
    </nav>
  );
}
