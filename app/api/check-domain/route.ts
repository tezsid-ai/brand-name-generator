import { NextRequest, NextResponse } from "next/server";
import type { DomainResult } from "@/types";

const GODADDY_OTE_URL = "https://api.ote-godaddy.com/v1/domains/available";
const GODADDY_PROD_URL = "https://api.godaddy.com/v1/domains/available";

// Use OTE if key starts with known test prefix, else production
const isOTE =
  (process.env.GODADDY_API_KEY ?? "").startsWith("3mM") ||
  (process.env.GODADDY_API_KEY ?? "").length < 20;
const GODADDY_API_URL = isOTE ? GODADDY_OTE_URL : GODADDY_PROD_URL;
const TLDS = [".com", ".io", ".ai", ".co"];

export async function POST(req: NextRequest): Promise<NextResponse> {
  try {
    const { brandName } = await req.json();

    if (!brandName || typeof brandName !== "string") {
      return NextResponse.json(
        { error: "brandName required" },
        { status: 400 },
      );
    }

    const apiKey = process.env.GODADDY_API_KEY;
    const apiSecret = process.env.GODADDY_API_SECRET;

    if (!apiKey || !apiSecret) {
      return NextResponse.json(
        { error: "GoDaddy keys not configured" },
        { status: 500 },
      );
    }

    const cleanName = brandName.toLowerCase().replace(/[^a-z0-9]/g, "");
    const results = await Promise.allSettled(
      TLDS.map(async (tld): Promise<DomainResult> => {
        const domain = `${cleanName}${tld}`;
        const res = await fetch(`${GODADDY_API_URL}?domain=${domain}`, {
          headers: {
            Authorization: `sso-key ${apiKey}:${apiSecret}`,
            Accept: "application/json",
          },
        });

        console.log("GoDaddy URL used:", `${GODADDY_API_URL}?domain=${domain}`);
        console.log("GoDaddy response status:", res.status);
        const responseText = await res.text();
        console.log("GoDaddy raw response:", responseText);

        if (!res.ok) {
          return { tld, available: false };
        }

        const data = JSON.parse(responseText);
        return {
          tld,
          available: data.available === true,
          price: data.price
            ? `₹${Math.round((data.price / 1000000) * 83).toLocaleString("en-IN")}/yr`
            : undefined,
        };
      }),
    );

    const domains: DomainResult[] = results.map((result, index) =>
      result.status === "fulfilled"
        ? result.value
        : { tld: TLDS[index], available: false },
    );

    return NextResponse.json({ domains });
  } catch (error) {
    console.error("Domain check error:", error);
    return NextResponse.json({ error: "Domain check failed" }, { status: 500 });
  }
}
