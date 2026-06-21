import { useState } from "react";
import { MessageSquare, ShieldCheck } from "lucide-react";
import { Card, SectionLabel, Input, Select, Button, ErrorBanner } from "../components/ui.jsx";
import { supabase } from "../supabaseClient.js";

export default function ReportsPage() {
  const [form, setForm] = useState({ type: "Suggestion", message: "", anonymous: true, name: "" });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.message.trim()) return setError("Please write a message before submitting.");
    if (!form.anonymous && !form.name.trim()) return setError("Please enter your name, or choose to submit anonymously.");

    setError(""); setLoading(true);
    const { error: err } = await supabase.from("reports").insert({
      report_type: form.type,
      message: form.message.trim(),
      reporter_name: form.anonymous ? null : form.name.trim(),
    });
    setLoading(false);
    if (err) return setError("Something went wrong submitting this. Please try again.");
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <Card style={{ textAlign: "center", padding: "40px 24px", maxWidth: 440, margin: "0 auto" }}>
        <div style={{
          width: 56, height: 56, borderRadius: "50%", background: "#EFF7F1", margin: "0 auto 16px",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}><ShieldCheck size={28} color="#0F4C2C" /></div>
        <h3 style={{ fontSize: 18, fontWeight: 800, color: "#1A1F1C", margin: "0 0 8px" }}>Submitted</h3>
        <p style={{ fontSize: 13.5, color: "#6B6F6C", lineHeight: 1.5 }}>
          Thank you — your {form.type.toLowerCase()} has been sent to the executive council.
        </p>
        <Button onClick={() => { setSubmitted(false); setForm({ type: "Suggestion", message: "", anonymous: true, name: "" }); }} style={{ marginTop: 18 }}>
          Submit another
        </Button>
      </Card>
    );
  }

  return (
    <div style={{ maxWidth: 480, margin: "0 auto" }}>
      <SectionLabel>Your voice matters</SectionLabel>
      <h2 style={{ fontSize: 24, fontWeight: 800, margin: "0 0 6px", color: "#1A1F1C" }}>Suggestions & Reports</h2>
      <p style={{ color: "#6B6F6C", fontSize: 14, margin: "0 0 22px" }}>
        Share feedback or report an issue. You may submit anonymously or attach your name.
      </p>
      <Card>
        <form onSubmit={handleSubmit}>
          <Select label="Type" value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
            <option value="Suggestion">Suggestion</option>
            <option value="Misconduct">Report Misconduct</option>
          </Select>

          <div style={{ marginBottom: 14 }}>
            <label style={{ fontSize: 12.5, fontWeight: 700, color: "#1A1F1C", marginBottom: 6, display: "block" }}>Message</label>
            <textarea
              value={form.message}
              onChange={e => setForm({ ...form, message: e.target.value })}
              rows={5}
              placeholder="Describe your suggestion or what happened..."
              style={{
                width: "100%", padding: "10px 12px", borderRadius: 9, border: "1px solid #DDE1DA",
                fontSize: 13.5, color: "#1A1F1C", outline: "none", boxSizing: "border-box", fontFamily: "inherit", resize: "vertical",
              }}
            />
          </div>

          <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "#1A1F1C", marginBottom: 14, cursor: "pointer" }}>
            <input type="checkbox" checked={form.anonymous} onChange={e => setForm({ ...form, anonymous: e.target.checked })} />
            Submit anonymously
          </label>

          {!form.anonymous && (
            <Input label="Your name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. Comr. Ada Lovelace" />
          )}

          <ErrorBanner message={error} />
          <Button type="submit" disabled={loading} style={{ width: "100%", marginTop: 4 }}>
            <MessageSquare size={16} /> {loading ? "Submitting..." : "Submit"}
          </Button>
        </form>
      </Card>
    </div>
  );
}
