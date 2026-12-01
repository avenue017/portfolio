import React from "react";
import { Fingerprint } from "lucide-react";

// Abstract illustration. Ridges follow a warped oval field with a looping core.
function Ridges() {
  const ridges = [];
  for (let i = 0; i < 34; i++) {
    const r = 7 + i * 3.35,
      points = [];
    for (let j = 0; j <= 360; j += 2) {
      const t = (j * Math.PI) / 180;
      let x = r * Math.cos(t),
        y = r * 1.24 * Math.sin(t);
      x += 13 * Math.sin(y / 49) + 5 * Math.sin(t * 3 + i / 13);
      y +=
        8 * Math.sin(x / 28) * Math.exp(-r / 135) -
        12 * Math.cos(t) * Math.exp(-r / 105);
      const gap =
        (i % 7 === 1 && j > 190 && j < 203) ||
        (i % 9 === 5 && j > 314 && j < 332) ||
        (i % 6 === 0 && j > 82 && j < 91);
      points.push(
        gap
          ? ""
          : (j === 0 || points.at(-1) === "" ? "M" : "L") +
              (x + 160).toFixed(1) +
              " " +
              (y + 172).toFixed(1),
      );
    }
    ridges.push(
      <path key={i} d={points.join(" ")} opacity={0.95 - i * 0.009} />,
    );
  }
  return (
    <svg className="ridges" aria-hidden="true" viewBox="0 0 320 344">
      <defs>
        <linearGradient
          id="ink"
          x1="0"
          y1="0"
          x2="1"
          y2=".85"
          gradientUnits="objectBoundingBox"
        >
          <stop stopColor="#c9fff2" />
          <stop offset=".44" stopColor="#55e0c9" />
          <stop offset="1" stopColor="#117d79" />
        </linearGradient>
      </defs>
      <g
        transform="rotate(16 160 172)"
        fill="none"
        stroke="url(#ink)"
        strokeWidth="1.7"
        strokeLinecap="round"
      >
        {ridges}
      </g>
    </svg>
  );
}
export default function Identity({ person, academic }) {
  return (
    <figure className="identity">
      <div className="scan">
        {person.photo ? (
          <img className="portrait" src={person.photo} alt={person.name} />
        ) : (
          <Ridges />
        )}
        <div className="corners" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </div>
      </div>
      <figcaption>
        <span className="identity-icon">
          <Fingerprint size={24} />
        </span>
        <div>
          <strong>{person.name}</strong>
          <small>Cybersecurity portfolio</small>
        </div>
      </figcaption>
    </figure>
  );
}
