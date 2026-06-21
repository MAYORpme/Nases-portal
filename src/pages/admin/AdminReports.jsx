import { useEffect, useState } from "react";
import { MessageSquare, AlertTriangle, User, EyeOff } from "lucide-react";
import { Card, Spinner } from "../../components/ui.jsx";
import { supabase } from "../../supabaseClient.js";

export default function AdminReports() {
  const [reports, setReports] = useState(null);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    supabase.from("reports").select("*").order("submitted_at", { ascending: false })
      .then(({ data }) => setReports(data || []));
  }, []);

  if (reports === null) return <Spinner />;
  const filtered = reports.filter(r => filter === "All" || r.report_type === filter);

  return (
    <div>
      <h2 style={{ fontSize: 20, fontWeight: 800, margin: "0 0 6px", color: "#1A1F1C" }}>Suggestions & Reports</h2>
      <p style={{ fontSize: 12.5, color: "#9A9D98", margin: "0 0 16px" }}>
        Visible to all executives. Reports submitted with a name show the reporter below; anonymous reports do not.
      </p>
      <div style={{ display: "flex", gap: 6, marginBottom: 16 }}>
        {["All", "Suggestion", "Misconduct"].map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{
            padding: "8px 14px", borderRadius: 8, border: "1px solid",
            borderColor: filter === f ? "#0F4C2C" : "#E6E8E3",
            background: filter === f ? "#0F4C2C" : "#FFFFFF",
            color: filter === f ? "#FAFAF7" : "#1A1F1C", fontSize: 12.5, fontWeight: 600, cursor: "pointer",
          }}>{f}</button>
        ))}
      </div>
      <div style={{ display: "grid", gap: 10 }}>
        {filtered.map(r => (
          <Card key={r.id} style={{ borderLeft: `4px solid ${r.report_type === "Misconduct" ? "#B3261E" : "#2E9E4F"}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10, marginBottom: 8 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                {r.report_type === "Misconduct"
                  ? <AlertTriangle size={14} color="#B3261E" />
                  : <MessageSquare size={14} color="#2E9E4F" />}
                <span style={{ fontSize: 11.5, fontWeight: 700, color: r.report_type === "Misconduct" ? "#B3261E" : "#2E9E4F", textTransform: "uppercase", letterSpacing: "0.04em" }}>
                  {r.report_type}
                </span>
              </div>
              <span style={{ fontSize: 11.5, color: "#9A9D98" }}>
                {new Date(r.submitted_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
              </span>
            </div>
            <p style={{ fontSize: 13.5, color: "#1A1F1C", margin: "0 0 10px", lineHeight: 1.5 }}>{r.message}</p>
            <div style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 12, color: "#6B6F6C" }}>
              {r.reporter_name ? <><User size={12} /> {r.reporter_name}</> : <><EyeOff size={12} /> Anonymous</>}
            </div>
          </Card>
        ))}
        {filtered.length === 0 && (
          <Card style={{ color: "#6B6F6C", fontSize: 13.5, textAlign: "center" }}>No reports yet.</Card>
        )}
      </div>
    </div>
  );
}
