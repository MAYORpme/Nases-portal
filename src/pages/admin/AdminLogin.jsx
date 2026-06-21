import { useState } from "react";
import { Lock, ShieldCheck } from "lucide-react";
import { Card, Input, Button, ErrorBanner, Logo } from "../../components/ui.jsx";

// The shared admin password. To change it later (e.g. at handover to the
// next president), just edit the string below and save the file.
const ADMIN_PASSWORD = "Nases2027";

export default function AdminLogin({ onSuccess }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      sessionStorage.setItem("nases_admin_authed", "true");
      onSuccess();
    } else {
      setError("Incorrect password.");
    }
  }

  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      background: "#FAFAF7", padding: 20,
    }}>
      <Card style={{ maxWidth: 360, width: "100%" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 20 }}>
          <Logo size={48} />
          <h2 style={{ fontSize: 18, fontWeight: 800, margin: "14px 0 2px", color: "#1A1F1C" }}>Admin Access</h2>
          <p style={{ fontSize: 12.5, color: "#6B6F6C", margin: 0 }}>NASES Portal Management</p>
        </div>
        <form onSubmit={handleSubmit}>
          <Input
            label={<><Lock size={12} style={{ verticalAlign: -1, marginRight: 4 }} />Admin password</>}
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Enter shared admin password"
            autoFocus
          />
          <ErrorBanner message={error} />
          <Button type="submit" style={{ width: "100%" }}>
            <ShieldCheck size={15} /> Log in
          </Button>
        </form>
      </Card>
    </div>
  );
}
