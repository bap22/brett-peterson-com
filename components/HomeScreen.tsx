"use client";

type Screen = "home" | "showcase" | "office";

interface HomeScreenProps {
  onGo: (s: Screen) => void;
}

export default function HomeScreen({ onGo }: HomeScreenProps) {
  return (
    <main className="animate-bp-fade" style={{
      position: "relative", zIndex: 1,
      maxWidth: 1180, margin: "0 auto", padding: "96px 26px 80px",
    }}>
      {/* Hero */}
      <section style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", maxWidth: 820 }}>
        <span style={{
          display: "inline-flex", alignItems: "center", gap: 9,
          padding: "6px 13px", borderRadius: 9999, fontSize: 13, color: "#b9c0c6",
          background: "rgba(255,255,255,.04)", boxShadow: "inset 0 0 0 1px rgba(255,255,255,.1)",
        }}>
          <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#0090ff", boxShadow: "0 0 10px 1px rgba(0,144,255,.8)" }} />
          Builder · Creative technologist
        </span>

        <h1 style={{
          margin: "26px 0 0", fontWeight: 500,
          fontSize: "clamp(44px,7vw,82px)", lineHeight: 1.02,
          letterSpacing: "-.04em", color: "#fbfcfd",
        }}>
          Building software<br />with a team of AI.
        </h1>

        <p style={{ margin: "24px 0 0", fontSize: 19, lineHeight: 1.55, color: "#a8aeb4", maxWidth: 600 }}>
          I&apos;m Brett Peterson. I design and ship products, tools, and games &mdash; increasingly with AI doing the heavy lifting.
          Right now I&apos;m building <span style={{ color: "#dfe3e6" }}>Outworked</span>, a desktop app that turns Claude into a
          team of employees working an office on your Mac.
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 34 }}>
          <button onClick={() => onGo("showcase")}
            style={{
              display: "inline-flex", alignItems: "center", gap: 9,
              height: 46, padding: "0 22px", borderRadius: 10, border: "none",
              cursor: "pointer", fontFamily: "inherit", fontWeight: 500, fontSize: 15, color: "#fff",
              background: "#0090ff",
              boxShadow: "inset 0 1px 0 rgba(255,255,255,.22),0 12px 30px -12px rgba(0,144,255,.9)",
              transition: "filter .15s, transform .15s",
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.filter = "brightness(1.08)"; (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-1px)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.filter = ""; (e.currentTarget as HTMLButtonElement).style.transform = ""; }}>
            Explore the AI showcase
            <svg width="16" height="16" viewBox="0 0 15 15" fill="none">
              <path d="M4 7.5h7M8 4.5l3 3-3 3" stroke="#fff" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <button onClick={() => onGo("office")}
            style={{
              display: "inline-flex", alignItems: "center", gap: 9,
              height: 46, padding: "0 20px", borderRadius: 10, cursor: "pointer",
              fontFamily: "inherit", fontWeight: 500, fontSize: 15, color: "#edeef0",
              background: "rgba(255,255,255,.04)", border: "none",
              boxShadow: "inset 0 0 0 1px rgba(255,255,255,.14)",
              transition: "background .15s",
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,.08)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,.04)"; }}>
            <svg width="14" height="14" viewBox="0 0 15 15" fill="none">
              <path d="M5 6.5V5a2.5 2.5 0 0 1 5 0v1.5M4 6.5h7v5H4z" stroke="#c4c8cc" strokeWidth="1.1"/>
            </svg>
            Enter the AI office
          </button>
        </div>
      </section>

      {/* Pillars */}
      <section style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 18, marginTop: 72 }}>
        {[
          {
            onClick: () => onGo("showcase"),
            icon: <svg width="20" height="20" viewBox="0 0 15 15" fill="none"><rect x="2" y="2" width="4.5" height="4.5" rx="1" fill="#6cb8ff"/><rect x="8.5" y="2" width="4.5" height="4.5" rx="1" fill="#6cb8ff" opacity=".6"/><rect x="2" y="8.5" width="4.5" height="4.5" rx="1" fill="#6cb8ff" opacity=".6"/><rect x="8.5" y="8.5" width="4.5" height="4.5" rx="1" fill="#6cb8ff"/></svg>,
            iconBg: "rgba(0,144,255,.14)", iconBorder: "rgba(0,144,255,.3)",
            hoverBorder: "rgba(0,144,255,.4)",
            title: "AI Showcase", desc: "Games and tools built with AI — playable, openable, and a little weird.",
          },
          {
            onClick: () => onGo("office"),
            icon: <svg width="18" height="18" viewBox="0 0 15 15" fill="none"><path d="M5 6.5V5a2.5 2.5 0 0 1 5 0v1.5M3.5 6.5h8v6h-8z" stroke="#a48fff" strokeWidth="1.2"/></svg>,
            iconBg: "rgba(110,86,207,.16)", iconBorder: "rgba(110,86,207,.32)",
            hoverBorder: "rgba(110,86,207,.45)",
            title: "AI Office", badge: "· private",
            desc: "A live look inside my office of AI employees. Sign in to watch them work.",
          },
          {
            href: "https://github.com/outworked/outworked",
            icon: <svg width="19" height="19" viewBox="0 0 15 15" fill="none"><path d="M7.5 2.5v7M7.5 9.5l-2.5-2.5M7.5 9.5l2.5-2.5M3 12h9" stroke="#5fd3c2" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
            iconBg: "rgba(18,165,148,.15)", iconBorder: "rgba(18,165,148,.32)",
            hoverBorder: "rgba(18,165,148,.4)",
            title: "Get Outworked", desc: "Free & open source for macOS. Hire your own agents and watch them ship.",
          },
        ].map((card, i) => {
          const inner = (
            <>
              <span style={{
                display: "grid", placeItems: "center", width: 42, height: 42,
                borderRadius: 11, background: card.iconBg,
                boxShadow: `inset 0 0 0 1px ${card.iconBorder}`,
              }}>{card.icon}</span>
              <h3 style={{ margin: "18px 0 6px", fontWeight: 500, fontSize: 18, letterSpacing: "-.02em", color: "#fbfcfd" }}>
                {card.title}
                {card.badge && <span style={{ fontSize: 12, color: "#8b9197", fontWeight: 400 }}> {card.badge}</span>}
              </h3>
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.5, color: "#9aa0a6" }}>{card.desc}</p>
            </>
          );
          const style: React.CSSProperties = {
            textAlign: "left", textDecoration: "none",
            background: "rgba(255,255,255,.025)", borderRadius: 16, padding: 24,
            boxShadow: "inset 0 0 0 1px rgba(255,255,255,.08)",
            backdropFilter: "blur(10px)",
            transition: "transform .2s, box-shadow .2s",
            display: "block",
          };
          const onEnter = (e: React.MouseEvent<HTMLElement>) => {
            (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
            (e.currentTarget as HTMLElement).style.boxShadow = `inset 0 0 0 1px ${card.hoverBorder},0 24px 48px -28px rgba(0,0,0,.9)`;
          };
          const onLeave = (e: React.MouseEvent<HTMLElement>) => {
            (e.currentTarget as HTMLElement).style.transform = "";
            (e.currentTarget as HTMLElement).style.boxShadow = "inset 0 0 0 1px rgba(255,255,255,.08)";
          };

          if (card.href) {
            return <a key={i} href={card.href} target="_blank" rel="noopener noreferrer" style={style} onMouseEnter={onEnter} onMouseLeave={onLeave}>{inner}</a>;
          }
          return (
            <button key={i} onClick={card.onClick} style={{ ...style, border: "none", cursor: "pointer", fontFamily: "inherit" }} onMouseEnter={onEnter} onMouseLeave={onLeave}>
              {inner}
            </button>
          );
        })}
      </section>

      {/* Outworked band */}
      <section style={{
        marginTop: 24, position: "relative", overflow: "hidden", borderRadius: 18, padding: 34,
        background: "linear-gradient(120deg,rgba(0,144,255,.12),rgba(110,86,207,.1) 60%,rgba(233,61,130,.08))",
        boxShadow: "inset 0 0 0 1px rgba(255,255,255,.1)", backdropFilter: "blur(10px)",
      }}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 30, justifyContent: "space-between" }}>
          <div style={{ maxWidth: 540 }}>
            <span style={{
              display: "inline-block", padding: "5px 11px", borderRadius: 9999,
              fontSize: 12, color: "#9fb6ff",
              background: "rgba(62,99,221,.18)", boxShadow: "inset 0 0 0 1px rgba(62,99,221,.35)",
            }}>Currently building</span>
            <h2 style={{ margin: "16px 0 8px", fontWeight: 500, fontSize: 30, letterSpacing: "-.03em", color: "#fbfcfd" }}>
              Outworked — an office of AI employees
            </h2>
            <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: "#aab0b6" }}>
              Hire agents, give them roles, and describe a goal in plain English. The orchestrator splits it into tasks
              and your team writes code, browses the web, sends messages, and runs scheduled jobs — all visible in a
              pixel office on your Mac.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 18 }}>
              {["Electron + React", "Claude Code SDK", "Phaser pixel office", "MCP · iMessage · Slack"].map(t => (
                <span key={t} style={{
                  padding: "5px 11px", borderRadius: 9999, fontSize: 12.5, color: "#c4c8cc",
                  background: "rgba(255,255,255,.05)", boxShadow: "inset 0 0 0 1px rgba(255,255,255,.12)",
                }}>{t}</span>
              ))}
            </div>
          </div>
          <div style={{ display: "flex", gap: 30 }}>
            {[["8", "tools per agent"], ["∞", "agents in parallel"], ["1", "prompt to ship"]].map(([n, l]) => (
              <div key={l}>
                <div style={{ fontWeight: 500, fontSize: 34, letterSpacing: "-.03em", color: "#fff", fontVariantNumeric: "tabular-nums" }}>{n}</div>
                <div style={{ fontSize: 13, color: "#9aa0a6", marginTop: 2 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        marginTop: 64, display: "flex", flexWrap: "wrap", gap: 14,
        justifyContent: "space-between", alignItems: "center",
        paddingTop: 26, boxShadow: "inset 0 1px 0 rgba(255,255,255,.08)",
      }}>
        <span style={{ fontSize: 13, color: "#6a7077" }}>© 2026 Brett Peterson · Built with AI</span>
        <div style={{ display: "flex", gap: 20 }}>
          {[
            { label: "GitHub", href: "https://github.com/outworked/outworked" },
            { label: "LinkedIn", href: "https://www.linkedin.com/in/brettpeterson/" },
            { label: "Email", href: "mailto:hello@brett-peterson.com" },
          ].map(l => (
            <a key={l.label} href={l.href} target={l.label !== "Email" ? "_blank" : undefined}
              rel="noopener noreferrer" style={{ fontSize: 13, color: "#9aa0a6", textDecoration: "none" }}>
              {l.label}
            </a>
          ))}
        </div>
      </footer>
    </main>
  );
}
