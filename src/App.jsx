import { useState, useEffect } from "react";
import {
  Home, Users, Calendar, BookOpen, Library, UserPlus, MessageSquare,
  Menu, X, Lock,
} from "lucide-react";
import { Logo } from "./components/ui.jsx";

import HomePage from "./pages/HomePage.jsx";
import ExecutivesPage from "./pages/ExecutivesPage.jsx";
import EventsPage from "./pages/EventsPage.jsx";
import CoursesPage from "./pages/CoursesPage.jsx";
import LibraryPage from "./pages/LibraryPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import ReportsPage from "./pages/ReportsPage.jsx";

import AdminLogin from "./pages/admin/AdminLogin.jsx";
import AdminDashboard from "./pages/admin/AdminDashboard.jsx";

const NAV = [
  { key: "home", label: "Home", icon: Home },
  { key: "executives", label: "Executives", icon: Users },
  { key: "events", label: "Events", icon: Calendar },
  { key: "courses", label: "Courses", icon: BookOpen },
  { key: "library", label: "Library", icon: Library },
  { key: "reports", label: "Suggestions", icon: MessageSquare },
  { key: "register", label: "Register", icon: UserPlus },
];

function PublicSite({ enterAdmin }) {
  const [page, setPage] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  const go = (p) => { setPage(p); setMenuOpen(false); window.scrollTo(0, 0); };

  const PageComponent = {
    home: <HomePage go={go} />,
    executives: <ExecutivesPage />,
    events: <EventsPage />,
    courses: <CoursesPage />,
    library: <LibraryPage />,
    reports: <ReportsPage />,
    register: <RegisterPage />,
  }[page];

  return (
    <div style={{ fontFamily: "'Segoe UI', system-ui, -apple-system, sans-serif", background: "#FAFAF7", minHeight: "100vh", color: "#1A1F1C" }}>
      <header style={{
        position: "sticky", top: 0, zIndex: 20, background: "rgba(250,250,247,0.92)",
        backdropFilter: "blur(8px)", borderBottom: "1px solid #E6E8E3",
      }}>
        <div style={{ maxWidth: 1040, margin: "0 auto", padding: "12px 20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={() => go("home")}>
            <Logo size={36} />
            <div>
              <div style={{ fontWeight: 800, fontSize: 14.5, lineHeight: 1.1 }}>NASES</div>
              <div style={{ fontSize: 10.5, color: "#6B6F6C", fontWeight: 600 }}>SWE Departmental Association</div>
            </div>
          </div>
          <nav style={{ display: "flex", gap: 4 }} className="desktop-nav">
            {NAV.map(n => (
              <button key={n.key} onClick={() => go(n.key)} style={{
                display: "flex", alignItems: "center", gap: 6, padding: "8px 12px", borderRadius: 8,
                border: "none", cursor: "pointer", fontSize: 13, fontWeight: 600,
                background: page === n.key ? "#0F4C2C" : "transparent",
                color: page === n.key ? "#FAFAF7" : "#1A1F1C",
              }}><n.icon size={14} /> {n.label}</button>
            ))}
          </nav>
          <button onClick={() => setMenuOpen(!menuOpen)} className="mobile-toggle" style={{ display: "none", background: "none", border: "none", cursor: "pointer", padding: 6 }}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        {menuOpen && (
          <div style={{ borderTop: "1px solid #E6E8E3", padding: 10, display: "grid", gap: 4 }} className="mobile-menu">
            {NAV.map(n => (
              <button key={n.key} onClick={() => go(n.key)} style={{
                display: "flex", alignItems: "center", gap: 8, padding: "10px 12px", borderRadius: 8,
                border: "none", cursor: "pointer", fontSize: 13.5, fontWeight: 600, textAlign: "left",
                background: page === n.key ? "#0F4C2C" : "transparent",
                color: page === n.key ? "#FAFAF7" : "#1A1F1C",
              }}><n.icon size={15} /> {n.label}</button>
            ))}
          </div>
        )}
      </header>

      <main style={{ maxWidth: 1040, margin: "0 auto", padding: "28px 20px 60px" }}>
        {PageComponent}
      </main>

      <footer style={{ borderTop: "1px solid #E6E8E3", padding: "20px", textAlign: "center" }}>
        <p style={{ fontSize: 11.5, color: "#9A9D98", margin: 0 }}>
          Nigerian Association of Software Engineering Students &middot; Department of Software Engineering &middot; Osun State University, Osogbo
        </p>
        <p style={{ fontSize: 11, color: "#B7BAB4", margin: "4px 0 0" }}>crafting tomorrow&rsquo;s software...</p>
        <button onClick={enterAdmin} style={{
          marginTop: 10, display: "inline-flex", alignItems: "center", gap: 5, background: "none",
          border: "none", color: "#B7BAB4", fontSize: 10.5, cursor: "pointer", padding: 4,
        }}><Lock size={10} /> Admin</button>
      </footer>

      <style>{`
        @media (max-width: 760px) {
          .desktop-nav { display: none !important; }
          .mobile-toggle { display: block !important; }
        }
        @media (min-width: 761px) {
          .mobile-menu { display: none !important; }
        }
        button:focus-visible, input:focus-visible, select:focus-visible {
          outline: 2px solid #2E9E4F !important; outline-offset: 2px;
        }
      `}</style>
    </div>
  );
}

export default function App() {
  // Simple hash-based routing: visiting #admin shows the admin section.
  const [showAdmin, setShowAdmin] = useState(window.location.hash === "#admin");
  const [authed, setAuthed] = useState(sessionStorage.getItem("nases_admin_authed") === "true");

  useEffect(() => {
    function onHashChange() { setShowAdmin(window.location.hash === "#admin"); }
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  function enterAdmin() { window.location.hash = "admin"; setShowAdmin(true); }
  function leaveAdmin() { window.location.hash = ""; setShowAdmin(false); }

  if (showAdmin) {
    if (!authed) return <AdminLogin onSuccess={() => setAuthed(true)} />;
    return <AdminDashboard goToPublicSite={leaveAdmin} />;
  }

  return <PublicSite enterAdmin={enterAdmin} />;
}
