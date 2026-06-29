"use client";
import { useState } from "react";
import MeshBackground from "@/components/MeshBackground";
import Nav from "@/components/Nav";
import HomeScreen from "@/components/HomeScreen";
import ShowcaseScreen from "@/components/ShowcaseScreen";
import OfficeLogin from "@/components/OfficeLogin";
import OfficeDashboard from "@/components/OfficeDashboard";

type Screen = "home" | "showcase" | "office";

export default function Home() {
  const [screen, setScreen] = useState<Screen>("home");
  const [authed, setAuthed] = useState(false);

  const go = (s: Screen) => {
    setScreen(s);
    window.scrollTo({ top: 0 });
  };

  return (
    <div style={{ position: "relative", minHeight: "100vh", overflowX: "hidden" }}>
      <MeshBackground />
      <Nav
        screen={screen}
        authed={authed}
        onGo={go}
        onSignOut={() => { setAuthed(false); go("home"); }}
      />

      {screen === "home" && <HomeScreen onGo={go} />}
      {screen === "showcase" && <ShowcaseScreen />}
      {screen === "office" && !authed && (
        <OfficeLogin onLogin={() => { setAuthed(true); }} onBack={() => go("home")} />
      )}
      {screen === "office" && authed && <OfficeDashboard />}
    </div>
  );
}
