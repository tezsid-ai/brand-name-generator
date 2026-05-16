"use client";

import Navbar from "@/components/Navbar";
import { useRouter } from "next/navigation";
import Link from "next/link";

const privacySections = [
  {
    title: "Introduction",
    body: "This Privacy Policy explains how the developer of TMGuru collects, uses, and stores information when users access the TMGuru brand name generator.",
  },
  {
    title: "Information We Collect",
    body: "Information provided through the form includes founder names and birthdates, the business launch date, and business and naming preferences such as industry, target market, brand positioning, language and style preferences, keywords, words to avoid, and competitor brands you like. This tool does not collect email addresses, phone numbers, payment details, or uploaded files, and it does not use analytics or tracking technologies to collect IP address or browser information.",
  },
  {
    title: "How We Use Your Information",
    body: "Submitted information is used to calculate numerology values and generate brand name suggestions. Form inputs are sent to the Google Gemini API to produce AI-generated results, and generated brand names may be checked for domain availability through the GoDaddy API.",
  },
  {
    title: "Data Storage and Retention",
    body: "Generated results and group numerology are stored in a MongoDB database for approximately three hours and then expire automatically. Group numerology includes founder names and derived life path numbers. Full form inputs such as birthdates and the business launch date are used for computation and are not stored in the database. Recent result IDs and timestamps are stored in localStorage for up to three hours to show recent generations.",
  },
  {
    title: "Third-Party Services",
    body: "Google Gemini API is used to generate AI content from your inputs. GoDaddy Domain Availability API is used to check availability for generated brand names. MongoDB is used to store generated results for a short retention period.",
  },
  {
    title: "Cookies and Tracking",
    body: "This tool does not use cookies or tracking technologies.",
  },
  {
    title: "Data Sharing",
    body: "We do not sell, trade, or share your personal data with third parties beyond processing through the services described above to deliver the tool.",
  },
  {
    title: "User Rights",
    body: "Users may request access to or deletion of stored data by contacting the developer. Users in India may have additional rights under the Digital Personal Data Protection Act, 2023.",
  },
  {
    title: "Children's Privacy",
    body: "This tool is not directed to children under 13 and does not knowingly collect personal information from children.",
  },
  {
    title: "Changes to This Policy",
    body: "This policy may be updated from time to time. Continued use of the tool after changes are posted constitutes acceptance of the revised policy.",
  },
  {
    title: "Contact",
    body: "For privacy-related requests, contact: [CONTACT EMAIL PLACEHOLDER]",
  },
];

export default function PrivacyPolicyPage() {
  const router = useRouter();

  return (
    <>
      <Navbar />
      <main
        style={{
          background: "var(--surface)",
          position: "relative",
          zIndex: 1,
          marginTop: "32px",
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
            <h1 style={{ fontSize: "36px", fontWeight: 700 }}>
              Privacy Policy
            </h1>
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
              This page describes how TMGuru collects, uses, and stores
              information related to the brand name generator.
            </p>
            <div
              style={{
                height: "1px",
                width: "100%",
                // background: "var(--border)",
              }}
            />
          </div>
        </section>

        <section
          style={{ margin: "0 auto", maxWidth: "95ch", padding: "4px 24px" }}
        >
          {privacySections.map((section) => (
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
