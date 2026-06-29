"use client";
import { useEffect, useRef } from "react";

export default function MeshBackground() {
  const mb1 = useRef<HTMLDivElement>(null);
  const mb2 = useRef<HTMLDivElement>(null);
  const mb3 = useRef<HTMLDivElement>(null);
  const mb4 = useRef<HTMLDivElement>(null);
  const mb5 = useRef<HTMLDivElement>(null);
  const mspot = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const blobs = [
      { el: mb1.current, fx: 0.030, fy: 0.020, sp: 0.18, ph: 0.0, amp: 26 },
      { el: mb2.current, fx: -0.026, fy: 0.024, sp: 0.15, ph: 1.4, amp: 30 },
      { el: mb3.current, fx: 0.020, fy: -0.028, sp: 0.21, ph: 2.6, amp: 22 },
      { el: mb4.current, fx: -0.032, fy: -0.018, sp: 0.17, ph: 3.7, amp: 28 },
      { el: mb5.current, fx: 0.040, fy: 0.030, sp: 0.24, ph: 5.0, amp: 18 },
    ].filter(b => b.el);

    let tx = window.innerWidth / 2;
    let ty = window.innerHeight / 2;
    let cx = tx, cy = ty;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const onMove = (e: MouseEvent) => { tx = e.clientX; ty = e.clientY; };
    window.addEventListener("mousemove", onMove, { passive: true });

    const t0 = performance.now();
    const loop = (now: number) => {
      cx += (tx - cx) * 0.05;
      cy += (ty - cy) * 0.05;
      const t = (now - t0) / 1000;
      const ox = cx - window.innerWidth / 2;
      const oy = cy - window.innerHeight / 2;
      for (const b of blobs) {
        const dx = reduce ? 0 : Math.sin(t * b.sp + b.ph) * b.amp;
        const dy = reduce ? 0 : Math.cos(t * b.sp * 0.8 + b.ph) * b.amp;
        if (b.el) b.el.style.transform = `translate3d(${ox * b.fx + dx}px,${oy * b.fy + dy}px,0)`;
      }
      if (mspot.current) {
        mspot.current.style.transform = `translate3d(${cx - 150}px,${cy - 150}px,0)`;
      }
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      style={{ background: "radial-gradient(120% 120% at 50% 0%,#0b0b14 0%,#07070b 55%,#050507 100%)" }}>
      <div ref={mb1} className="absolute rounded-full will-change-transform"
        style={{ top: "-18%", left: "-8%", width: "60vw", height: "60vw", filter: "blur(95px)", opacity: .55, mixBlendMode: "screen", background: "radial-gradient(circle at 50% 50%,#0090ff 0%,rgba(0,144,255,0) 66%)" }} />
      <div ref={mb2} className="absolute rounded-full will-change-transform"
        style={{ top: "-4%", right: "-14%", width: "58vw", height: "58vw", filter: "blur(100px)", opacity: .5, mixBlendMode: "screen", background: "radial-gradient(circle at 50% 50%,#6e56cf 0%,rgba(110,86,207,0) 66%)" }} />
      <div ref={mb3} className="absolute rounded-full will-change-transform"
        style={{ bottom: "-22%", left: "8%", width: "54vw", height: "54vw", filter: "blur(105px)", opacity: .42, mixBlendMode: "screen", background: "radial-gradient(circle at 50% 50%,#12a594 0%,rgba(18,165,148,0) 68%)" }} />
      <div ref={mb4} className="absolute rounded-full will-change-transform"
        style={{ bottom: "-16%", right: "2%", width: "46vw", height: "46vw", filter: "blur(95px)", opacity: .4, mixBlendMode: "screen", background: "radial-gradient(circle at 50% 50%,#e93d82 0%,rgba(233,61,130,0) 66%)" }} />
      <div ref={mb5} className="absolute rounded-full will-change-transform"
        style={{ top: "30%", left: "34%", width: "40vw", height: "40vw", filter: "blur(90px)", opacity: .34, mixBlendMode: "screen", background: "radial-gradient(circle at 50% 50%,#3e63dd 0%,rgba(62,99,221,0) 66%)" }} />
      <div ref={mspot} className="absolute will-change-transform"
        style={{ top: 0, left: 0, width: 300, height: 300, borderRadius: "50%", filter: "blur(40px)", opacity: .5, mixBlendMode: "screen", background: "radial-gradient(circle at 50% 50%,rgba(150,200,255,.55) 0%,rgba(150,200,255,0) 70%)" }} />
      <div className="absolute inset-0"
        style={{ opacity: .5, backgroundImage: "radial-gradient(rgba(255,255,255,.045) 1px,transparent 1px)", backgroundSize: "3px 3px", mixBlendMode: "overlay" }} />
    </div>
  );
}
