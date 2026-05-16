"use client";

import Navbar from "@/components/Navbar";
import { useRouter } from "next/navigation";
import Link from "next/link";

const disclaimerSections = [
  {
    title: "General Information",
    body: "TMGuru is a brand name generator that uses numerology and AI to provide creative suggestions based on a three-step form. The information and outputs provided by this tool are for informational and creative purposes only and do not constitute business, legal, or professional advice.",
  },
  {
    title: "No Guarantee of Results",
    body: "AI-generated brand names and numerology outputs may be incomplete, inaccurate, or unsuitable for a specific business. The developer does not guarantee availability, distinctiveness, legal clearance, or commercial fitness of any generated name.",
  },
  {
    title: "Intellectual Property",
    body: "Users are responsible for conducting their own trademark, domain, and intellectual property checks before adopting or registering any generated brand name. Use of this tool does not grant any ownership rights in the generated outputs.",
  },
  {
    title: "Third-Party AI Services",
    body: "This tool uses the Google Gemini API to generate brand name suggestions. The developer is not responsible for the behavior, accuracy, or availability of this third-party service.",
  },
  {
    title: "Limitation of Liability",
    body: "To the fullest extent permitted by applicable law, the developer is not liable for any direct, indirect, incidental, consequential, or special damages arising from or related to the use of this tool or its outputs.",
  },
  {
    title: "Changes to Disclaimer",
    body: "This disclaimer may be updated from time to time. Continued use of the tool after changes are posted constitutes acceptance of the revised disclaimer.",
  },
  {
    title: "Contact",
    body: "For questions, contact: [CONTACT EMAIL PLACEHOLDER]",
  },
];

export default function DisclaimerPage() {
  const router = useRouter();

  return (
    <>
      <Navbar />
      <main
        style={{
          background: "var(--surface)",
          position: "relative",
          zIndex: 1,
          color: "var(--text-primary)",
        }}
      >
        <section
          style={{
            background: "var(--surface)",
            paddingTop: "64px",
            paddingBottom: "12px",
            // borderBottom: "1px solid var(--border)",
          }}
        >
          <div
            style={{
              margin: "0 auto",
              maxWidth: "896px",
              padding: "0 24px",
              display: "flex",
              flexDirection: "column",
              gap: "16px",
            }}
          >
            <button
              onClick={() => router.back()}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                background: "none",
                border: "1px solid var(--border)",
                color: "var(--text-muted)",
                cursor: "pointer",
                fontSize: "14px",
                padding: "4px 14px",
                fontFamily: "inherit",
                alignSelf: "flex-start",
                marginTop: "10px",
                borderRadius: "10px",
              }}
            >
              <span>&larr;</span> Back
            </button>
            <h1 style={{ fontSize: "36px", fontWeight: 700 }}>Disclaimer</h1>
            <p style={{ fontSize: "14px", color: "var(--text-muted)" }}>
              Last updated: 05-05-2026
            </p>
            <p
              style={{
                fontSize: "16px",
                color: "var(--text-muted)",
                maxWidth: "65ch",
                lineHeight: 1.6,
              }}
            >
              This page explains the terms, limitations, and responsibilities
              for using the TMGuru brand name generator.
            </p>
          </div>
        </section>

        <section
          style={{
            margin: "auto auto",
            maxWidth: "95ch",
            padding: "4px 24px",
            background: "var(--surface)",
          }}
        >
          {disclaimerSections.map((section) => (
            <article
              key={section.title}
              style={
                {
                  // borderTop: "1px solid var(--border)",
                  // paddingTop: "40px",
                  // marginTop: "40px",
                }
              }
            >
              <h2
                style={{
                  fontSize: "20px",
                  fontWeight: 600,
                }}
              >
                {section.title}
              </h2>
              <p
                style={{
                  fontSize: "16px",
                  lineHeight: 1.625,
                  maxWidth: "65ch",
                  marginBottom: "16px",
                }}
              >
                {section.body}
              </p>
            </article>
          ))}
        </section>

        <section style={{ background: "var(--surface)", padding: "48px 0" }}>
          <div
            style={{
              margin: "0 auto",
              maxWidth: "768px",
              padding: "0 24px",
              textAlign: "center",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              alignItems: "center",
            }}
          >
            <p style={{ fontSize: "16px", fontWeight: 500 }}>
              Have questions? We are here to help.
            </p>
            <a
              style={{
                color: "var(--primary)",
                fontWeight: 500,
                textDecoration: "underline",
              }}
              href="mailto:[CONTACT EMAIL PLACEHOLDER]"
            >
              [CONTACT EMAIL PLACEHOLDER]
            </a>
          </div>
        </section>
      </main>
      <footer
        style={{
          borderTop: "1px solid var(--border)",
          padding: "32px 0",
          textAlign: "center",
          fontSize: "12px",
          color: "var(--text-muted)",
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
        <p>TMGuru - Built with numerology and AI</p>
      </footer>
    </>
  );
}
