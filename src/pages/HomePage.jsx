import { useEffect, useState } from "react";
import { Calendar, UserPlus, ShieldCheck, Users, BookOpen, Library } from "lucide-react";
import { Card, SectionLabel } from "../components/ui.jsx";
import { supabase } from "../supabaseClient.js";

export default function HomePage({ go }) {
  const [nextEvent, setNextEvent] = useState(null);

  useEffect(() => {
    supabase
      .from("events")
      .select("*")
      .gte("event_date", new Date().toISOString().slice(0, 10))
      .order("event_date", { ascending: true })
      .limit(1)
      .then(({ data }) => setNextEvent(data?.[0] || null));
  }, []);

  const tiles = [
    { key: "executives", label: "Executives", icon: Users, desc: "Meet the current administration" },
    { key: "events", label: "Events Calendar", icon: Calendar, desc: "Sessional activities & dates" },
    { key: "courses", label: "Course Allocation", icon: BookOpen, desc: "Courses by level, per semester" },
    { key: "library", label: "Library", icon: Library, desc: "Materials & past questions" },
  ];

  let daysTo = null;
  if (nextEvent) {
    daysTo = Math.max(0, Math.ceil((new Date(nextEvent.event_date) - new Date()) / 86400000));
  }

  return (
    <div>
      <div style={{
        position: "relative", borderRadius: 20, overflow: "hidden",
        background: "linear-gradient(135deg,#0F4C2C 0%,#176B3A 55%,#1F8A47 100%)",
        padding: "40px 28px", color: "#FAFAF7", marginBottom: 28,
      }}>
        <svg width="100%" height="100%" viewBox="0 0 600 240" style={{
          position: "absolute", top: 0, left: 0, opacity: 0.10, pointerEvents: "none",
        }} preserveAspectRatio="xMidYMid slice">
          <circle cx="500" cy="40" r="70" fill="none" stroke="#FAFAF7" strokeWidth="2" />
          <circle cx="500" cy="40" r="40" fill="none" stroke="#FAFAF7" strokeWidth="2" />
          <path d="M 60 200 L 60 160 L 100 160" fill="none" stroke="#FAFAF7" strokeWidth="2" />
          <path d="M 120 200 L 120 140 L 180 140" fill="none" stroke="#FAFAF7" strokeWidth="2" />
          <circle cx="180" cy="140" r="5" fill="#FAFAF7" />
          <circle cx="100" cy="160" r="5" fill="#FAFAF7" />
          <path d="M 420 220 L 460 220 L 460 190 L 520 190" fill="none" stroke="#FAFAF7" strokeWidth="2" />
          <circle cx="520" cy="190" r="5" fill="#FAFAF7" />
        </svg>
        <div style={{ position: "relative", maxWidth: 480 }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12,
            fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase",
            background: "rgba(250,250,247,0.15)", padding: "5px 10px", borderRadius: 999,
            marginBottom: 14,
          }}>
            <ShieldCheck size={14} /> Est. 2024 &nbsp;&middot;&nbsp; NASES — Dept. of SEN
          </div>
          <h1 style={{ fontSize: 30, fontWeight: 800, margin: "0 0 8px", lineHeight: 1.15 }}>
            Crafting tomorrow&rsquo;s software, together.
          </h1>
          <p style={{ fontSize: 15, opacity: 0.92, margin: "0 0 18px", lineHeight: 1.5 }}>
            The official student portal of the Software Engineering Departmental Association.
          </p>
          <button onClick={() => go("register")} style={{
            display: "inline-flex", alignItems: "center", gap: 8, background: "#FAFAF7",
            color: "#0F4C2C", border: "none", padding: "11px 18px", borderRadius: 10,
            fontWeight: 700, fontSize: 14, cursor: "pointer",
          }}>
            <UserPlus size={16} /> Register your profile
          </button>
        </div>
      </div>

      {nextEvent && (
        <Card style={{
          marginBottom: 24, display: "flex", alignItems: "center", gap: 16,
          borderLeft: "4px solid #E8B94A",
        }}>
          <div style={{
            width: 46, height: 46, borderRadius: 12, background: "#FBF1DC",
            display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
          }}>
            <Calendar size={22} color="#C8821F" />
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 15, color: "#1A1F1C" }}>{nextEvent.title}</div>
            <div style={{ fontSize: 13, color: "#6B6F6C" }}>
              {new Date(nextEvent.event_date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
              {" · "}{daysTo} day{daysTo === 1 ? "" : "s"} to go
            </div>
          </div>
        </Card>
      )}

      <SectionLabel>Quick access</SectionLabel>
      <div style={{
        display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: 14,
      }}>
        {tiles.map(t => (
          <button key={t.key} onClick={() => go(t.key)} style={{
            textAlign: "left", background: "#FFFFFF", border: "1px solid #E6E8E3",
            borderRadius: 14, padding: 18, cursor: "pointer",
          }}>
            <t.icon size={20} color="#0F4C2C" />
            <div style={{ fontWeight: 700, fontSize: 14, marginTop: 10, color: "#1A1F1C" }}>{t.label}</div>
            <div style={{ fontSize: 12.5, color: "#6B6F6C", marginTop: 3 }}>{t.desc}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
