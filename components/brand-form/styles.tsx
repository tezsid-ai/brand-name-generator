export const selectStyle: React.CSSProperties = {
  width: "100%",
  background: "rgba(255,255,255,0.9)",
  border: "1px solid var(--border)",
  borderRadius: "12px",
  padding: "12px 16px",
  fontSize: "14px",
  color: "var(--text-primary)",
  outline: "none",
  transition: "border-color 0.2s ease, box-shadow 0.2s ease",
};

export const sliderStyle: React.CSSProperties = {
  width: "100%",
  accentColor: "var(--primary)",
};

export function Label({ children }: { children: React.ReactNode }) {
  return (
    <p
      style={{
        display: "block",
        fontSize: "10px",
        fontWeight: 600,
        letterSpacing: "0.15em",
        textTransform: "uppercase",
        color: "var(--text-muted)",
        marginBottom: "6px",
      }}
    >
      {children}
    </p>
  );
}

export function FieldError({ error }: { error?: string }) {
  if (!error) return null;
  return (
    <p style={{ fontSize: "12px", color: "var(--error)", marginTop: "4px" }}>
      {error}
    </p>
  );
}
