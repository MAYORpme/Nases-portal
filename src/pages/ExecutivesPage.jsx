import { useEffect, useState } from "react";
import { Card, SectionLabel, Spinner } from "../components/ui.jsx";
import { supabase } from "../supabaseClient.js";

function initials(name) {
  return name.replace(/^(Hon\.|Comr\.)\s*/gi, "").split(" ").filter(Boolean).slice(0, 2).map(w => w[0]).join("").toUpperCase();
}

export default function ExecutivesPage() {
  const [execs, setExecs] = useState(null);

  useEffect(() => {
    supabase.from("executives").select("*").order("sort_order", { ascending: true })
      .then(({ data }) => setExecs(data || []));
  }, []);

  return (
    <div>
      <SectionLabel>Current Administration</SectionLabel>
      <h2 style={{ fontSize: 24, fontWeight: 800, margin: "0 0 6px", color: "#1A1F1C" }}>Executives</h2>
      <p style={{ color: "#6B6F6C", fontSize: 14, margin: "0 0 22px" }}>
        Reach out to any executive directly for matters within their portfolio.
      </p>
      {execs === null && <Spinner />}
      {execs && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(230px,1fr))", gap: 14 }}>
          {execs.map(e => (
            <Card key={e.id} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
              <div style={{
                width: 44, height: 44, borderRadius: "50%", flexShrink: 0,
                background: "linear-gradient(135deg,#2E9E4F,#0F4C2C)", color: "#FAFAF7",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontWeight: 700, fontSize: 13,
              }}>{initials(e.full_name)}</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 13.5, color: "#1A1F1C", lineHeight: 1.3 }}>{e.full_name}</div>
                <div style={{ fontSize: 12.5, color: "#2E9E4F", fontWeight: 600, marginTop: 3 }}>{e.role}</div>
                {e.contact && <div style={{ fontSize: 12, color: "#6B6F6C", marginTop: 4 }}>{e.contact}</div>}
              </div>
            </Card>
          ))}
          {execs.length === 0 && <Card style={{ color: "#6B6F6C", fontSize: 13.5 }}>No executives listed yet.</Card>}
        </div>
      )}
    </div>
  );
}
