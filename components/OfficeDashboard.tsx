"use client";
import { useEffect, useRef, useState } from "react";

interface LogLine { agent: string; text: string; color: string; time: string; }

const LOG_POOL: Omit<LogLine, "time">[] = [
  { agent: "Nova",  text: "committed 3 files to feature/landing",          color: "#30a46c" },
  { agent: "Atlas", text: "split goal into 4 subtasks, routing to team",   color: "#0090ff" },
  { agent: "Sable", text: "browse:navigate → competitor pricing page",      color: "#ffc53d" },
  { agent: "Iris",  text: "flagged spacing on the hero, asked Nova to fix", color: "#6e56cf" },
  { agent: "Nova",  text: "tunnel_start → https://demo.trycloudflare.com", color: "#30a46c" },
  { agent: "Atlas", text: "send_message → texted the link to Brett",       color: "#0090ff" },
  { agent: "Sable", text: "screenshot captured, handing off to Quill",     color: "#ffc53d" },
  { agent: "Quill", text: "drafted the comparison doc (1,240 words)",      color: "#9aa0a6" },
  { agent: "Nova",  text: "ran tests — 48 passing, opening a PR",          color: "#30a46c" },
  { agent: "Iris",  text: "approved the design, looks shippable",          color: "#6e56cf" },
  { agent: "Atlas", text: "scheduled trigger fired: 0 9 * * *",           color: "#0090ff" },
  { agent: "Sable", text: "extracted 12 data points from 3 sources",      color: "#ffc53d" },
];

