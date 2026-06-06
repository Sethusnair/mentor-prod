import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(1).max(100),
  className: z.string().trim().min(1).max(50),
  syllabus: z.string().trim().min(1).max(50),
  phone: z.string().trim().min(1).max(30),
  email: z.string().trim().email().max(255),
});

const SHEET_ID = "1KHKRtB-jXXu2dSagjhcfgcwcuzoF4o37mT9Ij2Hdakg";
const RANGE = "Sheet1!A:F";

export const submitQuestionBank = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => schema.parse(d))
  .handler(async ({ data }) => {
    const lovableKey = process.env.LOVABLE_API_KEY;
    const sheetsKey = process.env.GOOGLE_SHEETS_API_KEY;
    if (!lovableKey || !sheetsKey) {
      throw new Error("Sheets connector not configured");
    }

    const url = `https://connector-gateway.lovable.dev/google_sheets/v4/spreadsheets/${SHEET_ID}/values/${RANGE}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`;

    const res = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${lovableKey}`,
        "X-Connection-Api-Key": sheetsKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        values: [[
          new Date().toISOString(),
          data.name,
          data.className,
          data.syllabus,
          data.phone,
          data.email,
        ]],
      }),
    });

    if (!res.ok) {
      const text = await res.text();
      console.error("Sheets append failed", res.status, text);
      throw new Error(`Failed to save (${res.status})`);
    }
    return { ok: true };
  });
