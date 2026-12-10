"use client";
import { useEffect, useRef } from "react";

const ANCHOR = -100; // titik gantung, di belakang navbar
const N = 10; // jumlah ruas tali (makin banyak makin lentur)
const SEG = 21; // panjang tiap ruas
const REST = ANCHOR + N * SEG;
const TEXT = ("WEB DEVELOPER & IT ENTHUSIAST" + "\u00a0".repeat(16)).repeat(8);

export default function LanyardCard() {
  const stage = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const backSide = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const s = stage.current!,
      el = card.current!;
    const [rope, stitch, inner, textLine] = Array.from(
      s.querySelectorAll("path"),
    );
    // titik 0 = gantungan, titik N = klip, titik N+1 = pusat berat kartu
    const P = Array.from({ length: N + 2 }, (_, i) => {
      const x = i * 5,
        y = i <= N ? ANCHOR + i * SEG : REST + 180;
      return { x, y, ox: x, oy: y };
    });
    const clip = P[N];
    let drag: { dx: number; dy: number; x: number; y: number } | null = null;
    let angle = 0,
      flip = 0,
      spin = 0,
      last = performance.now(),
      acc = 0,
      frame = 0;

    el.onpointerdown = (e) => {
      el.setPointerCapture(e.pointerId);
      drag = {
        dx: e.clientX - clip.x,
        dy: e.clientY - clip.y,
        x: clip.x,
        y: clip.y,
      };
    };
    el.onpointermove = (e) => {
      if (!drag) return;
      drag.x = e.clientX - drag.dx;
      drag.y = e.clientY - drag.dy;
    };

    el.onpointerup = el.onpointercancel = () => {
      if (!drag) return;
      drag = null;
      // makin jauh tarikannya, makin kencang putarannya saat dilepas
      const jauh = Math.hypot(clip.x, clip.y - REST);
      spin = (clip.x < 0 ? 1 : -1) * Math.min(18, jauh * 0.06);
    };

    function step() {
      for (const p of P.slice(1)) {
        const redam = drag ? 0.85 : 0.99; // saat dipegang, getaran cepat hilang
        const vx = (p.x - p.ox) * redam,
          vy = (p.y - p.oy) * redam;
        p.ox = p.x;
        p.oy = p.y;
        p.x += vx;
        p.y += vy + 0.12; // 0.12 = gravitasi
      }
      if (drag) {
        clip.x += (drag.x - clip.x) * 0.25;
        clip.y += (drag.y - clip.y) * 0.25;
        // kartu ditahan tegak di bawah klip, tidak goyang
        const com = P[N + 1];
        com.x = com.ox = clip.x;
        com.y = com.oy = clip.y + 180;
      }
      for (let n = 0; n < 40; n++) {
        for (let i = 0; i <= N; i++) {
          const a = P[i],
            b = P[i + 1];
          const dx = b.x - a.x,
            dy = b.y - a.y,
            d = Math.hypot(dx, dy) || 1;
          const wa = i === 0 || (drag && i === N) ? 0 : 1;
          const wb = drag && i === N - 1 ? 0 : 1;
          const f = (d - (i < N ? SEG : 180)) / d / (wa + wb || 1);
          a.x += dx * f * wa;
          a.y += dy * f * wa;
          b.x -= dx * f * wb;
          b.y -= dy * f * wb;
        }
      }
      const front = Math.round(flip / 360) * 360;
      if (drag) {
        // saat ditarik: tetap menghadap depan
        spin = 0;
        flip += (front - flip) * 0.08;
      } else {
        // saat dilepas: berputar, lalu berhenti di depan
        if (Math.abs(spin) < 3) spin = (spin + (front - flip) * 0.002) * 0.96;
        else spin *= 0.985;
        flip += spin;
      }
    }

    // kurva halus yang melewati semua titik (Catmull-Rom)
    function curve(pts: { x: number; y: number }[], c: number) {
      let d = `M${c + pts[0].x} ${pts[0].y}`;
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i - 1] || pts[i],
          b = pts[i],
          e = pts[i + 1],
          f = pts[i + 2] || e;
        d += ` C${c + b.x + (e.x - a.x) / 6} ${b.y + (e.y - a.y) / 6}`;
        d += ` ${c + e.x - (f.x - b.x) / 6} ${e.y - (f.y - b.y) / 6} ${c + e.x} ${e.y}`;
      }
      return d;
    }

    function tick(t: number) {
      acc += Math.min(50, t - last);
      last = t;
      while (acc >= 1000 / 120) {
        step();
        acc -= 1000 / 120;
      }

      const c = s.clientWidth / 2,
        pts = P.slice(0, N + 1);
      const com = P[N + 1];
      const tilt = Math.atan2(clip.x - com.x, com.y - clip.y);
      const target = drag ? 0 : Math.max(-0.6, Math.min(0.6, tilt));
      angle += (target - angle) * 0.2;
      // ujung tali diteruskan sedikit ke dalam klip supaya tidak ada celah
      const tip = {
        x: clip.x - Math.sin(angle) * 10,
        y: clip.y + Math.cos(angle) * 10,
      };
      const d = curve(pts, c) + ` L${c + tip.x} ${tip.y}`;
      [rope, stitch, inner].forEach((p) => p.setAttribute("d", d));
      textLine.setAttribute("d", curve([...pts].reverse(), c));
      // pengait hanya miring; yang berputar hanya badan kartu
      if (!body.current || !backSide.current || !el) {
        return;
      }

      el.style.transform = `translate(${clip.x}px, ${clip.y - REST}px) rotate(${angle}rad)`;

      body.current.style.transform = `perspective(900px) rotateY(${flip}deg)`;

      backSide.current.style.display =
        Math.cos((flip * Math.PI) / 180) < 0 ? "grid" : "none";

      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="stage" ref={stage}>
      <svg>
        <path stroke="#0b55b8" strokeWidth="36" />
        <path stroke="#9cc0ff" strokeWidth="27" strokeDasharray="5 4" />
        <path stroke="#0b55b8" strokeWidth="24" />
        <path id="back" />
        <text
          fill="#e8dfd0"
          fontSize="11"
          fontWeight="700"
          letterSpacing="1.5"
          dy="4"
        >
          <textPath href="#back" startOffset="14">
            {TEXT}
          </textPath>
        </text>
      </svg>
      <div
        className="card"
        ref={card}
        style={{ background: "none", padding: 0 }}
      >
        <i className="clip top" />
        <i className="ring" />
        <i className="clip bottom" />
        <div
          ref={body}
          style={{
            position: "relative",
            background: "#14262b",
            borderRadius: 20,
            padding: "28px 18px 0",
          }}
        >
          <img
            className="photo"
            src="/Profile.png"
            alt="Foto profil"
            draggable={false}
          />
          <h3>Rifaldi Bayu Ambara</h3>
          <p>Web Developer &amp; IT Enthusias</p>
          <div className="bar">Jakarta, Indonesia</div>
          {/* sisi belakang kartu */}
          <div
            ref={backSide}
            style={{
              display: "none",
              position: "absolute",
              inset: 0,
              placeItems: "center",
              borderRadius: 20,
              background: "#14262b",
              color: "#c6f135",
              fontSize: 56,
              fontWeight: 900,
              transform: "scaleX(-1)",
            }}
          ></div>
        </div>
      </div>
    </div>
  );
}
