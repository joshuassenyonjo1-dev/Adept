import type { CSSProperties } from "react";

// ponytail: 12 CSS particles — ceiling is ~20 spans; upgrade to one canvas + rAF if we need denser fields.

const PARTICLES = [
  { l: "7%", t: "16%", d: "0s", s: "11s", n: 2 },
  { l: "22%", t: "72%", d: "1.4s", s: "13s", n: 3 },
  { l: "38%", t: "28%", d: "2.1s", s: "9s", n: 2 },
  { l: "54%", t: "8%", d: "0.6s", s: "14s", n: 2 },
  { l: "69%", t: "54%", d: "3s", s: "10s", n: 3 },
  { l: "83%", t: "22%", d: "1.8s", s: "12s", n: 2 },
  { l: "91%", t: "78%", d: "2.6s", s: "15s", n: 2 },
  { l: "14%", t: "48%", d: "4s", s: "11s", n: 2 },
  { l: "47%", t: "86%", d: "0.9s", s: "13s", n: 3 },
  { l: "61%", t: "36%", d: "3.4s", s: "10s", n: 2 },
  { l: "31%", t: "12%", d: "2.2s", s: "16s", n: 2 },
  { l: "76%", t: "64%", d: "1.1s", s: "12s", n: 3 },
] as const;

export function Atmosphere() {
  return (
    <div className="atmosphere" aria-hidden>
      <div className="atmosphere-wash" />
      <div className="orb orb-a" />
      <div className="orb orb-b" />
      <div className="orb orb-c" />
      <div className="shaft shaft-a" />
      <div className="shaft shaft-b" />
      {PARTICLES.map((p) => (
        <span
          key={`${p.l}${p.t}`}
          className="particle"
          style={
            {
              left: p.l,
              top: p.t,
              width: p.n,
              height: p.n,
              animationDelay: p.d,
              animationDuration: p.s,
            } as CSSProperties
          }
        />
      ))}
      <div className="film-grain" />
    </div>
  );
}
