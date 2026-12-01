import React, { useEffect, useRef, useState } from "react";
import "./CyberCat.css";
const preference = "portfolio.cyberCat";
const motionQuery =
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
const size = 42;
const clamp = (v, max) => Math.max(0, Math.min(v, max));
function Sprite() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" shapeRendering="crispEdges">
      <g
        fill="#13181e"
        stroke="#89a3a0"
        strokeWidth=".65"
        strokeLinejoin="round"
      >
        <path className="tail" d="M10 17H5v-2H3v-4H1v6h2v2h3v1h4z" />
        <path className="curl" d="M5 19v-3h3v-3h7v-2h5v2h2v6h-2v1H8v1H3v-2z" />
        <g className="upright">
          <path className="striding" d="M6 14h3v-2h8v3h2v4h-2v2h-3v-3H9v3H6z" />
          <path className="sitting" d="M6 20v-4h2v-3h3v-2h5v4h2v5h-3v1H6z" />
          <path d="M10 7V3h2v2h2v1h3V5h2V3h2v5h1v6h-2v2h-8v-1h-2z" />
        </g>
      </g>
      <g className="upright">
        <path fill="#ab98c5" d="M11 5h1v2h-1zm8 1h1v1h-1z" />
        <path className="eyes" fill="#85ead7" d="M13 9h2v2h-2zm6 0h2v2h-2z" />
        <path fill="#a697af" d="M16 12h2v1h-2z" />
        <path fill="#59b8ae" d="M12 15h7v1h-7z" />
      </g>
      <path className="lids" fill="#85c9be" d="M15 16h2v1h-2zm4 0h2v1h-2z" />
    </svg>
  );
}
export default function CyberCat() {
  const [enabled, setEnabled] = useState(() => {
    try {
      return localStorage.getItem(preference) !== "off";
    } catch {
      return true;
    }
  });
  const [canFollow, setCanFollow] = useState(
    () => matchMedia(motionQuery).matches,
  );
  const sprite = useRef(null);
  useEffect(() => {
    const media = matchMedia(motionQuery);
    const update = () => setCanFollow(media.matches);
    media.addEventListener("change", update);
    update();
    return () => media.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    if (!enabled || !canFollow) return;
    const el = sprite.current;
    let x = 14,
      y = innerHeight - size - 12,
      tx = x,
      ty = y,
      frame = 0,
      last = 0,
      sleepTimer,
      heartTimer;
    const draw = () => {
      el.style.transform = "translate3d(" + x + "px," + y + "px,0)";
    };
    function sit() {
      el.dataset.pose = "sit";
      clearTimeout(sleepTimer);
      sleepTimer = setTimeout(() => {
        el.dataset.pose = "sleep";
      }, 8000);
    }
    function step(now) {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const dx = tx - x,
        dy = ty - y,
        d = Math.hypot(dx, dy);
      if (d < 1.5) {
        frame = 0;
        sit();
        return;
      }
      const speed = Math.min(720, Math.max(65, d * 5)),
        fraction = Math.min(1, (speed * dt) / d);
      if (Math.abs(dx) > 2) el.dataset.face = dx < 0 ? "left" : "right";
      el.dataset.pose = d > 160 ? "run" : "walk";
      x += dx * fraction;
      y += dy * fraction;
      draw();
      frame = requestAnimationFrame(step);
    }
    const inside = (e) =>
      e.clientX >= x &&
      e.clientX <= x + size &&
      e.clientY >= y &&
      e.clientY <= y + size;
    function move(e) {
      if (e.pointerType !== "mouse" || document.hidden) return;
      el.hidden = false;
      clearTimeout(sleepTimer);
      if (inside(e)) {
        tx = x;
        ty = y;
        sit();
        return;
      }
      tx = clamp(
        e.clientX + (e.clientX < innerWidth / 2 ? 18 : -size - 18),
        innerWidth - size,
      );
      ty = clamp(e.clientY + 16, innerHeight - size);
      if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(step);
      }
    }
    // Observe the click without intercepting the page control underneath.
    function pet(e) {
      if (
        e.pointerType !== "mouse" ||
        e.button !== 0 ||
        el.hidden ||
        !inside(e)
      )
        return;
      el.dataset.heart = "true";
      clearTimeout(heartTimer);
      heartTimer = setTimeout(() => delete el.dataset.heart, 620);
    }
    function pause() {
      cancelAnimationFrame(frame);
      frame = 0;
      clearTimeout(sleepTimer);
      clearTimeout(heartTimer);
      delete el.dataset.heart;
      el.hidden = true;
    }
    function resize() {
      x = clamp(x, innerWidth - size);
      y = clamp(y, innerHeight - size);
      tx = clamp(tx, innerWidth - size);
      ty = clamp(ty, innerHeight - size);
      draw();
    }
    draw();
    sit();
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", pet, { passive: true });
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", pause);
    document.documentElement.addEventListener("pointerleave", pause);
    return () => {
      pause();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", pet);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", pause);
      document.documentElement.removeEventListener("pointerleave", pause);
    };
  }, [enabled, canFollow]);
  function toggle() {
    const next = !enabled;
    setEnabled(next);
    try {
      localStorage.setItem(preference, next ? "on" : "off");
    } catch {
      /* Session-only when storage is unavailable. */
    }
  }
  return (
    <>
      <button
        type="button"
        className="icon cat-toggle"
        title={enabled ? "Turn Cyber Cat off" : "Turn Cyber Cat on"}
        aria-label="Cyber Cat"
        aria-pressed={enabled}
        onClick={toggle}
      >
        <Sprite />
      </button>
      {enabled && canFollow && (
        <div
          ref={sprite}
          className="cyber-cat"
          data-pose="sit"
          aria-hidden="true"
        >
          <div className="cat-direction">
            <Sprite />
          </div>
          <span className="cat-heart">♥</span>
        </div>
      )}
    </>
  );
}
