import { useEffect, useState } from "react";
import { Card, SectionLabel, Spinner } from "../components/ui.jsx";
import { supabase } from "../supabaseClient.js";

export default function EventsPage() {
  const [events, setEvents] = useState(null);

  useEffect(() => {
    supabase.from("events").select("*").order("event_date", { ascending: true })
      .then(({ data }) => setEvents(data || []));
  }, []);

  return (
    <div>
      <SectionLabel>Session Calendar</SectionLabel>
      <h2 style={{ fontSize: 24, fontWeight: 800, margin: "0 0 6px", color: "#1A1F1C" }}>Events Calendar</h2>
      <p style={{ color: "#6B6F6C", fontSize: 14, margin: "0 0 22px" }}>
        Planned association activities. Dates may be updated by the executive council.
      </p>
      {events === null && <Spinner />}
      {events && (
        <div style={{ position: "relative", paddingLeft: 26 }}>
          <div style={{ position: "absolute", left: 7, top: 6, bottom: 6, width: 2, background: "#DCE8DF" }} />
          {events.map((ev, i) => {
            const d = new Date(ev.event_date);
            return (
              <div key={ev.id} style={{ position: "relative", marginBottom: i === events.length - 1 ? 0 : 22 }}>
                <div style={{
                  position: "absolute", left: -26, top: 4, width: 16, height: 16, borderRadius: "50%",
                  background: "#FAFAF7", border: "3px solid #2E9E4F",
                }} />
                <Card>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12, flexWrap: "wrap" }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 15.5, color: "#1A1F1C" }}>{ev.title}</div>
                      <div style={{ fontSize: 13, color: "#6B6F6C", marginTop: 6 }}>{ev.description}</div>
                    </div>
                    <div style={{
                      background: "#EFF7F1", color: "#0F4C2C", borderRadius: 10, padding: "8px 12px",
                      textAlign: "center", minWidth: 64, flexShrink: 0,
                    }}>
                      <div style={{ fontSize: 18, fontWeight: 800, lineHeight: 1 }}>{d.getDate()}</div>
                      <div style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: "0.06em", marginTop: 2 }}>
                        {d.toLocaleDateString("en-GB", { month: "short" }).toUpperCase()} {d.getFullYear()}
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            );
          })}
          {events.length === 0 && <Card style={{ color: "#6B6F6C", fontSize: 13.5 }}>No events scheduled yet.</Card>}
        </div>
      )}
    </div>
  );
}
