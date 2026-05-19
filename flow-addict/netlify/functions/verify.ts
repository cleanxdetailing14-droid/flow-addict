import type { Config } from "@netlify/functions";
import { eq } from "drizzle-orm";
import { db } from "../../db/index.js";
import { students } from "../../db/schema.js";

export default async (req: Request) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204 });
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405 });

  let body: { email?: string; code?: string };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Corps invalide." }, { status: 400 });
  }

  const email = (body.email || "").trim().toLowerCase();
  const code = (body.code || "").trim();

  if (!email || !code) {
    return Response.json({ error: "Email et code requis." }, { status: 400 });
  }

  const [student] = await db.select().from(students).where(eq(students.email, email));
  if (!student) return Response.json({ error: "Compte introuvable." }, { status: 404 });

  if (student.verified) return Response.json({ success: true });

  if (!student.verificationCode || student.verificationCode !== code) {
    return Response.json({ error: "Code incorrect." }, { status: 400 });
  }

  if (student.codeExpiresAt && new Date() > student.codeExpiresAt) {
    return Response.json({ error: "Code expiré. Recommence l'inscription." }, { status: 400 });
  }

  await db
    .update(students)
    .set({ verified: true, verificationCode: null, codeExpiresAt: null })
    .where(eq(students.id, student.id));

  return Response.json({ success: true });
};

export const config: Config = {
  path: "/api/verify",
};
