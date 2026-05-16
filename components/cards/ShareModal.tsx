"use client";

import { useState, useEffect, useCallback } from "react";

interface ShareModalProps {
  shareUrl: string;
  brandName: string;
  brandColor: string;
  onClose: () => void;
}

export default function ShareModal({
  shareUrl,
  brandName,
  brandColor,
  onClose,
}: ShareModalProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* fallback: do nothing */
    }
  };

  const handlePreview = (e: React.MouseEvent) => {
    e.stopPropagation();
    window.open(shareUrl, "_blank");
  };

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose],
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  return (
    <div
      className="share-modal-overlay"
      onClick={(e) => {
        e.stopPropagation();
        onClose();
      }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        background: "rgba(0, 0, 0, 0.55)",
        animation: "shareModalFadeIn 0.25s ease forwards",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          position: "relative",
          width: "100%",
          maxWidth: "380px",
          background: "#fff",
          border: "1px solid rgba(124, 58, 237, 0.3)",
          borderRadius: "20px",
          padding: "28px 24px 24px",
          boxShadow:
            "0 25px 80px rgba(0,0,0,0.6), 0 0 40px rgba(124, 58, 237, 0.15)",
          animation: "shareModalSlideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards",
          fontFamily: "'Poppins', sans-serif",
        }}
      >
        {/* Close Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          style={{
            position: "absolute",
            top: "14px",
            right: "14px",
            background: "rgba(255, 255, 255, 0.06)",
            border: "1px solid rgba(0, 0, 0, 0.4)",
            borderRadius: "10px",
            width: "32px",
            height: "32px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            color: "#000",
            fontSize: "16px",
            transition: "all 0.2s ease",
          }}
          aria-label="Close share modal"
        >
          ✕
        </button>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "20px" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: "44px",
              height: "44px",
              borderRadius: "14px",
              background: "rgba(124, 58, 237, 0.12)",
              border: "1px solid rgba(124, 58, 237, 0.25)",
              marginBottom: "14px",
            }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#7c3aed"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="18" cy="5" r="3" />
              <circle cx="6" cy="12" r="3" />
              <circle cx="18" cy="19" r="3" />
              <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
              <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
            </svg>
          </div>
          <p
            style={{
              fontSize: "16px",
              fontWeight: 700,
              color: "#000",
              margin: 0,
              fontFamily: "'Poppins', sans-serif",
            }}
          >
            Share{" "}
            <span style={{ color: brandColor }}>{brandName}</span>
          </p>
          <p
            style={{
              fontSize: "11px",
              color: "#000",
              marginTop: "4px",
              fontFamily: "'Poppins', sans-serif",
            }}
          >
            Anyone with the link can view this brand card
          </p>
        </div>

        {/* URL Preview */}
        <div
          style={{
            background: "rgba(255, 255, 255, 0.04)",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            borderRadius: "12px",
            padding: "10px 14px",
            marginBottom: "18px",
            overflow: "hidden",
          }}
        >
          <p
            style={{
              fontSize: "10px",
              fontWeight: 600,
              color: "black",
              textTransform: "uppercase",
              letterSpacing: "0.12em",
              margin: "0 0 6px 0",
              fontFamily: "'Poppins', sans-serif",
            }}
          >
            Share Link
          </p>
          <p
            style={{
              fontSize: "11px",
              color: "black",
              margin: 0,
              wordBreak: "break-all",
              fontFamily: "monospace",
              lineHeight: 1.5,
            }}
          >
            {shareUrl}
          </p>
        </div>

        {/* Actions */}
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {/* Preview Button */}
          <button
            onClick={handlePreview}
            style={{
              width: "100%",
              height: "44px",
              borderRadius: "14px",
              border: "1px solid rgba(124, 58, 237, 0.25)",
              background: "rgba(124, 58, 237, 0.08)",
              color: "#000",
              fontSize: "13px",
              fontWeight: 600,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              transition: "all 0.2s ease",
              fontFamily: "'Poppins', sans-serif",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(124, 58, 237, 0.16)";
              e.currentTarget.style.borderColor = "rgba(124, 58, 237, 0.45)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(124, 58, 237, 0.08)";
              e.currentTarget.style.borderColor = "rgba(124, 58, 237, 0.25)";
            }}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
            Preview
          </button>

          {/* Copy Link Button */}
          <button
            onClick={handleCopy}
            style={{
              width: "100%",
              height: "44px",
              borderRadius: "14px",
              border: "none",
              background: copied
                ? "linear-gradient(135deg, #22c55e 0%, #16a34a 100%)"
                : "linear-gradient(135deg, #7c3aed 0%, #ec4899 100%)",
              color: "#fff",
              fontSize: "13px",
              fontWeight: 700,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              transition: "all 0.25s ease",
              letterSpacing: "0.05em",
              textTransform: "uppercase",
              fontFamily: "'Poppins', sans-serif",
              boxShadow: copied
                ? "0 4px 20px rgba(34, 197, 94, 0.3)"
                : "0 4px 20px rgba(124, 58, 237, 0.3)",
            }}
          >
            {copied ? (
              <>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Copied!
              </>
            ) : (
              <>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
                Copy Link
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
