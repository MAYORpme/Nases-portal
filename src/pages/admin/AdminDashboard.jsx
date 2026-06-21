import { useState } from "react";
import {
  Users, Calendar, BookOpen, Library, MessageSquare, LogOut, Home, Menu, X,
} from "lucide-react";
import { Logo } from "../../components/ui.jsx";
import AdminStudents from "./AdminStudents.jsx";
import AdminExecutives from "./AdminExecutives.jsx";
import AdminEvents from "./AdminEvents.jsx";
import AdminCourses from "./AdminCourses.jsx";
import AdminLibrary from "./AdminLibrary.jsx";
import AdminReports from "./AdminReports.jsx";

const TABS = [
  { key: "students", label: "Students", icon: Users, Component: AdminStudents },
  { key: "executives", label: "Executives", icon: Users, Component: AdminExecutives },
  { key: "events", label: "Events", icon: Calendar, Component: AdminEvents },
  { key: "courses", label: "Courses", icon: BookOpen, Component: AdminCourses },
  { key: "library", label: "Library", icon: Library, Component: AdminLibrary },
  { key: "reports", label: "Reports", icon: MessageSquare, Component: AdminReports },
];

export default function AdminDashboard({ goToPublicSite }) {
  const [tab, setTab] = useState("students");
  const [menuOpen, setMenuOpen] = useState(false);
  const ActiveComponent = TABS.find(t => t.key === tab).Component;

  function logout() {
    sessionStorage.removeItem("nases_admin_authed");
    window.location.reload();
  }

  return (
    <div style={{ minHeight: "100vh", background: "#FAFAF7", display: "flex", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      {/* Sidebar - desktop */}
      <aside className="admin-sidebar" style={{
        width: 220, background: "#FFFFFF", borderRight: "1px solid #E6E8E3",
        padding: "20px 14px", display: "flex", flexDirection: "column", flexShrink: 0,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "0 8px 20px", borderBottom: "1px solid #E6E8E3", marginBottom: 14 }}>
          <Logo size={32} />
          <div>
            <div style={{ fontWeight: 800, fontSize: 13.5 }}>NASES Admin</div>
            <div style={{ fontSize: 10.5, color: "#6B6F6C" }}>Portal Management</div>
          </div>
        </div>
        <nav style={{ display: "flex", flexDirection: "column", gap: 3, flex: 1 }}>
          {TABS.map(t => (
            <button key={t.key} onClick={() => setTab(t.key)} style={{
              display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 8,
              border: "none", cursor: "pointer", fontSize: 13.5, fontWeight: 600, textAlign: "left",
              background: tab === t.key ? "#0F4C2C" : "transparent",
              color: tab === t.key ? "#FAFAF7" : "#1A1F1C",
            }}>
              <t.icon size={15} /> {t.label}
            </button>
          ))}
        </nav>
        <div style={{ borderTop: "1px solid #E6E8E3", paddingTop: 12, display: "flex", flexDirection: "column", gap: 3 }}>
          <button onClick={goToPublicSite} style={{
            display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 8,
            border: "none", cursor: "pointer", fontSize: 13, fontWeight: 600, textAlign: "left",
            background: "transparent", color: "#6B6F6C",
          }}><Home size={15} /> View Public Site</button>
          <button onClick={logout} style={{
            display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 8,
            border: "none", cursor: "pointer", fontSize: 13, fontWeight: 600, textAlign: "left",
            background: "transparent", color: "#B3261E",
          }}><LogOut size={15} /> Log out</button>
        </div>
      </aside>

      {/* Mobile top bar */}
      <div className="admin-mobile-bar" style={{
        display: "none", position: "fixed", top: 0, left: 0, right: 0, zIndex: 30,
        background: "#FFFFFF", borderBottom: "1px solid #E6E8E3", padding: "12px 16px",
        alignItems: "center", justifyContent: "space-between",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Logo size={28} />
          <span style={{ fontWeight: 800, fontSize: 13.5 }}>NASES Admin</span>
        </div>
        <button onClick={() => setMenuOpen(!menuOpen)} style={{ background: "none", border: "none", cursor: "pointer" }}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {menuOpen && (
        <div className="admin-mobile-menu" style={{
          display: "none", position: "fixed", top: 52, left: 0, right: 0, zIndex: 29,
          background: "#FFFFFF", borderBottom: "1px solid #E6E8E3", padding: 10, flexDirection: "column", gap: 3,
        }}>
          {TABS.map(t => (
            <button key={t.key} onClick={() => { setTab(t.key); setMenuOpen(false); }} style={{
              display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 8,
              border: "none", cursor: "pointer", fontSize: 13.5, fontWeight: 600, textAlign: "left",
              background: tab === t.key ? "#0F4C2C" : "transparent",
              color: tab === t.key ? "#FAFAF7" : "#1A1F1C",
            }}><t.icon size={15} /> {t.label}</button>
          ))}
          <button onClick={goToPublicSite} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 600, textAlign: "left", background: "transparent", color: "#6B6F6C" }}><Home size={15} /> View Public Site</button>
          <button onClick={logout} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 600, textAlign: "left", background: "transparent", color: "#B3261E" }}><LogOut size={15} /> Log out</button>
        </div>
      )}

      <main style={{ flex: 1, padding: "28px 28px 60px", minWidth: 0 }} className="admin-main">
        {ActiveComponent && <ActiveComponent />}
      </main>

      <style>{`
        @media (max-width: 760px) {
          .admin-sidebar { display: none !important; }
          .admin-mobile-bar { display: flex !important; }
          .admin-mobile-menu { display: flex !important; }
          .admin-main { padding-top: 70px !important; }
        }
      `}</style>
    </div>
  );
}
