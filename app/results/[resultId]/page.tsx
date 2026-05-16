import Navbar from "@/components/Navbar";
import ResultsClient from "./ResultsClient";
import Link from "next/link";

export default async function ResultsPage({
  params,
}: {
  params: Promise<{ resultId: string }>;
}) {
  const { resultId } = await params;

  return (
    <>
      <Navbar />
      <main style={{ padding:"0 10px"}} className="relative z-1 mx-auto max-w-[900px] px-3 md:px-6 pb-16 mt-24">
        <ResultsClient resultId={resultId} />
      </main>
       <footer
        style={{
          textAlign: "center",
          padding: "32px",
          fontSize: "12px",
          color: "var(--text-muted)",
          borderTop: "1px solid var(--border)",
          marginTop: "34px",
        }}
      >
        <div
          style={{
            marginBottom: "16px",
            display: "flex",
            justifyContent: "center",
            gap: "24px",
          }}
        >
          <Link
            href="/privacy-policy"
            style={{ color: "var(--text-muted)", textDecoration: "none" }}
          >
            Privacy Policy
          </Link>
          <Link
            href="/disclaimer"
            style={{ color: "var(--text-muted)", textDecoration: "none" }}
          >
            Disclaimer
          </Link>
        </div>
        <p>TMGuru · Built with numerology and AI</p>
      </footer>
    </>
  );
}