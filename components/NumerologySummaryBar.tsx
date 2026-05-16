import type { GroupNumerology } from "@/types";

interface NumerologySummaryBarProps {
  groupNumerology: GroupNumerology;
}

function StatItem({ value, label }: { value: string | number; label: string }) {
  return (
    <div className="flex flex-col items-center" style={{ gap: "2px" }}>
      <span className="gradient-text text-xl font-bold font-display">
        {value}
      </span>
      <span
        className="tracking-wide"
        style={{ fontSize: "10px", color: "var(--text-muted)" }}
      >
        {label}
      </span>
    </div>
  );
}

function Divider() {
  return (
    <div
      className="hidden md:block"
      style={{
        width: "1px",
        height: "32px",
        background: "var(--border)",
      }}
    />
  );
}

export default function NumerologySummaryBar({
  groupNumerology,
}: NumerologySummaryBarProps) {
  const { individualResults, groupNumber, groupMeaning, groupEnergy } =
    groupNumerology;
  const founderCount = individualResults.length;

  return (
    <div
      className="summary-bar glass rounded-2xl flex flex-wrap items-center justify-center mt-4 px-4 py-3 gap-4 md:px-8 md:py-4 md:gap-10"
      style={{ borderRadius: "16px" }}
    >
      <StatItem value={groupNumber} label="✦ Group Number" />
      <Divider />
      <StatItem
        value={founderCount === 1 ? "1" : String(founderCount)}
        label="⊙ Founders"
      />
      <Divider />
      <StatItem value={groupEnergy} label="✧ Energy Type" />

      {founderCount > 1 ? (
        <>
          <Divider />
          <div className="flex flex-wrap items-center gap-2">
            {individualResults.map((founder) => (
              <span
                key={founder.founderId}
                className="glass rounded-full px-4 py-3"
                style={{
                  fontSize: "11px",
                  color: "var(--text-muted)",
                }}
              >
                {founder.founderName} · {founder.lifePathNumber}
              </span>
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}
