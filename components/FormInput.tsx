interface FormInputProps {
  label: string;
  value: string;
  placeholder: string;
  error?: string;
  onChange: (value: string) => void;
}

export default function FormInput({
  label,
  value,
  placeholder,
  error,
  onChange,
}: FormInputProps) {
  return (
    <div style={{ marginBottom: "16px" }}>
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
        {label}
      </p>
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{
          width: "100%",
          background: "rgba(255,255,255,0.9)",
          border: "1px solid var(--border)",
          borderRadius: "12px",
          padding: "12px 16px",
          fontSize: "14px",
          color: "var(--text-primary)",
          outline: "none",
          transition: "border-color 0.2s ease, box-shadow 0.2s ease",
        }}
        onFocus={(e) => {
          e.currentTarget.style.borderColor = "var(--primary)";
          e.currentTarget.style.boxShadow =
            "0 0 0 3px rgba(124,58,237,0.15)";
        }}
        onBlur={(e) => {
          e.currentTarget.style.borderColor = "var(--border)";
          e.currentTarget.style.boxShadow = "none";
        }}
      />
      {error ? (
        <p
          style={{
            fontSize: "12px",
            color: "var(--error)",
            marginTop: "4px",
          }}
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}
