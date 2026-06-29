"use client";

type Screen = "home" | "showcase" | "office";

interface NavProps {
  screen: Screen;
  authed: boolean;
  onGo: (s: Screen) => void;
  onSignOut: () => void;
}

export default function Nav({ screen, authed, onGo, onSignOut }: NavProps) {
  return (
    <nav style={{
      position: "sticky", top: 0, zIndex: 50, display: "flex", alignItems: "center",
      gap: 18, height: 64, padding: "0 26px",
      backdropFilter: "blur(14px)",
      background: "rgba(8,8,12,.55)",
      boxShadow: "inset 0 -1px 0 rgba(255,255,255,.08)",
    }}>
      {/* Logo */}
      <button onClick={() => onGo("home")}
        style={{ display: "flex", alignItems: "center", gap: 11, background: "none", border: "none", cursor: "pointer", padding: 0 }}>
        <span style={{
          display: "grid", placeItems: "center", width: 34, height: 34, borderRadius: 9,
          background: "linear-gradient(135deg,#0090ff,#6e56cf)", color: "#fff",
          fontWeight: 500, fontSize: 14, letterSpacing: "-.02em",
          boxShadow: "0 6px 18px -6px rgba(0,144,255,.7)",
        }}>BP</span>
        <span style={{ color: "#edeef0", fontWeight: 500, fontSize: 15, letterSpacing: "-.01em" }}>Brett Peterson</span>
      </button>

      {/* Nav links */}
      <div style={{ display: "flex", alignItems: "center", gap: 4, marginLeft: 14 }}>
        {(["home", "showcase", "office"] as Screen[]).map((s) => {
          const labels: Record<Screen, string> = { home: "Home", showcase: "AI Showcase", office: "AI Office" };
          return (
            <button key={s} onClick={() => onGo(s)}
              style={{
                position: "relative", background: "none", border: "none", cursor: "pointer",
                color: "#c4c8cc", fontFamily: "inherit", fontSize: 14,
                padding: "8px 12px", borderRadius: 8,
                display: "inline-flex", alignItems: "center", gap: 7,
              }}>
              {labels[s]}
              {s === "office" && (
                <span style={{ position: "relative", width: 13, height: 13, display: "inline-grid", placeItems: "center" }}>
                  {!authed
                    ? <svg style={{ position: "absolute" }} width="12" height="12" viewBox="0 0 15 15" fill="none"><path d="M5 6.5V5a2.5 2.5 0 0 1 5 0v1.5M4 6.5h7v5H4z" stroke="#8b9197" strokeWidth="1.1"/></svg>
                    : <span className="animate-bp-pulse" style={{ position: "absolute", width: 7, height: 7, borderRadius: "50%", background: "#30a46c" }} />
                  }
                </span>
              )}
              <span style={{
                position: "absolute", left: 12, right: s === "office" ? 24 : 12, bottom: 3,
                height: 2, borderRadius: 2, background: "#0090ff",
                opacity: screen === s ? 1 : 0, transition: "opacity .2s",
              }} />
            </button>
          );
        })}
      </div>

      {/* Right actions */}
      <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 10 }}>
        {!authed && (
          <>
            <a href="https://github.com/outworked/outworked" target="_blank" rel="noopener noreferrer"
              style={{
                display: "grid", placeItems: "center", width: 38, height: 38, borderRadius: 9,
                color: "#c4c8cc", textDecoration: "none",
                boxShadow: "inset 0 0 0 1px rgba(255,255,255,.1)",
              }}>
              <svg width="17" height="17" viewBox="0 0 16 16" fill="currentColor">
                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/>
              </svg>
            </a>
            <button onClick={() => onGo("office")}
              style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                height: 38, padding: "0 16px", borderRadius: 9, border: "none", cursor: "pointer",
                fontFamily: "inherit", fontWeight: 500, fontSize: 14, color: "#fff",
                background: "#0090ff",
                boxShadow: "inset 0 1px 0 rgba(255,255,255,.2),0 8px 22px -10px rgba(0,144,255,.8)",
              }}>Enter office</button>
          </>
        )}
        {authed && (
          <>
            <span style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              height: 30, padding: "0 12px", borderRadius: 9999,
              fontSize: 12.5, color: "#7fd1a8",
              background: "rgba(48,164,108,.12)",
              boxShadow: "inset 0 0 0 1px rgba(48,164,108,.3)",
            }}>
              <span className="animate-bp-pulse" style={{ width: 7, height: 7, borderRadius: "50%", background: "#30a46c" }} />
              Signed in · demo
            </span>
            <button onClick={onSignOut}
              style={{
                display: "inline-flex", alignItems: "center", height: 38, padding: "0 15px",
                borderRadius: 9, cursor: "pointer", fontFamily: "inherit", fontSize: 14,
                color: "#c4c8cc", background: "rgba(255,255,255,.04)", border: "none",
                boxShadow: "inset 0 0 0 1px rgba(255,255,255,.12)",
              }}>Sign out</button>
          </>
        )}
      </div>
    </nav>
  );
}
