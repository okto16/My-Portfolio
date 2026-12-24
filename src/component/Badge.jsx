import { useEffect, useRef } from "react";
import { profile } from "../data/content";

const STEP = 1 / 120;
const MAX_ANGLE = 0.75;
const clamp = (value) => Math.max(-MAX_ANGLE, Math.min(MAX_ANGLE, value));

// Bandul dua ruas (tali lalu kartu). Loop berhenti sendiri saat diam, jadi tidak ada biaya idle.
const usePendulum = (strap, card) => {
  const handlers = useRef({});

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let strapAngle = reduced ? 0 : 0.16;
    let cardAngle = strapAngle;
    let strapSpeed = 0;
    let cardSpeed = 0;
    let target = null;
    let frame = 0;
    let last = 0;

    const step = () => {
      const pull = target === null ? -26 * Math.sin(strapAngle) : 160 * (target - strapAngle);
      strapSpeed += (pull - (target === null ? 1.5 : 20) * strapSpeed) * STEP;
      strapAngle += strapSpeed * STEP;
      cardSpeed += (90 * (strapAngle - cardAngle) - 5 * cardSpeed) * STEP;
      cardAngle += cardSpeed * STEP;
    };

    const tick = (now) => {
      let elapsed = Math.min((now - last) / 1000, 0.05);
      last = now;
      for (; elapsed > 0; elapsed -= STEP) step();
      strap.current.style.transform = `rotate(${strapAngle}rad)`;
      card.current.style.transform = `rotate(${cardAngle - strapAngle}rad)`;
      const energy =
        Math.abs(strapAngle) + Math.abs(cardAngle) + Math.abs(strapSpeed) + Math.abs(cardSpeed);
      frame = target === null && energy < 0.002 ? 0 : requestAnimationFrame(tick);
    };

    const start = () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const angleTo = (event) => {
      const pivot = strap.current.parentElement.getBoundingClientRect();
      const x = event.clientX - (pivot.left + pivot.width / 2);
      return clamp(Math.atan2(-x, Math.max(event.clientY - pivot.top, 80)));
    };

    let grabOffset = 0;
    handlers.current = {
      down: (event) => {
        if (reduced || event.button !== 0) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        grabOffset = strapAngle - angleTo(event);
        target = strapAngle;
        start();
      },
      move: (event) => {
        if (target !== null) target = clamp(angleTo(event) + grabOffset);
      },
      release: () => {
        target = null;
      },
    };

    if (!reduced) start();
    return () => cancelAnimationFrame(frame);
  }, [strap, card]);

  return handlers;
};

const rows = [
  ["Role", "Software Developer"],
  ["Field", "Hospital Information Systems"],
  ["Stack", "ASP.NET, C#, SQL Server"],
  ["Based in", profile.location],
];

const Badge = () => {
  const strap = useRef(null);
  const card = useRef(null);
  const pendulum = usePendulum(strap, card);

  return (
    <div className="relative flex justify-center max-lg:border-t max-lg:border-ink-line max-lg:pb-16 max-lg:[clip-path:inset(0_-100vw_-100vh)]">
      <div ref={strap} className="flex origin-top flex-col items-center will-change-transform">
        <div
          aria-hidden="true"
          className="narrow -mt-6 flex h-32 w-8 items-center justify-center overflow-hidden bg-signal text-sm font-bold text-ink lg:h-[clamp(8rem,20vh,12rem)]"
        >
          <span className="whitespace-nowrap [writing-mode:vertical-rl]">okto16 &nbsp; okto16 &nbsp; okto16</span>
        </div>
        <div
          ref={card}
          onPointerDown={(event) => pendulum.current.down(event)}
          onPointerMove={(event) => pendulum.current.move(event)}
          onPointerUp={() => pendulum.current.release()}
          onPointerCancel={() => pendulum.current.release()}
          className="flex origin-top cursor-grab touch-pan-y select-none flex-col items-center active:cursor-grabbing motion-reduce:cursor-auto"
        >
          <div aria-hidden="true" className="h-7 w-4 rounded-b-md bg-fog-muted" />
          <div className="on-paper -mt-3 w-[17.5rem] rounded-2xl bg-paper p-5 text-paper-ink xl:w-[19rem]">
            <div aria-hidden="true" className="mx-auto h-3 w-14 rounded-full bg-ink" />
            <p
              aria-hidden="true"
              className="wide mt-5 rounded-lg bg-paper-ink pb-3 pr-[0.07em] pt-4 text-center text-[7.5rem] leading-[0.8] tracking-[-0.07em] text-paper"
            >
              OK
            </p>
            <p className="mt-5 text-xl font-bold leading-tight tracking-[-0.01em]">
              {profile.fullName}
            </p>
            <dl className="narrow mt-4 text-[0.9375rem] leading-snug">
              {rows.map(([label, value]) => (
                <div key={label} className="flex gap-3 border-t border-paper-line py-2">
                  <dt className="w-16 shrink-0 text-paper-muted">{label}</dt>
                  <dd className="font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Badge;
