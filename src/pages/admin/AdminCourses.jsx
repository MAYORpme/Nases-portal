import { useEffect, useState } from "react";
import { Plus, Trash2, Save, X } from "lucide-react";
import { Card, Input, Select, Button, Spinner, ErrorBanner } from "../../components/ui.jsx";
import { supabase } from "../../supabaseClient.js";

const BLANK = { course_code: "", course_title: "", units: 2, status: "C", level: 100, semester: "Rain" };
const STATUS_LABEL = { C: "Core", E: "Elective", R: "Required (GNS)" };

export default function AdminCourses() {
  const [courses, setCourses] = useState(null);
  const [level, setLevel] = useState(100);
  const [editingId, setEditingId] = useState(null);
  const [draft, setDraft] = useState(BLANK);
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState("");

  function load() {
    supabase.from("courses").select("*").order("level").order("course_code")
      .then(({ data }) => setCourses(data || []));
  }
  useEffect(load, []);

  function startEdit(c) {
    setEditingId(c.id);
    setDraft({ course_code: c.course_code, course_title: c.course_title, units: c.units, status: c.status, level: c.level, semester: c.semester });
    setAdding(false);
  }

  async function saveEdit(id) {
    if (!draft.course_code.trim() || !draft.course_title.trim()) return setError("Course code and title are required.");
    const { error: err } = await supabase.from("courses").update({
      course_code: draft.course_code.trim(), course_title: draft.course_title.trim(),
      units: Number(draft.units), status: draft.status, level: Number(draft.level), semester: draft.semester,
    }).eq("id", id);
    if (err) return setError("Couldn't save changes. Try again.");
    setError(""); setEditingId(null); load();
  }

  async function addCourse() {
    if (!draft.course_code.trim() || !draft.course_title.trim()) return setError("Course code and title are required.");
    const { error: err } = await supabase.from("courses").insert({
      course_code: draft.course_code.trim(), course_title: draft.course_title.trim(),
      units: Number(draft.units), status: draft.status, level: Number(draft.level), semester: draft.semester,
    });
    if (err) return setError("Couldn't add course. Try again.");
    setError(""); setAdding(false); setDraft({ ...BLANK, level }); load();
  }

  async function remove(id) {
    if (!confirm("Remove this course?")) return;
    await supabase.from("courses").delete().eq("id", id);
    load();
  }

  if (courses === null) return <Spinner />;
  const filtered = courses.filter(c => c.level === level);

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16, flexWrap: "wrap", gap: 10 }}>
        <h2 style={{ fontSize: 20, fontWeight: 800, margin: 0, color: "#1A1F1C" }}>Manage Courses</h2>
        {!adding && (
          <Button onClick={() => { setAdding(true); setEditingId(null); setDraft({ ...BLANK, level }); }}>
            <Plus size={15} /> Add Course
          </Button>
        )}
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        {[100, 200, 300, 400].map(l => (
          <button key={l} onClick={() => setLevel(l)} style={{
            padding: "8px 16px", borderRadius: 999, border: "1px solid",
            borderColor: level === l ? "#0F4C2C" : "#E6E8E3",
            background: level === l ? "#0F4C2C" : "#FFFFFF",
            color: level === l ? "#FAFAF7" : "#1A1F1C", fontWeight: 700, fontSize: 13, cursor: "pointer",
          }}>{l} Level</button>
        ))}
      </div>

      <ErrorBanner message={error} />

      {adding && (
        <Card style={{ marginBottom: 14, borderLeft: "4px solid #2E9E4F" }}>
          <EditForm draft={draft} setDraft={setDraft} />
          <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
            <Button onClick={addCourse}><Save size={14} /> Save</Button>
            <Button variant="secondary" onClick={() => { setAdding(false); setDraft(BLANK); }}><X size={14} /> Cancel</Button>
          </div>
        </Card>
      )}

      <div style={{ display: "grid", gap: 10 }}>
        {filtered.map(c => (
          <Card key={c.id}>
            {editingId === c.id ? (
              <>
                <EditForm draft={draft} setDraft={setDraft} />
                <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
                  <Button onClick={() => saveEdit(c.id)}><Save size={14} /> Save</Button>
                  <Button variant="secondary" onClick={() => setEditingId(null)}><X size={14} /> Cancel</Button>
                </div>
              </>
            ) : (
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14, color: "#1A1F1C" }}>{c.course_code} — {c.course_title}</div>
                  <div style={{ fontSize: 12.5, color: "#6B6F6C" }}>{c.units} units · {STATUS_LABEL[c.status]} · {c.semester} Semester</div>
                </div>
                <div style={{ display: "flex", gap: 6 }}>
                  <Button variant="secondary" onClick={() => startEdit(c)}>Edit</Button>
                  <Button variant="danger" onClick={() => remove(c.id)}><Trash2 size={14} /></Button>
                </div>
              </div>
            )}
          </Card>
        ))}
        {filtered.length === 0 && !adding && (
          <Card style={{ color: "#6B6F6C", fontSize: 13.5, textAlign: "center" }}>No courses added for {level} Level yet.</Card>
        )}
      </div>
    </div>
  );
}

function EditForm({ draft, setDraft }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
      <Input label="Course code" value={draft.course_code} onChange={e => setDraft({ ...draft, course_code: e.target.value })} placeholder="SEN 208" />
      <Input label="Units" type="number" value={draft.units} onChange={e => setDraft({ ...draft, units: e.target.value })} />
      <div style={{ gridColumn: "1 / -1" }}>
        <Input label="Course title" value={draft.course_title} onChange={e => setDraft({ ...draft, course_title: e.target.value })} placeholder="Data Structures and Algorithms" />
      </div>
      <Select label="Status" value={draft.status} onChange={e => setDraft({ ...draft, status: e.target.value })}>
        <option value="C">Core</option>
        <option value="E">Elective</option>
        <option value="R">Required (GNS)</option>
      </Select>
      <Select label="Level" value={draft.level} onChange={e => setDraft({ ...draft, level: e.target.value })}>
        <option value="100">100</option>
        <option value="200">200</option>
        <option value="300">300</option>
        <option value="400">400</option>
      </Select>
      <Select label="Semester" value={draft.semester} onChange={e => setDraft({ ...draft, semester: e.target.value })}>
        <option value="Rain">Rain</option>
        <option value="Harmattan">Harmattan</option>
      </Select>
    </div>
  );
}
