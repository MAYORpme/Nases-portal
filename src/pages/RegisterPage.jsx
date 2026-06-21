import { useState, useMemo } from "react";
import { UserPlus, Cake, Mail, ShieldCheck } from "lucide-react";
import { Card, SectionLabel, Input, Select, Button, ErrorBanner } from "../components/ui.jsx";
import { supabase } from "../supabaseClient.js";

const MONTHS = ["", "January","February","March","April","May","June","July","August","September","October","November","December"];

export default function RegisterPage() {
  const [form, setForm] = useState({ name: "", matric: "", level: "100", day: "", month: "", email: "" });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const matricValid = useMemo(() => /^\d{4}\/\d{5}$/.test(form.matric), [form.matric]);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim()) return setError("Please enter your full name.");
    if (!matricValid) return setError("Matric number should look like 2023/47180.");
    if (!form.day || !form.month) return setError("Please select your birth day and month.");
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return setError("Please enter a valid email address.");

    setError("");
    setLoading(true);

    const { error: insertError } = await supabase.from("students").insert({
      full_name: form.name.trim(),
      matric_number: form.matric.trim(),
      level: Number(form.level),
      dob_day: Number(form.day),
      dob_month: Number(form.month),
      email: form.email.trim(),
    });

    setLoading(false);

    if (insertError) {
      if (insertError.code === "23505") {
        setError("This matric number is already registered.");
      } else {
        setError("Something went wrong saving your registration. Please try again.");
      }
      return;
    }

    setSubmitted(true);
  }

  if (submitted) {
    return (
      <Card style={{ textAlign: "center", padding: "40px 24px", maxWidth: 440, margin: "0 auto" }}>
        <div style={{
          width: 56, height: 56, borderRadius: "50%", background: "#EFF7F1", margin: "0 auto 16px",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <ShieldCheck size={28} color="#0F4C2C" />
        </div>
        <h3 style={{ fontSize: 18, fontWeight: 800, color: "#1A1F1C", margin: "0 0 8px" }}>You&rsquo;re registered!</h3>
        <p style={{ fontSize: 13.5, color: "#6B6F6C", lineHeight: 1.5 }}>
          Welcome to NASES, {form.name.split(" ")[0]}. We&rsquo;ll send a birthday message to <strong>{form.email}</strong> on {form.day} {MONTHS[Number(form.month)]} every year.
        </p>
        <Button onClick={() => { setSubmitted(false); setForm({ name: "", matric: "", level: "100", day: "", month: "", email: "" }); }} style={{ marginTop: 18 }}>
          Register another
        </Button>
      </Card>
    );
  }

  return (
    <div style={{ maxWidth: 480, margin: "0 auto" }}>
      <SectionLabel>Join the association</SectionLabel>
      <h2 style={{ fontSize: 24, fontWeight: 800, margin: "0 0 6px", color: "#1A1F1C" }}>Register Your Profile</h2>
      <p style={{ color: "#6B6F6C", fontSize: 14, margin: "0 0 22px" }}>
        We only collect your day and month of birth — never the year.
      </p>
      <Card>
        <form onSubmit={handleSubmit}>
          <Input label="Full name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. Comr. Ada Lovelace" />
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <div style={{ flex: "1 1 180px" }}>
              <Input label="Matric number" value={form.matric} onChange={e => setForm({ ...form, matric: e.target.value })} placeholder="2023/47180" />
            </div>
            <div style={{ flex: "1 1 100px" }}>
              <Select label="Level" value={form.level} onChange={e => setForm({ ...form, level: e.target.value })}>
                <option value="100">100</option>
                <option value="200">200</option>
                <option value="300">300</option>
                <option value="400">400</option>
              </Select>
            </div>
          </div>
          <label style={{ fontSize: 12.5, fontWeight: 700, color: "#1A1F1C", marginBottom: 6, display: "block" }}>
            <Cake size={13} style={{ verticalAlign: -2, marginRight: 4 }} />Date of birth (day & month only)
          </label>
          <div style={{ display: "flex", gap: 12, marginBottom: 14 }}>
            <select value={form.day} onChange={e => setForm({ ...form, day: e.target.value })} style={{
              width: "100%", padding: "10px 12px", borderRadius: 9, border: "1px solid #DDE1DA", fontSize: 13.5,
            }}>
              <option value="">Day</option>
              {Array.from({ length: 31 }, (_, i) => i + 1).map(d => <option key={d} value={d}>{d}</option>)}
            </select>
            <select value={form.month} onChange={e => setForm({ ...form, month: e.target.value })} style={{
              width: "100%", padding: "10px 12px", borderRadius: 9, border: "1px solid #DDE1DA", fontSize: 13.5,
            }}>
              <option value="">Month</option>
              {MONTHS.slice(1).map((m, i) => <option key={m} value={i + 1}>{m}</option>)}
            </select>
          </div>
          <Input label={<><Mail size={13} style={{ verticalAlign: -2, marginRight: 4 }} />Email address</>} value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" type="email" />
          <ErrorBanner message={error} />
          <Button type="submit" disabled={loading} style={{ width: "100%", marginTop: 4 }}>
            <UserPlus size={16} /> {loading ? "Saving..." : "Complete registration"}
          </Button>
        </form>
      </Card>
    </div>
  );
}
