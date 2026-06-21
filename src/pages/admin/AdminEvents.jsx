import { useEffect, useState } from "react";
import { Plus, Trash2, Save, X } from "lucide-react";
import { Card, Input, Button, Spinner, ErrorBanner } from "../../components/ui.jsx";
import { supabase } from "../../supabaseClient.js";

const BLANK = { title: "", description: "", event_date: "" };

export default function AdminEvents() {
  const [events, setEvents] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [draft, setDraft] = useState(BLANK);
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState("");

  function load() {
    supabase.from("events").select("*").order("event_date", { ascending: true })
      .then(({ data }) => setEvents(data || []));
  }
  useEffect(load, []);

  function startEdit(e) {
    setEditingId(e.id);
    setDraft({ title: e.title, description: e.description || "", event_date: e.event_date });
    setAdding(false);
  }

  async function saveEdit(id) {
    if (!draft.title.trim() || !draft.event_date) return setError("Title and date are required.");
    const { error: err } = await supabase.from("events").update({
      title: draft.title.trim(), description: draft.description.trim() || null, event_date: draft.event_date,
    }).eq("id", id);
    if (err) return setError("Couldn't save changes. Try again.");
    setError(""); setEditingId(null); load();
  }

  async function addEvent() {
    if (!draft.title.trim() || !draft.event_date) return setError("Title and date are required.");
    const { error: err } = await supabase.from("events").insert({
      title: draft.title.trim(), description: draft.description.trim() || null, event_date: draft.event_date,
    });
    if (err) return setError("Couldn't add event. Try again.");
    setError(""); setAdding(false); setDraft(BLANK); load();
  }

  async function remove(id) {
    if (!confirm("Remove this event from the public calendar?")) return;
    await supabase.from("events").delete().eq("id", id);
    load();
  }

  if (events === null) return <Spinner />;

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <h2 style={{ fontSize: 20, fontWeight: 800, margin: 0, color: "#1A1F1C" }}>Manage Events</h2>
        {!adding && (
          <Button onClick={() => { setAdding(true); setEditingId(null); setDraft(BLANK); }}>
            <Plus size={15} /> Add Event
          </Button>
        )}
      </div>
      <ErrorBanner message={error} />

      {adding && (
        <Card style={{ marginBottom: 14, borderLeft: "4px solid #2E9E4F" }}>
          <EditForm draft={draft} setDraft={setDraft} />
          <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
            <Button onClick={addEvent}><Save size={14} /> Save</Button>
            <Button variant="secondary" onClick={() => { setAdding(false); setDraft(BLANK); }}><X size={14} /> Cancel</Button>
          </div>
        </Card>
      )}

      <div style={{ display: "grid", gap: 10 }}>
        {events.map(ev => (
          <Card key={ev.id}>
            {editingId === ev.id ? (
              <>
                <EditForm draft={draft} setDraft={setDraft} />
                <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
                  <Button onClick={() => saveEdit(ev.id)}><Save size={14} /> Save</Button>
                  <Button variant="secondary" onClick={() => setEditingId(null)}><X size={14} /> Cancel</Button>
                </div>
              </>
            ) : (
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14, color: "#1A1F1C" }}>{ev.title}</div>
                  <div style={{ fontSize: 12.5, color: "#2E9E4F", fontWeight: 600 }}>
                    {new Date(ev.event_date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
                  </div>
                  {ev.description && <div style={{ fontSize: 12, color: "#6B6F6C", marginTop: 4 }}>{ev.description}</div>}
                </div>
                <div style={{ display: "flex", gap: 6 }}>
                  <Button variant="secondary" onClick={() => startEdit(ev)}>Edit</Button>
                  <Button variant="danger" onClick={() => remove(ev.id)}><Trash2 size={14} /></Button>
                </div>
              </div>
            )}
          </Card>
        ))}
        {events.length === 0 && !adding && (
          <Card style={{ color: "#6B6F6C", fontSize: 13.5, textAlign: "center" }}>No events added yet.</Card>
        )}
      </div>
    </div>
  );
}

function EditForm({ draft, setDraft }) {
  return (
    <div>
      <Input label="Event title" value={draft.title} onChange={e => setDraft({ ...draft, title: e.target.value })} />
      <Input label="Date" type="date" value={draft.event_date} onChange={e => setDraft({ ...draft, event_date: e.target.value })} />
      <Input label="Description (optional)" value={draft.description} onChange={e => setDraft({ ...draft, description: e.target.value })} />
    </div>
  );
}
