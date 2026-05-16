interface FormSectionProps {
  title: string;
  children?: React.ReactNode;
}

export default function FormSection({ title, children }: FormSectionProps) {
  return (
    <div
      style={{
        background: "rgba(255,255,255,0.6)",
        border: "1px solid var(--border)",
        borderRadius: "20px",
        padding: "24px",
        marginBottom: "16px",
      }}
    >
      <p
        style={{
          fontSize: "10px",
          fontWeight: 600,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: "var(--text-muted)",
          borderLeft: "2px solid var(--primary)",
          paddingLeft: "10px",
          marginBottom: children ? "20px" : "0",
        }}
      >
        {title}
      </p>
      {children}
    </div>
  );
}
