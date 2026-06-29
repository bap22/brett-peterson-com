"use client";

const projects = [
  {
    id: "outworked",
    href: "https://github.com/outworked/outworked",
    initials: "OW",
    badge: "Desktop app",
    badgeColor: "#cfe5ff",
    bg: "radial-gradient(120% 90% at 22% 18%,rgba(0,144,255,.55),transparent 60%),radial-gradient(120% 90% at 82% 86%,rgba(110,86,207,.5),transparent 58%),#0a0a12",
    previewEl: (
      <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.05) 1px,transparent 1px)", backgroundSize: "22px 22px", maskImage: "linear-gradient(160deg,#000,transparent 75%)" }} />
    ),
    title: "Outworked",
    status: "Live", statusColor: "#7fd1a8",
    desc: "A team of Claude-powered employees working a pixel office on your Mac.",
  },
  {
    id: "neondrift", initials: "ND", badge: "Browser game", badgeColor: "#cfe5ff",
    bg: "radial-gradient(120% 90% at 78% 22%,rgba(0,162,199,.55),transparent 58%),radial-gradient(120% 90% at 18% 88%,rgba(62,99,221,.5),transparent 58%),#0a0a12",
    previewEl: (
      <div style={{ position: "absolute", left: "-10%", right: "-10%", bottom: -6, height: 90, background: "repeating-linear-gradient(90deg,rgba(0,200,255,.25) 0 2px,transparent 2px 30px)", transform: "perspective(120px) rotateX(58deg)", transformOrigin: "bottom" }} />
    ),
    title: "Neon Drift", status: "Canvas", statusColor: "#8b9197",
    desc: "A synthwave time-trial racer. The track generator was written entirely by Claude.",
  },
  {
    id: "dungeon", initials: "DT", badge: "Roguelike", badgeColor: "#ffe3c2",
    bg: "radial-gradient(120% 90% at 25% 20%,rgba(255,197,61,.45),transparent 56%),radial-gradient(120% 90% at 84% 84%,rgba(233,61,130,.5),transparent 58%),#0a0a12",
    previewEl: (
      <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(0,0,0,.4) 2px,transparent 2px),linear-gradient(90deg,rgba(0,0,0,.4) 2px,transparent 2px)", backgroundSize: "26px 26px", maskImage: "radial-gradient(circle at 60% 50%,#000,transparent 75%)" }} />
    ),
    title: "Dungeon of Tokens", status: "TypeScript", statusColor: "#8b9197",
    desc: "A roguelike where an LLM designs every room as you descend. No two runs alike.",
  },
  {
    id: "promptfight", initials: "PF", badge: "Party game", badgeColor: "#f3cfe0",
    bg: "radial-gradient(120% 90% at 20% 80%,rgba(233,61,130,.5),transparent 58%),radial-gradient(120% 90% at 82% 18%,rgba(110,86,207,.55),transparent 58%),#0a0a12",
    previewEl: (
      <div style={{ position: "absolute", left: "50%", top: "50%", width: 2, height: "120%", background: "rgba(255,255,255,.12)", transform: "translate(-50%,-50%) rotate(16deg)" }} />
    ),
    title: "Promptfight", status: "Web", statusColor: "#8b9197",
    desc: "1v1 prompt battles — both players coax a model toward a secret target. Funniest wins.",
  },
  {
    id: "studio", initials: "ST", badge: "Tool", badgeColor: "#c2f3e9",
    bg: "radial-gradient(120% 90% at 24% 22%,rgba(18,165,148,.5),transparent 58%),radial-gradient(120% 90% at 84% 84%,rgba(0,144,255,.45),transparent 58%),#0a0a12",
    previewEl: (
      <>
        <div style={{ position: "absolute", left: 24, top: 30, right: 24, height: 10, borderRadius: 6, background: "rgba(255,255,255,.1)" }} />
        <div style={{ position: "absolute", left: 24, top: 50, width: "60%", height: 10, borderRadius: 6, background: "rgba(255,255,255,.07)" }} />
      </>
    ),
    title: "Studio", status: "React", statusColor: "#8b9197",
    desc: "Sketch a UI, get production components back. An image-to-code playground.",
  },
  {
    id: "fieldnotes", initials: "FN", badge: "Tool", badgeColor: "#d8cffb",
    bg: "radial-gradient(120% 90% at 80% 20%,rgba(110,86,207,.55),transparent 58%),radial-gradient(120% 90% at 18% 86%,rgba(62,99,221,.5),transparent 58%),#0a0a12",
    previewEl: (
      <div style={{ position: "absolute", left: "50%", top: "54%", transform: "translate(-50%,-50%)", display: "flex", alignItems: "flex-end", gap: 5, height: 46 }}>
        {[40, 80, 55, 100, 65, 35].map((h, i) => (
          <span key={i} style={{ width: 5, height: `${h}%`, background: `rgba(255,255,255,${.18 + i * .03})`, borderRadius: 3 }} />
        ))}
      </div>
    ),
    title: "Field Notes", status: "iOS", statusColor: "#8b9197",
    desc: "A voice journal that transcribes and auto-tags every entry with Claude.",
  },
];

