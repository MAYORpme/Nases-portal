import { useEffect, useState } from "react";
import { Plus, Trash2, Save, X } from "lucide-react";
import { Card, Input, Select, Button, Spinner, ErrorBanner } from "../../components/ui.jsx";
import { supabase } from "../../supabaseClient.js";

const BLANK = { title: "", course_code: "", level: 100, material_type: "Lecture Material", file_url: "" };

export default function AdminLibrary() {
  const [items, setItems] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [draft, setDraft] = useState(BLANK);
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState("");

  function load() {
    supabase.from("library_materials").select("*").order("uploaded_at", { ascending: false })
      .then(({ data }) => setItems(data || []));
  }
  useEffect(load, []);

  function startEdit(m) {
    setEditingId(m.id);
    setDraft({ title: m.title, course_code: m.course_code, level: m.level, material_type: m.material_type, file_url: m.file_url });
    setAdding(false);
  }

  async function saveEdit(id) {
    if (!draft.title.trim() || !draft.file_url.trim()) return setError("Title and file link are required.");
    const { error: err } = await supabase.from("library_materials").update({
      title: draft.title.trim(), course_code: draft.course_code.trim(), level: Number(draft.level),
      material_type: draft.material_type, file_url: draft.file_url.trim(),
    }).eq("id", id);
    if (err) return setError("Couldn't save changes. Try again.");
    setError(""); setEditingId(null); load();
  }

  async function addItem() {
    if (!draft.title.trim() || !draft.file_url.trim()) return setError("Title and file link are required.");
    const { error: err } = await supabase.from("library_materials").insert({
      title: draft.title.trim(), course_code: draft.course_code.trim(), level: Number(draft.level),
      material_type: draft.material_type, file_url: draft.file_url.trim(),
    });
    if (err) return setError("Couldn't add material. Try again.");
    setError(""); setAdding(false); setDraft(BLANK); load();
  }

  async function remove(id) {
    if (!confirm("Remove this material from the library?")) return;
    await supabase.from("library_materials").delete().eq("id", id);
    load();
  }

  if (items === null) return <Spinner />;

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10, flexWrap: "wrap", gap: 10 }}>
        <h2 style={{ fontSize: 20, fontWeight: 800, margin: 0, color: "#1A1F1C" }}>Manage Library</h2>
        {!adding && (
          <Button onClick={() => { setAdding(true); setEditingId(null); setDraft(BLANK); }}>
            <Plus size={15} /> Add Material
          </Button>
        )}
      </div>
      <p style={{ fontSize: 12.5, color: "#9A9D98", margin: "0 0 16px" }}>
        Paste a link to the file (Google Drive, Dropbox, etc. — set sharing to "Anyone with the link"). Direct file upload can be added later via Supabase Storage.
      </p>
      <ErrorBanner message={error} />

      {adding && (
        <Card style={{ marginBottom: 14, borderLeft: "4px solid #2E9E4F" }}>
          <EditForm draft={draft} setDraft={setDraft} />
          <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
            <Button onClick={addItem}><Save size={14} /> Save</Button>
            <Button variant="secondary" onClick={() => { setAdding(false); setDraft(BLANK); }}><X size={14} /> Cancel</Button>
          </div>
        </Card>
      )}

      <div style={{ display: "grid", gap: 10 }}>
        {items.map(m => (
          <Card key={m.id}>
            {editingId === m.id ? (
              <>
                <EditForm draft={draft} setDraft={setDraft} />
                <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
                  <Button onClick={() => saveEdit(m.id)}><Save size={14} /> Save</Button>
                  <Button variant="secondary" onClick={() => setEditingId(null)}><X size={14} /> Cancel</Button>
                </div>
              </>
            ) : (
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: 14, color: "#1A1F1C" }}>{m.title}</div>
                  <div style={{ fontSize: 12.5, color: "#6B6F6C" }}>{m.course_code} · {m.level}L · {m.material_type}</div>
                </div>
                <div style={{ display: "flex", gap: 6 }}>
                  <Button variant="secondary" onClick={() => startEdit(m)}>Edit</Button>
                  <Button variant="danger" onClick={() => remove(m.id)}><Trash2 size={14} /></Button>
                </div>
              </div>
            )}
          </Card>
        ))}
        {items.length === 0 && !adding && (
          <Card style={{ color: "#6B6F6C", fontSize: 13.5, textAlign: "center" }}>No materials uploaded yet.</Card>
        )}
      </div>
    </div>
  );
}

function EditForm({ draft, setDraft }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
      <div style={{ gridColumn: "1 / -1" }}>
        <Input label="Title" value={draft.title} onChange={e => setDraft({ ...draft, title: e.target.value })} placeholder="Data Structures — Past Question 2024/2025" />
      </div>
      <Input label="Course code" value={draft.course_code} onChange={e => setDraft({ ...draft, course_code: e.target.value })} placeholder="SEN 208" />
      <Select label="Level" value={draft.level} onChange={e => setDraft({ ...draft, level: e.target.value })}>
        <option value="100">100</option>
        <option value="200">200</option>
        <option value="300">300</option>
        <option value="400">400</option>
      </Select>
      <Select label="Type" value={draft.material_type} onChange={e => setDraft({ ...draft, material_type: e.target.value })}>
        <option value="Lecture Material">Lecture Material</option>
        <option value="Past Question">Past Question</option>
      </Select>
      <div style={{ gridColumn: "1 / -1" }}>
        <Input label="File link (Google Drive, Dropbox, etc.)" value={draft.file_url} onChange={e => setDraft({ ...draft, file_url: e.target.value })} placeholder="https://drive.google.com/..." />
      </div>
    </div>
  );
}