function now() {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, "0");
  return `${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;
}

export default function OfficeDashboard() {
  const [logs, setLogs] = useState<LogLine[]>(() =>
    [3, 1, 6, 0].map(i => ({ ...LOG_POOL[i], time: "--:--:--" }))
  );

  useEffect(() => {
    setLogs([3, 1, 6, 0].map(i => ({ ...LOG_POOL[i], time: now() })));
    const id = setInterval(() => {
      const item = LOG_POOL[Math.floor(Math.random() * LOG_POOL.length)];
      setLogs(prev => [{ ...item, time: now() }, ...prev].slice(0, 7));
    }, 2700);
    return () => clearInterval(id);
  }, []);

  return (
    <main className="animate-bp-fade" style={{
      position: "relative", zIndex: 1,
      maxWidth: 1320, margin: "0 auto", padding: "30px 26px 70px",
    }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 14, marginBottom: 22 }}>
        <div>
          <h1 style={{ margin: "0 0 4px", fontWeight: 500, fontSize: 26, letterSpacing: "-.025em", color: "#fbfcfd" }}>Brett&apos;s Office</h1>
          <p style={{ margin: 0, fontSize: 14, color: "#9aa0a6" }}>5 agents on shift · orchestrated by Atlas</p>
        </div>
        <span style={{
          display: "inline-flex", alignItems: "center", gap: 8, height: 34, padding: "0 14px",
          borderRadius: 9999, fontSize: 13, color: "#7fd1a8",
          background: "rgba(48,164,108,.1)", boxShadow: "inset 0 0 0 1px rgba(48,164,108,.28)",
        }}>
          <span className="animate-bp-pulse" style={{ width: 7, height: 7, borderRadius: "50%", background: "#30a46c" }} />
          All systems nominal
        </span>
      </div>

      {/* Stat row */}
      <section style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 18 }}>
        {[["Active agents", "4", "/ 5"], ["Tasks today", "27", ""], ["Tokens used", "1.24M", ""], ["Spend today", "$8.40", ""]].map(([label, val, sub]) => (
          <div key={label} style={{
            background: "rgba(255,255,255,.025)", borderRadius: 14, padding: 18,
            boxShadow: "inset 0 0 0 1px rgba(255,255,255,.08)", backdropFilter: "blur(10px)",
          }}>
            <div style={{ fontSize: 13, color: "#9aa0a6" }}>{label}</div>
            <div style={{ fontWeight: 500, fontSize: 30, letterSpacing: "-.02em", color: "#fff", marginTop: 4, fontVariantNumeric: "tabular-nums" }}>
              {val}{sub && <span style={{ fontSize: 15, color: "#6a7077" }}> {sub}</span>}
            </div>
          </div>
        ))}
      </section>

      <div style={{ display: "grid", gridTemplateColumns: "1.55fr 1fr", gap: 18, alignItems: "start" }}>
        {/* Left col */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {/* Office viz */}
          <div style={{
            background: "rgba(255,255,255,.025)", borderRadius: 16, padding: 16,
            boxShadow: "inset 0 0 0 1px rgba(255,255,255,.08)", backdropFilter: "blur(10px)",
          }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12, padding: "0 4px" }}>
              <span style={{ fontSize: 14, fontWeight: 500, color: "#edeef0" }}>Live office</span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 7, fontSize: 12, color: "#e06b8b" }}>
                <span className="animate-bp-rec" style={{ width: 8, height: 8, borderRadius: "50%", background: "#e93d82" }} />
                REC
              </span>
            </div>
            {/* Office floor */}
            <div style={{
              position: "relative", height: 330, borderRadius: 12, overflow: "hidden",
              background: "linear-gradient(160deg,#0d1018,#0a0c12)",
              boxShadow: "inset 0 0 0 1px rgba(255,255,255,.05)",
            }}>
              <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.04) 1px,transparent 1px)", backgroundSize: "38px 38px" }} />
              <div style={{ position: "absolute", inset: 0, background: "radial-gradient(120% 80% at 30% 20%,rgba(0,144,255,.12),transparent 60%),radial-gradient(120% 80% at 80% 90%,rgba(110,86,207,.12),transparent 60%)" }} />
              {/* Rug */}
              <div style={{ position: "absolute", left: "42%", top: "38%", width: 120, height: 90, borderRadius: 14, background: "rgba(0,144,255,.06)", boxShadow: "inset 0 0 0 1px rgba(0,144,255,.15)" }} />
              {/* Nova */}
              <div style={{ position: "absolute", left: 46, top: 40 }}>
                <div style={{ width: 78, height: 30, borderRadius: 7, background: "#161a24", boxShadow: "inset 0 0 0 1px rgba(255,255,255,.08)" }} />
                <div className="animate-bp-glow" style={{ position: "absolute", left: 14, top: -12, width: 30, height: 18, borderRadius: 4, background: "#0b1f33", boxShadow: "inset 0 0 0 1px rgba(0,144,255,.45)" }} />
                <div className="animate-bp-float" style={{ position: "absolute", left: 50, top: 6 }}>
                  <div style={{ position: "relative", width: 20, height: 20, borderRadius: 6, background: "linear-gradient(160deg,#30a46c,#1e7a4d)", boxShadow: "0 0 0 2px rgba(48,164,108,.25)" }} />
                  <div style={{ position: "absolute", left: 2, top: -16, display: "flex", gap: 3 }}>
                    <span className="animate-bp-think1" style={{ width: 4, height: 4, borderRadius: "50%", background: "#30a46c" }} />
                    <span className="animate-bp-think2" style={{ width: 4, height: 4, borderRadius: "50%", background: "#30a46c" }} />
                    <span className="animate-bp-think3" style={{ width: 4, height: 4, borderRadius: "50%", background: "#30a46c" }} />
                  </div>
                </div>
                <span style={{ position: "absolute", left: 0, top: 42, fontSize: 10, color: "#7a8088" }}>Nova</span>
              </div>
              {/* Iris */}
              <div style={{ position: "absolute", left: 200, top: 40 }}>
                <div style={{ width: 78, height: 30, borderRadius: 7, background: "#161a24", boxShadow: "inset 0 0 0 1px rgba(255,255,255,.08)" }} />
                <div style={{ position: "absolute", left: 14, top: -12, width: 30, height: 18, borderRadius: 4, background: "#1a1430", boxShadow: "inset 0 0 0 1px rgba(110,86,207,.45)" }} />
                <div className="animate-bp-float2" style={{ position: "absolute", left: 50, top: 6 }}>
                  <div style={{ width: 20, height: 20, borderRadius: 6, background: "linear-gradient(160deg,#8a6fe8,#5a44b8)", boxShadow: "0 0 0 2px rgba(110,86,207,.25)" }} />
                </div>
                <span style={{ position: "absolute", left: 0, top: 42, fontSize: 10, color: "#7a8088" }}>Iris</span>
              </div>
              {/* Sable */}
              <div style={{ position: "absolute", left: 355, top: 40 }}>
                <div style={{ width: 78, height: 30, borderRadius: 7, background: "#161a24", boxShadow: "inset 0 0 0 1px rgba(255,255,255,.08)" }} />
                <div style={{ position: "absolute", left: 14, top: -12, width: 30, height: 18, borderRadius: 4, background: "#241a06", boxShadow: "inset 0 0 0 1px rgba(255,197,61,.4)" }} />
                <div className="animate-bp-float3" style={{ position: "absolute", left: 50, top: 6 }}>
                  <div style={{ width: 20, height: 20, borderRadius: 6, background: "linear-gradient(160deg,#ffce5c,#d99b1f)", boxShadow: "0 0 0 2px rgba(255,197,61,.25)" }} />
                </div>
                <span style={{ position: "absolute", left: 0, top: 42, fontSize: 10, color: "#7a8088" }}>Sable</span>
              </div>
              {/* Quill */}
              <div style={{ position: "absolute", left: 200, top: 200 }}>
                <div style={{ width: 78, height: 30, borderRadius: 7, background: "#161a24", boxShadow: "inset 0 0 0 1px rgba(255,255,255,.08)" }} />
                <div style={{ position: "absolute", left: 14, top: -12, width: 30, height: 18, borderRadius: 4, background: "#15171d", boxShadow: "inset 0 0 0 1px rgba(255,255,255,.1)" }} />
                <div style={{ position: "absolute", left: 50, top: 6 }}>
                  <div style={{ width: 20, height: 20, borderRadius: 6, background: "linear-gradient(160deg,#3a4049,#272b32)", boxShadow: "0 0 0 2px rgba(255,255,255,.06)" }} />
                </div>
                <span style={{ position: "absolute", left: 0, top: 42, fontSize: 10, color: "#7a8088" }}>Quill</span>
              </div>
              {/* Atlas wandering */}
              <div className="animate-bp-walk" style={{ position: "absolute", left: 330, top: 200 }}>
                <div style={{ width: 22, height: 22, borderRadius: 7, background: "linear-gradient(160deg,#3aa0ff,#0070d8)", boxShadow: "0 0 0 3px rgba(0,144,255,.22)" }} />
                <span style={{ position: "absolute", left: -3, top: 25, fontSize: 10, color: "#7a8088" }}>Atlas</span>
              </div>
              {/* Plant */}
              <div style={{ position: "absolute", left: 430, top: 250 }}>
                <div style={{ width: 12, height: 14, margin: "0 auto", borderRadius: "50% 50% 4px 4px", background: "#2f7d57" }} />
                <div style={{ width: 16, height: 8, borderRadius: 3, background: "#3a2a1c" }} />
              </div>
            </div>
          </div>

          {/* Activity feed */}
          <div style={{
            background: "rgba(255,255,255,.025)", borderRadius: 16, padding: "18px 20px",
            boxShadow: "inset 0 0 0 1px rgba(255,255,255,.08)", backdropFilter: "blur(10px)",
          }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
              <span style={{ fontSize: 14, fontWeight: 500, color: "#edeef0" }}>Activity</span>
              <span style={{ fontSize: 12, color: "#6a7077" }}>live</span>
            </div>
            {logs.map((line, i) => (
              <div key={i} style={{
                display: "flex", gap: 11, alignItems: "flex-start", padding: "8px 0",
                boxShadow: i < logs.length - 1 ? "inset 0 -1px 0 rgba(255,255,255,.04)" : undefined,
              }}>
                <span style={{ width: 7, height: 7, borderRadius: "50%", marginTop: 6, flexShrink: 0, background: line.color }} />
                <div style={{ minWidth: 0, flex: 1 }}>
                  <span style={{ fontWeight: 500, fontSize: 13, color: "#edeef0" }}>{line.agent}</span>
                  <span style={{ fontSize: 13, color: "#9aa0a6" }}> {line.text}</span>
                </div>
                <span style={{ marginLeft: "auto", fontFamily: "'Soehne Mono',monospace", fontSize: 11, color: "#6a7077", fontVariantNumeric: "tabular-nums", flexShrink: 0 }}>{line.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right col */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {/* Team */}
          <div style={{
            background: "rgba(255,255,255,.025)", borderRadius: 16, padding: "18px 18px 8px",
            boxShadow: "inset 0 0 0 1px rgba(255,255,255,.08)", backdropFilter: "blur(10px)",
          }}>
            <div style={{ fontSize: 14, fontWeight: 500, color: "#edeef0", marginBottom: 6, padding: "0 2px" }}>Team</div>
            {[
              { initial: "N", name: "Nova", role: "Frontend", model: "Sonnet", statusLabel: "Working", statusColor: "#7fd1a8", dotColor: "#30a46c", bg: "linear-gradient(160deg,#30a46c,#1e7a4d)", textColor: "#fff" },
              { initial: "A", name: "Atlas", role: "Orchestrator", model: "Opus", statusLabel: "Routing", statusColor: "#7cc0ff", dotColor: "#0090ff", bg: "linear-gradient(160deg,#3aa0ff,#0070d8)", textColor: "#fff" },
              { initial: "I", name: "Iris", role: "Designer", model: "Sonnet", statusLabel: "Reviewing", statusColor: "#b9a6f0", dotColor: "#6e56cf", bg: "linear-gradient(160deg,#8a6fe8,#5a44b8)", textColor: "#fff" },
              { initial: "S", name: "Sable", role: "Researcher", model: "Haiku", statusLabel: "Browsing", statusColor: "#e6c177", dotColor: "#ffc53d", bg: "linear-gradient(160deg,#ffce5c,#d99b1f)", textColor: "#3a2a06" },
              { initial: "Q", name: "Quill", role: "Writer", model: "Sonnet", statusLabel: "Idle", statusColor: "#8b9197", dotColor: "#565c64", bg: "linear-gradient(160deg,#3a4049,#272b32)", textColor: "#c4c8cc" },
            ].map((a, i, arr) => (
              <div key={a.name} style={{
                display: "flex", alignItems: "center", gap: 12, padding: "11px 2px",
                boxShadow: i < arr.length - 1 ? "inset 0 -1px 0 rgba(255,255,255,.05)" : undefined,
              }}>
                <span style={{ display: "grid", placeItems: "center", width: 34, height: 34, borderRadius: 9, background: a.bg, color: a.textColor, fontSize: 13, fontWeight: 500 }}>{a.initial}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14, color: "#edeef0", fontWeight: 500 }}>
                    {a.name} <span style={{ fontSize: 11, color: "#6a7077", fontWeight: 400 }}>· {a.role}</span>
                  </div>
                  <div style={{ fontSize: 12, color: "#8b9197" }}>{a.model}</div>
                </div>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12, color: a.statusColor }}>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: a.dotColor }} />
                  {a.statusLabel}
                </span>
              </div>
            ))}
          </div>

          {/* Triggers */}
          <div style={{
            background: "rgba(255,255,255,.025)", borderRadius: 16, padding: 18,
            boxShadow: "inset 0 0 0 1px rgba(255,255,255,.08)", backdropFilter: "blur(10px)",
          }}>
            <div style={{ fontSize: 14, fontWeight: 500, color: "#edeef0", marginBottom: 12 }}>Scheduled triggers</div>
            {[
              { code: "0 9 * * *", label: "Morning PR digest → iMessage", active: true },
              { code: "deploy",     label: 'Slack "deploy" → ship pipeline', active: true },
              { code: "webhook",    label: "New issue → triage & label", active: false },
            ].map((t, i, arr) => (
              <div key={t.code} style={{
                display: "flex", alignItems: "center", gap: 11, padding: "9px 0",
                boxShadow: i < arr.length - 1 ? "inset 0 -1px 0 rgba(255,255,255,.05)" : undefined,
              }}>
                <span style={{
                  fontFamily: "'Soehne Mono',monospace", fontSize: 11,
                  color: t.active ? "#7cc0ff" : "#8b9197",
                  background: t.active ? "rgba(0,144,255,.1)" : "rgba(255,255,255,.06)",
                  padding: "3px 7px", borderRadius: 6,
                }}>{t.code}</span>
                <span style={{ flex: 1, fontSize: 13, color: "#c4c8cc" }}>{t.label}</span>
                <span style={{ width: 7, height: 7, borderRadius: "50%", background: t.active ? "#30a46c" : "#565c64" }} />
              </div>
            ))}
          </div>

          {/* Spend chart */}
          <div style={{
            background: "rgba(255,255,255,.025)", borderRadius: 16, padding: 18,
            boxShadow: "inset 0 0 0 1px rgba(255,255,255,.08)", backdropFilter: "blur(10px)",
          }}>
            <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 14 }}>
              <span style={{ fontSize: 14, fontWeight: 500, color: "#edeef0" }}>Spend · 7 days</span>
              <span style={{ fontSize: 13, color: "#9aa0a6", fontVariantNumeric: "tabular-nums" }}>$52.10</span>
            </div>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 74 }}>
              {[
                { day: "M", h: 38, color: "#0090ff" },
                { day: "T", h: 62, color: "#0090ff" },
                { day: "W", h: 48, color: "#0090ff" },
                { day: "T", h: 80, color: "#6e56cf" },
                { day: "F", h: 100, color: "#6e56cf" },
                { day: "S", h: 30, color: "#3a4049" },
                { day: "S", h: 22, color: "#3a4049" },
              ].map((b, i) => (
                <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                  <div style={{ width: "100%", height: `${b.h}%`, borderRadius: "5px 5px 2px 2px", background: `linear-gradient(180deg,${b.color},${b.color}60)` }} />
                  <span style={{ fontSize: 10, color: b.day !== "F" ? "#6a7077" : "#9aa0a6" }}>{b.day}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
