import { useEffect, useRef } from "react";

// An eight-pointed star tile, the geometry behind mashrabiya screens.
const tile = (stroke) =>
  `<svg xmlns='http://www.w3.org/2000/svg' width='96' height='96' viewBox='0 0 96 96' fill='none' stroke='${stroke}' stroke-width='1'><rect x='24' y='24' width='48' height='48'/><polygon points='48,10 86,48 48,86 10,48'/><circle cx='48' cy='48' r='14'/></svg>`;
const toUrl = (svg) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;

const faint = toUrl(tile("#E6E4E0"));
const red = toUrl(tile("#F10909"));

/**
 * A pale lattice that lights up in red around a moving point,
 * like sun passing through a screen. Follows the pointer; drifts on its own
 * when idle. Static when the visitor prefers reduced motion.
 */
export default function Lattice() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const set = (x, y) => {
      el.style.setProperty("--mx", `${x}px`);
      el.style.setProperty("--my", `${y}px`);
    };
    const size = () => el.getBoundingClientRect();

    const start = size();
    set(start.width * 0.7, start.height * 0.4);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    let raf = 0;
    let t = 0;
    let idleTimer = 0;
    let pointerActive = false;

    const onMove = (e) => {
      const r = size();
      if (e.clientY < r.top || e.clientY > r.bottom) return;
      pointerActive = true;
      set(e.clientX - r.left, e.clientY - r.top);
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        pointerActive = false;
      }, 2500);
    };

    const loop = () => {
      if (!pointerActive) {
        t += 0.004;
        const r = size();
        set(r.width * (0.66 + 0.2 * Math.sin(t)), r.height * (0.42 + 0.22 * Math.cos(t * 0.8)));
      }
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", onMove);
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.clearTimeout(idleTimer);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="lattice"
      aria-hidden="true"
      style={{ "--tile-faint": faint, "--tile-red": red }}
    >
      <div className="lattice__base" />
      <div className="lattice__lit" />
      <div className="lattice__glow" />
    </div>
  );
}
