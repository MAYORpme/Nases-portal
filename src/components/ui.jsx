import { Sparkles } from "lucide-react";

export const COLORS = {
  primary: "#0F4C2C",
  primaryGrad: "linear-gradient(135deg,#176B3A,#0F4C2C)",
  accent: "#2E9E4F",
  amber: "#E8B94A",
  bg: "#FAFAF7",
  text: "#1A1F1C",
  grey: "#6B6F6C",
  greyLight: "#9A9D98",
  border: "#E6E8E3",
  danger: "#B3261E",
};

export function Logo({ size = 40 }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%",
      background: COLORS.primaryGrad,
      display: "flex", alignItems: "center", justifyContent: "center",
      boxShadow: "0 2px 8px rgba(15,76,44,0.35)", flexShrink: 0,
    }}>
      <Sparkles size={size * 0.5} color="#FAFAF7" strokeWidth={2} />
    </div>
  );
}

export function SectionLabel({ children }) {
  return (
    <div style={{
      display: "inline-flex", alignItems: "center", gap: 8,
      fontSize: 12, fontWeight: 700, letterSpacing: "0.12em",
      textTransform: "uppercase", color: COLORS.accent, marginBottom: 10,
    }}>
      <span style={{ width: 18, height: 2, background: COLORS.accent, display: "inline-block" }} />
      {children}
    </div>
  );
}

export function Card({ children, style }) {
  return (
    <div style={{
      background: "#FFFFFF", border: `1px solid ${COLORS.border}`, borderRadius: 14,
      padding: 20, boxShadow: "0 1px 2px rgba(15,31,22,0.04)", ...style,
    }}>
      {children}
    </div>
  );
}

export function Button({ children, onClick, variant = "primary", type = "button", style, disabled }) {
  const base = {
    display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8,
    border: "none", borderRadius: 9, padding: "10px 16px", fontWeight: 700, fontSize: 13.5,
    cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.6 : 1,
  };
  const variants = {
    primary: { background: COLORS.primary, color: "#FAFAF7" },
    secondary: { background: "#FFFFFF", color: COLORS.text, border: `1px solid ${COLORS.border}` },
    danger: { background: "#FBEAE9", color: COLORS.danger },
  };
  return (
    <button type={type} onClick={onClick} disabled={disabled} style={{ ...base, ...variants[variant], ...style }}>
      {children}
    </button>
  );
}

export function Input({ label, ...props }) {
  return (
    <div style={{ marginBottom: 14 }}>
      {label && <label style={{ fontSize: 12.5, fontWeight: 700, color: COLORS.text, marginBottom: 6, display: "block" }}>{label}</label>}
      <input {...props} style={{
        width: "100%", padding: "10px 12px", borderRadius: 9, border: `1px solid #DDE1DA`,
        fontSize: 13.5, color: COLORS.text, outline: "none", boxSizing: "border-box", ...(props.style || {}),
      }} />
    </div>
  );
}

export function Select({ label, children, ...props }) {
  return (
    <div style={{ marginBottom: 14 }}>
      {label && <label style={{ fontSize: 12.5, fontWeight: 700, color: COLORS.text, marginBottom: 6, display: "block" }}>{label}</label>}
      <select {...props} style={{
        width: "100%", padding: "10px 12px", borderRadius: 9, border: `1px solid #DDE1DA`,
        fontSize: 13.5, color: COLORS.text, outline: "none", boxSizing: "border-box", ...(props.style || {}),
      }}>
        {children}
      </select>
    </div>
  );
}

export function Spinner() {
  return (
    <div style={{ display: "flex", justifyContent: "center", padding: 40 }}>
      <div style={{
        width: 28, height: 28, border: `3px solid ${COLORS.border}`, borderTopColor: COLORS.primary,
        borderRadius: "50%", animation: "spin 0.8s linear infinite",
      }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

export function ErrorBanner({ message }) {
  if (!message) return null;
  return (
    <div style={{
      background: "#FBEAE9", color: COLORS.danger, padding: "10px 14px", borderRadius: 9,
      fontSize: 13, marginBottom: 14,
    }}>{message}</div>
  );
}
