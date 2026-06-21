import { useEffect, useState } from "react";
import { Card, SectionLabel, Spinner } from "../components/ui.jsx";
import { supabase } from "../supabaseClient.js";

const STATUS_LABEL = { C: "Core", E: "Elective", R: "Required (GNS)" };
const STATUS_COLOR = { C: "#0F4C2C", E: "#C8821F", R: "#6B6F6C" };

export default function CoursesPage() {
  const [level, setLevel] = useState(100);
  const [courses, setCourses] = useState(null);

  useEffect(() => {
    supabase.from("courses").select("*").eq("level", level).order("course_code", { ascending: true })
      .then(({ data }) => setCourses(data || []));
  }, [level]);

  const total = courses ? courses.reduce((s, c) => s + c.units, 0) : 0;

  return (
    <div>
      <SectionLabel>2025/2026 Rain Semester</SectionLabel>
      <h2 style={{ fontSize: 24, fontWeight: 800, margin: "0 0 6px", color: "#1A1F1C" }}>Course Allocation</h2>
      <p style={{ color: "#6B6F6C", fontSize: 14, margin: "0 0 18px" }}>
        Sourced from the official allocation signed by the Head of Department, SEN.
      </p>
      <div style={{ display: "flex", gap: 8, marginBottom: 18, flexWrap: "wrap" }}>
        {[100, 200, 300, 400].map(l => (
          <button key={l} onClick={() => setLevel(l)} style={{
            padding: "8px 16px", borderRadius: 999, border: "1px solid",
            borderColor: level === l ? "#0F4C2C" : "#E6E8E3",
            background: level === l ? "#0F4C2C" : "#FFFFFF",
            color: level === l ? "#FAFAF7" : "#1A1F1C",
            fontWeight: 700, fontSize: 13, cursor: "pointer",
          }}>{l} Level</button>
        ))}
      </div>
      {courses === null && <Spinner />}
      {courses && courses.length === 0 && (
        <Card style={{ color: "#6B6F6C", fontSize: 13.5 }}>No course data uploaded yet for this level.</Card>
      )}
      {courses && courses.length > 0 && (
        <Card style={{ padding: 0, overflow: "hidden" }}>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13.5, minWidth: 480 }}>
              <thead>
                <tr style={{ background: "#0F4C2C" }}>
                  {["Code", "Title", "Units", "Status"].map(h => (
                    <th key={h} style={{ textAlign: "left", padding: "12px 16px", color: "#FAFAF7", fontWeight: 700, fontSize: 12 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {courses.map((c, i) => (
                  <tr key={c.id} style={{ background: i % 2 ? "#F4F8F5" : "#FFFFFF" }}>
                    <td style={{ padding: "11px 16px", fontWeight: 700, color: "#1A1F1C", whiteSpace: "nowrap" }}>{c.course_code}</td>
                    <td style={{ padding: "11px 16px", color: "#1A1F1C" }}>{c.course_title}</td>
                    <td style={{ padding: "11px 16px", color: "#1A1F1C" }}>{c.units}</td>
                    <td style={{ padding: "11px 16px" }}>
                      <span style={{
                        fontSize: 11, fontWeight: 700, padding: "3px 9px", borderRadius: 999,
                        background: STATUS_COLOR[c.status] + "1A", color: STATUS_COLOR[c.status],
                      }}>{STATUS_LABEL[c.status]}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan={2} style={{ padding: "11px 16px", fontWeight: 700, color: "#1A1F1C" }}>Total Units</td>
                  <td colSpan={2} style={{ padding: "11px 16px", fontWeight: 800, color: "#0F4C2C" }}>{total}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </Card>
      )}
      {level === 400 && courses && courses.some(c => c.status === "E") && (
        <p style={{ fontSize: 12.5, color: "#6B6F6C", marginTop: 10 }}>
          Electives: students offer one of the courses marked Elective above.
        </p>
      )}
    </div>
  );
}
