"use client";

import { useEffect, useState, type CSSProperties } from "react";

import { getHolidaySeason, type HolidaySeason } from "@/lib/holiday";

type ParticlePhase = "in" | "out";

type Particle = {
  season: HolidaySeason;
  xPct: number;
  yPct: number;
  sizePx: number;
  rotDeg: number;
  phase: ParticlePhase;
};

const DOT_COLORS = ["#d9bd7c", "#ead7a4", "#fff9ed"];
const DOT_COUNT = 10;

function randomBetween(min: number, max: number) {
  return min + Math.random() * (max - min);
}

function spawnParticle(season: HolidaySeason): Particle {
  return {
    season,
    xPct: randomBetween(4, 88),
    yPct: randomBetween(6, 82),
    sizePx: season === "christmas" ? randomBetween(24, 56) : randomBetween(44, 80),
    rotDeg: randomBetween(-14, 14),
    phase: "in",
  };
}

function FestiveTree({ sizePx }: { sizePx: number }) {
  return (
    <svg
      aria-hidden="true"
      height={(sizePx * 64) / 48}
      viewBox="0 0 48 64"
      width={sizePx}
    >
      <path d="M24 1.5 L26.2 7.4 L32.5 7.6 L27.4 11.4 L29.3 17.5 L24 13.9 L18.7 17.5 L20.6 11.4 L15.5 7.6 L21.8 7.4 Z" fill="#ead7a4" />
      <polygon points="24,12 33,27 15,27" fill="#d9bd7c" />
      <polygon points="24,21 37,41 11,41" fill="#d9bd7c" />
      <polygon points="24,33 42,55 6,55" fill="#d9bd7c" />
      <rect fill="#b18a51" height="8" width="6" x="21" y="55" />
    </svg>
  );
}

function FireworkBurst({ sizePx }: { sizePx: number }) {
  const dots = Array.from({ length: DOT_COUNT }, (_, index) => {
    const angle = (index / DOT_COUNT) * Math.PI * 2 + randomBetween(-0.22, 0.22);
    const distance = sizePx * randomBetween(0.5, 0.68);

    return {
      color: DOT_COLORS[index % DOT_COLORS.length],
      tx: `${Math.cos(angle) * distance}px`,
      ty: `${Math.sin(angle) * distance}px`,
    };
  });

  return (
    <div className="relative" style={{ height: sizePx, width: sizePx }}>
      {dots.map((dot, index) => (
        <span
          aria-hidden="true"
          className="holiday-firework-dot absolute block rounded-full"
          key={index}
          style={
            {
              backgroundColor: dot.color,
              height: 3,
              left: "50%",
              marginLeft: -1.5,
              marginTop: -1.5,
              top: "50%",
              width: 3,
              "--tx": dot.tx,
              "--ty": dot.ty,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

export function HeroFestivePopups() {
  const [particle, setParticle] = useState<Particle | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (getHolidaySeason(new Date()) === null) return;

    let timers: number[] = [];
    let cancelled = false;

    const later = (callback: () => void, delayMs: number) => {
      const id = window.setTimeout(() => {
        timers = timers.filter((timerId) => timerId !== id);
        if (!cancelled) callback();
      }, delayMs);
      timers.push(id);
    };

    const clearTimers = () => {
      timers.forEach((id) => window.clearTimeout(id));
      timers = [];
    };

    const runCycle = () => {
      // Re-evaluated per cycle: a tab left open across midnight switches to
      // fireworks live, and the chain stops cleanly when the season ends.
      const season = getHolidaySeason(new Date());
      if (season === null) {
        setParticle(null);
        return;
      }

      setParticle(spawnParticle(season));

      const holdMs = season === "christmas" ? randomBetween(1200, 2200) : 350;
      const gapMs =
        season === "christmas" ? randomBetween(1800, 3600) : randomBetween(1200, 2800);

      later(
        () =>
          setParticle((current) => (current ? { ...current, phase: "out" } : current)),
        450 + holdMs,
      );
      later(() => {
        setParticle(null);
        later(runCycle, gapMs);
      }, 900 + holdMs);
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState !== "visible") {
        clearTimers();
        setParticle(null);
        return;
      }

      clearTimers();
      runCycle();
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    if (document.visibilityState === "visible") runCycle();

    return () => {
      cancelled = true;
      clearTimers();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
    >
      {particle ? (
        <div
          className={
            particle.phase === "in" ? "holiday-festive-in absolute" : "holiday-festive-out absolute"
          }
          style={
            {
              left: `${particle.xPct}%`,
              top: `${particle.yPct}%`,
              "--holiday-rot": `${particle.rotDeg}deg`,
            } as CSSProperties
          }
        >
          {particle.season === "christmas" ? (
            <FestiveTree sizePx={particle.sizePx} />
          ) : (
            <FireworkBurst sizePx={particle.sizePx} />
          )}
        </div>
      ) : null}
    </div>
  );
}
