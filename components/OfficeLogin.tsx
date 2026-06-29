"use client";
import { useRef } from "react";

interface OfficeLoginProps {
  onLogin: () => void;
  onBack: () => void;
}

export default function OfficeLogin({ onLogin, onBack }: OfficeLoginProps) {
  const emailRef = useRef<HTMLInputElement>(null);
  const passRef = useRef<HTMLInputElement>(null);

  const focusStyle = "inset 0 0 0 1px #0090ff, 0 0 0 3px rgba(0,144,255,.25)";
  const blurStyle = "inset 0 0 0 1px rgba(255,255,255,.12)";

  return (
    <main className="animate-bp-fade" style={{
      position: "relative", zIndex: 1,
      display: "grid", placeItems: "center",
      minHeight: "calc(100vh - 64px)", padding: "40px 26px",
    }}>
      <div style={{ width: "100%", maxWidth: 420 }}>
        <div style={{
          background: "rgba(14,14,20,.6)", borderRadius: 18, padding: "34px 32px",
          boxShadow: "inset 0 0 0 1px rgba(255,255,255,.1),0 40px 80px -40px rgba(0,0,0,.9)",
          backdropFilter: "blur(16px)",
        }}>
          <span style={{
            display: "grid", placeItems: "center", width: 48, height: 48,
            borderRadius: 13, background: "linear-gradient(135deg,#0090ff,#6e56cf)",
            boxShadow: "0 10px 26px -10px rgba(0,144,255,.8)",
          }}>
            <svg width="22" height="22" viewBox="0 0 15 15" fill="none">
              <path d="M5 6.5V5a2.5 2.5 0 0 1 5 0v1.5M3.5 6.5h8v6h-8z" stroke="#fff" strokeWidth="1.2"/>
            </svg>
          </span>

          <h1 style={{ margin: "20px 0 6px", fontWeight: 500, fontSize: 24, letterSpacing: "-.02em", color: "#fbfcfd" }}>
            Enter the AI office
          </h1>
          <p style={{ margin: "0 0 24px", fontSize: 14, lineHeight: 1.5, color: "#9aa0a6" }}>
            This area is private. Sign in to watch the agents work in real time.
          </p>

          <label style={{ display: "block", fontSize: 13, color: "#b9c0c6", marginBottom: 7 }}>Email</label>
          <input ref={emailRef} type="email" placeholder="you@brett-peterson.com"
            style={{
              width: "100%", height: 42, padding: "0 13px", marginBottom: 16,
              borderRadius: 9, border: "none", outline: "none",
              color: "#edeef0", fontFamily: "inherit", fontSize: 14,
              background: "rgba(255,255,255,.04)",
              boxShadow: blurStyle, transition: "box-shadow .15s",
            }}
            onFocus={e => { e.currentTarget.style.boxShadow = focusStyle; }}
            onBlur={e => { e.currentTarget.style.boxShadow = blurStyle; }}
          />

          <label style={{ display: "block", fontSize: 13, color: "#b9c0c6", marginBottom: 7 }}>Password</label>
          <input ref={passRef} type="password" placeholder="••••••••"
            style={{
              width: "100%", height: 42, padding: "0 13px", marginBottom: 22,
              borderRadius: 9, border: "none", outline: "none",
              color: "#edeef0", fontFamily: "inherit", fontSize: 14,
              background: "rgba(255,255,255,.04)",
              boxShadow: blurStyle, transition: "box-shadow .15s",
            }}
            onFocus={e => { e.currentTarget.style.boxShadow = focusStyle; }}
            onBlur={e => { e.currentTarget.style.boxShadow = blurStyle; }}
            onKeyDown={e => { if (e.key === "Enter") onLogin(); }}
          />

          <button onClick={onLogin}
            style={{
              width: "100%", height: 44, borderRadius: 9, border: "none", cursor: "pointer",
              fontFamily: "inherit", fontWeight: 500, fontSize: 15, color: "#fff",
              background: "#0090ff",
              boxShadow: "inset 0 1px 0 rgba(255,255,255,.22),0 12px 28px -12px rgba(0,144,255,.9)",
              transition: "filter .15s",
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.filter = "brightness(1.08)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.filter = ""; }}>
            Enter office
          </button>

          <div style={{
            display: "flex", alignItems: "center", gap: 9, marginTop: 18,
            padding: "10px 12px", borderRadius: 9,
            background: "rgba(255,197,61,.08)", boxShadow: "inset 0 0 0 1px rgba(255,197,61,.2)",
          }}>
            <svg width="14" height="14" viewBox="0 0 15 15" fill="none">
              <path d="M7.5 2.5 13 12H2z" stroke="#ffc53d" strokeWidth="1.1" strokeLinejoin="round"/>
              <path d="M7.5 6.5v2M7.5 10h0" stroke="#ffc53d" strokeWidth="1.2" strokeLinecap="round"/>
            </svg>
            <span style={{ fontSize: 12.5, color: "#e6c88a" }}>Demo — any email and password will let you in.</span>
          </div>
        </div>

        <button onClick={onBack}
          style={{
            display: "block", margin: "18px auto 0", background: "none", border: "none",
            cursor: "pointer", fontFamily: "inherit", fontSize: 13, color: "#8b9197",
            transition: "color .15s",
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.color = "#c4c8cc"; }}
          onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.color = "#8b9197"; }}>
          ← Back to site
        </button>
      </div>
    </main>
  );
}