export default function ShowcaseScreen() {
  return (
    <main className="animate-bp-fade" style={{
      position: "relative", zIndex: 1,
      maxWidth: 1180, margin: "0 auto", padding: "64px 26px 80px",
    }}>
      <header style={{ maxWidth: 680 }}>
        <span style={{
          display: "inline-flex", alignItems: "center", gap: 9,
          padding: "6px 13px", borderRadius: 9999, fontSize: 13, color: "#b9c0c6",
          background: "rgba(255,255,255,.04)", boxShadow: "inset 0 0 0 1px rgba(255,255,255,.1)",
        }}>
          <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#6e56cf", boxShadow: "0 0 10px 1px rgba(110,86,207,.8)" }} />
          Made with AI
        </span>
        <h1 style={{ margin: "22px 0 10px", fontWeight: 500, fontSize: "clamp(36px,5vw,56px)", lineHeight: 1.05, letterSpacing: "-.035em", color: "#fbfcfd" }}>
          AI Showcase
        </h1>
        <p style={{ margin: 0, fontSize: 17, lineHeight: 1.55, color: "#a8aeb4" }}>
          Games, toys, and tools I&apos;ve built by pairing with AI. Some shipped, some are weekend experiments.
        </p>
      </header>

      <section style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 18, marginTop: 40 }}>
        {projects.map(p => {
          const card = (
            <>
              <div style={{ position: "relative", height: 172, background: p.bg, overflow: "hidden" }}>
                {p.previewEl}
                <span style={{ position: "absolute", left: 18, bottom: 14, fontWeight: 500, fontSize: 54, letterSpacing: "-.05em", color: "rgba(255,255,255,.14)" }}>{p.initials}</span>
                <span style={{
                  position: "absolute", right: 14, top: 14,
                  padding: "4px 9px", borderRadius: 9999, fontSize: 11, color: p.badgeColor,
                  background: "rgba(0,0,0,.35)", boxShadow: "inset 0 0 0 1px rgba(255,255,255,.16)",
                }}>{p.badge}</span>
              </div>
              <div style={{ padding: "18px 20px 22px" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <h3 style={{ margin: 0, fontWeight: 500, fontSize: 17, color: "#fbfcfd" }}>{p.title}</h3>
                  <span style={{ fontSize: 12, color: p.statusColor }}>{p.status}</span>
                </div>
                <p style={{ margin: "7px 0 0", fontSize: 13.5, lineHeight: 1.5, color: "#9aa0a6" }}>{p.desc}</p>
              </div>
            </>
          );

          const cardStyle: React.CSSProperties = {
            background: "rgba(255,255,255,.025)", borderRadius: 16, overflow: "hidden",
            boxShadow: "inset 0 0 0 1px rgba(255,255,255,.08)", backdropFilter: "blur(10px)",
            transition: "transform .2s, box-shadow .2s",
            display: "block", textDecoration: "none",
          };
          const onEnter = (e: React.MouseEvent<HTMLElement>) => {
            (e.currentTarget as HTMLElement).style.transform = "translateY(-5px)";
            (e.currentTarget as HTMLElement).style.boxShadow = "inset 0 0 0 1px rgba(255,255,255,.18),0 28px 50px -30px rgba(0,0,0,.95)";
          };
          const onLeave = (e: React.MouseEvent<HTMLElement>) => {
            (e.currentTarget as HTMLElement).style.transform = "";
            (e.currentTarget as HTMLElement).style.boxShadow = "inset 0 0 0 1px rgba(255,255,255,.08)";
          };

          if (p.href) {
            return <a key={p.id} href={p.href} target="_blank" rel="noopener noreferrer" style={cardStyle} onMouseEnter={onEnter} onMouseLeave={onLeave}>{card}</a>;
          }
          return <div key={p.id} style={cardStyle} onMouseEnter={onEnter} onMouseLeave={onLeave}>{card}</div>;
        })}
      </section>
    </main>
  );
}
