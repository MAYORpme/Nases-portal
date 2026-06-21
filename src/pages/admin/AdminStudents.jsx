import { useEffect, useState } from "react";
import { Search, Cake, Download } from "lucide-react";
import { Card, Spinner } from "../../components/ui.jsx";
import { supabase } from "../../supabaseClient.js";

const MONTHS = ["", "Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

export default function AdminStudents() {
  const [students, setStudents] = useState(null);
  const [q, setQ] = useState("");
  const [levelFilter, setLevelFilter] = useState("All");

  useEffect(() => {
    supabase.from("students").select("*").order("registered_at", { ascending: false })
      .then(({ data, error }) => {
        if (error) console.error(error);
        setStudents(data || []);
      });
  }, []);

  function downloadCSV() {
    const rows = [["Name","Matric Number","Level","DOB (Day/Month)","Email","Registered At"]];
    students.forEach(s => rows.push([
      s.full_name, s.matric_number, s.level, `${s.dob_day}/${s.dob_month}`, s.email,
      new Date(s.registered_at).toLocaleString(),
    ]));
    const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "nases-students.csv"; a.click();
    URL.revokeObjectURL(url);
  }

  const todayDay = new Date().getDate();
  const todayMonth = new Date().getMonth() + 1;

  const filtered = (students || []).filter(s =>
    (levelFilter === "All" || s.level === Number(levelFilter)) &&
    (s.full_name.toLowerCase().includes(q.toLowerCase()) || s.matric_number.toLowerCase().includes(q.toLowerCase()))
  );

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16, flexWrap: "wrap", gap: 10 }}>
        <h2 style={{ fontSize: 20, fontWeight: 800, margin: 0, color: "#1A1F1C" }}>
          Registered Students {students && <span style={{ color: "#6B6F6C", fontWeight: 600, fontSize: 14 }}>({students.length})</span>}
        </h2>
        {students && students.length > 0 && (
          <button onClick={downloadCSV} style={{
            display: "flex", alignItems: "center", gap: 6, background: "#0F4C2C", color: "#FAFAF7",
            border: "none", borderRadius: 8, padding: "8px 14px", fontSize: 12.5, fontWeight: 700, cursor: "pointer",
          }}><Download size={14} /> Export CSV</button>
        )}
      </div>

      <div style={{ display: "flex", gap: 10, marginBottom: 16, flexWrap: "wrap" }}>
        <div style={{
          display: "flex", alignItems: "center", gap: 8, background: "#FFFFFF",
          border: "1px solid #E6E8E3", borderRadius: 10, padding: "9px 12px", flex: "1 1 220px",
        }}>
          <Search size={15} color="#6B6F6C" />
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search by name or matric number..."
            style={{ border: "none", outline: "none", fontSize: 13.5, width: "100%" }} />
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          {["All", "100", "200", "300", "400"].map(f => (
            <button key={f} onClick={() => setLevelFilter(f)} style={{
              padding: "8px 12px", borderRadius: 8, border: "1px solid",
              borderColor: levelFilter === f ? "#0F4C2C" : "#E6E8E3",
              background: levelFilter === f ? "#0F4C2C" : "#FFFFFF",
              color: levelFilter === f ? "#FAFAF7" : "#1A1F1C", fontSize: 12.5, fontWeight: 600, cursor: "pointer",
            }}>{f}</button>
          ))}
        </div>
      </div>

      {students === null && <Spinner />}
      {students && (
        <Card style={{ padding: 0, overflow: "hidden" }}>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, minWidth: 600 }}>
              <thead>
                <tr style={{ background: "#0F4C2C" }}>
                  {["Name", "Matric No.", "Level", "Birthday", "Email", "Registered"].map(h => (
                    <th key={h} style={{ textAlign: "left", padding: "10px 14px", color: "#FAFAF7", fontWeight: 700, fontSize: 11.5 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((s, i) => {
                  const isBirthdayToday = s.dob_day === todayDay && s.dob_month === todayMonth;
                  return (
                    <tr key={s.id} style={{ background: isBirthdayToday ? "#FBF1DC" : (i % 2 ? "#F4F8F5" : "#FFFFFF") }}>
                      <td style={{ padding: "10px 14px", fontWeight: 700, color: "#1A1F1C" }}>{s.full_name}</td>
                      <td style={{ padding: "10px 14px", color: "#1A1F1C" }}>{s.matric_number}</td>
                      <td style={{ padding: "10px 14px", color: "#1A1F1C" }}>{s.level}L</td>
                      <td style={{ padding: "10px 14px", color: "#1A1F1C" }}>
                        {isBirthdayToday && <Cake size={12} style={{ verticalAlign: -2, marginRight: 4, color: "#C8821F" }} />}
                        {s.dob_day} {MONTHS[s.dob_month]}
                      </td>
                      <td style={{ padding: "10px 14px", color: "#1A1F1C" }}>{s.email}</td>
                      <td style={{ padding: "10px 14px", color: "#6B6F6C", whiteSpace: "nowrap" }}>
                        {new Date(s.registered_at).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {filtered.length === 0 && (
            <div style={{ padding: 30, textAlign: "center", color: "#6B6F6C", fontSize: 13.5 }}>
              {students.length === 0 ? "No students have registered yet." : "No students match that search."}
            </div>
          )}
        </Card>
      )}
    </div>
  );
}
