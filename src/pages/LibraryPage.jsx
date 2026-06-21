import { useEffect, useState } from "react";
import { Search, FileText, Download } from "lucide-react";
import { Card, SectionLabel, Spinner } from "../components/ui.jsx";
import { supabase } from "../supabaseClient.js";

export default function LibraryPage() {
  const [items, setItems] = useState(null);
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    supabase.from("library_materials").select("*").order("uploaded_at", { ascending: false })
      .then(({ data }) => setItems(data || []));
  }, []);

  const filtered = (items || []).filter(m =>
    (filter === "All" || m.material_type === filter) &&
    (m.title.toLowerCase().includes(q.toLowerCase()) || m.course_code.toLowerCase().includes(q.toLowerCase()))
  );

  return (
    <div>
      <SectionLabel>Resource Hub</SectionLabel>
      <h2 style={{ fontSize: 24, fontWeight: 800, margin: "0 0 6px", color: "#1A1F1C" }}>Library</h2>
      <p style={{ color: "#6B6F6C", fontSize: 14, margin: "0 0 18px" }}>
        Course materials and past questions, uploaded and verified by executives.
      </p>
      <div style={{ display: "flex", gap: 10, marginBottom: 16, flexWrap: "wrap" }}>
        <div style={{
          display: "flex", alignItems: "center", gap: 8, background: "#FFFFFF",
          border: "1px solid #E6E8E3", borderRadius: 10, padding: "9px 12px", flex: "1 1 220px",
        }}>
          <Search size={15} color="#6B6F6C" />
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search by course or title..."
            style={{ border: "none", outline: "none", fontSize: 13.5, width: "100%", color: "#1A1F1C" }} />
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          {["All", "Lecture Material", "Past Question"].map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{
              padding: "8px 12px", borderRadius: 8, border: "1px solid",
              borderColor: filter === f ? "#0F4C2C" : "#E6E8E3",
              background: filter === f ? "#0F4C2C" : "#FFFFFF",
              color: filter === f ? "#FAFAF7" : "#1A1F1C", fontSize: 12.5, fontWeight: 600, cursor: "pointer",
              whiteSpace: "nowrap",
            }}>{f}</button>
          ))}
        </div>
      </div>
      {items === null && <Spinner />}
      {items && (
        <div style={{ display: "grid", gap: 10 }}>
          {filtered.map(m => (
            <Card key={m.id} style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{
                width: 42, height: 42, borderRadius: 10, background: "#EFF7F1",
                display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
              }}>
                <FileText size={19} color="#0F4C2C" />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 700, fontSize: 13.5, color: "#1A1F1C" }}>{m.title}</div>
                <div style={{ fontSize: 12, color: "#6B6F6C", marginTop: 3 }}>
                  {m.course_code} · {m.level} Level · {m.material_type}
                </div>
              </div>
              <a href={m.file_url} target="_blank" rel="noreferrer" style={{
                display: "flex", alignItems: "center", gap: 6, background: "#0F4C2C", color: "#FAFAF7",
                border: "none", borderRadius: 8, padding: "8px 12px", fontSize: 12, fontWeight: 700,
                cursor: "pointer", flexShrink: 0, textDecoration: "none",
              }}><Download size={13} /> Get</a>
            </Card>
          ))}
          {filtered.length === 0 && (
            <Card style={{ textAlign: "center", color: "#6B6F6C", fontSize: 13.5 }}>
              No materials match that search yet.
            </Card>
          )}
        </div>
      )}
      <p style={{ fontSize: 12, color: "#9A9D98", marginTop: 14, textAlign: "center" }}>
        Materials are uploaded by executives only, to keep content verified and accurate.
      </p>
    </div>
  );
}
