import { useEffect, useState } from "react";
import { Plus, Trash2, Save, X } from "lucide-react";
import { Card, Input, Button, Spinner, ErrorBanner } from "../../components/ui.jsx";
import { supabase } from "../../supabaseClient.js";

const BLANK = { full_name: "", role: "", contact: "", sort_order: 0 };

export default function AdminExecutives() {
  const [execs, setExecs] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [draft, setDraft] = useState(BLANK);
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState("");

  function load() {
    supabase.from("executives").select("*").order("sort_order", { ascending: true })
      .then(({ data }) => setExecs(data || []));
  }
  useEffect(load, []);

  function startEdit(e) {
    setEditingId(e.id);
    setDraft({ full_name: e.full_name, role: e.role, contact: e.contact || "", sort_order: e.sort_order });
    setAdding(false);
  }

  async function saveEdit(id) {
    if (!draft.full_name.trim() || !draft.role.trim()) return setError("Name and role are required.");
    const { error: err } = await supabase.from("executives").update({
      full_name: draft.full_name.trim(), role: draft.role.trim(),
      contact: draft.contact.trim() || null, sort_order: Number(draft.sort_order) || 0,
    }).eq("id", id);
    if (err) return setError("Couldn't save changes. Try again.");
    setError(""); setEditingId(null); load();
  }

  async function addExec() {
    if (!draft.full_name.trim() || !draft.role.trim()) return setError("Name and role are required.");
    const { error: err } = await supabase.from("executives").insert({
      full_name: draft.full_name.trim(), role: draft.role.trim(),
      contact: draft.contact.trim() || null, sort_order: Number(draft.sort_order) || (execs.length + 1),
    });
    if (err) return setError("Couldn't add executive. Try again.");
    setError(""); setAdding(false); setDraft(BLANK); load();
  }

  async function remove(id) {
    if (!confirm("Remove this executive from the public page?")) return;
    await supabase.from("executives").delete().eq("id", id);
    load();
  }

  if (execs === null) return <Spinner />;

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <h2 style={{ fontSize: 20, fontWeight: 800, margin: 0, color: "#1A1F1C" }}>Manage Executives</h2>
        {!adding && (
          <Button onClick={() => { setAdding(true); setEditingId(null); setDraft(BLANK); }}>
            <Plus size={15} /> Add Executive
          </Button>
        )}
      </div>
      <ErrorBanner message={error} />

      {adding && (
        <Card style={{ marginBottom: 14, borderLeft: "4px solid #2E9E4F" }}>
          <EditForm draft={draft} setDraft={setDraft} />
          <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
            <Button onClick={addExec}><Save size={14} /> Save</Button>
            <Button variant="secondary" onClick={() => { setAdding(false); setDraft(BLANK); }}><X size={14} /> Cancel</Button>
          </div>
        </Card>
      )}

      <div style={{ display: "grid", gap: 10 }}>
        {execs.map(e => (
          <Card key={e.id}>
            {editingId === e.id ? (
              <>
                <EditForm draft={draft} setDraft={setDraft} />
                <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
                  <Button onClick={() => saveEdit(e.id)}><Save size={14} /> Save</Button>
                  <Button variant="secondary" onClick={() => setEditingId(null)}><X size={14} /> Cancel</Button>
                </div>
              </>
            ) : (
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14, color: "#1A1F1C" }}>{e.full_name}</div>
                  <div style={{ fontSize: 12.5, color: "#2E9E4F", fontWeight: 600 }}>{e.role}</div>
                  {e.contact && <div style={{ fontSize: 12, color: "#6B6F6C", marginTop: 2 }}>{e.contact}</div>}
                </div>
                <div style={{ display: "flex", gap: 6 }}>
                  <Button variant="secondary" onClick={() => startEdit(e)}>Edit</Button>
                  <Button variant="danger" onClick={() => remove(e.id)}><Trash2 size={14} /></Button>
                </div>
              </div>
            )}
          </Card>
        ))}
        {execs.length === 0 && !adding && (
          <Card style={{ color: "#6B6F6C", fontSize: 13.5, textAlign: "center" }}>No executives added yet.</Card>
        )}
      </div>
    </div>
  );
}

function EditForm({ draft, setDraft }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
      <Input label="Full name" value={draft.full_name} onChange={e => setDraft({ ...draft, full_name: e.target.value })} />
      <Input label="Role / Position" value={draft.role} onChange={e => setDraft({ ...draft, role: e.target.value })} />
      <Input label="Contact (optional)" value={draft.contact} onChange={e => setDraft({ ...draft, contact: e.target.value })} placeholder="email or phone" />
      <Input label="Display order" type="number" value={draft.sort_order} onChange={e => setDraft({ ...draft, sort_order: e.target.value })} />
    </div>
  );
}
