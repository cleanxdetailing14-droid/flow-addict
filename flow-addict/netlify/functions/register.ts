import type { Config } from "@netlify/functions";
import { db } from "../../db/index.js";
import { students } from "../../db/schema.js";
import { eq } from "drizzle-orm";
import { hashPassword } from "./lib/auth.js";

function generateCode(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

async function sendVerificationEmail(email: string, name: string, code: string): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return false;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "FL0W.addict <noreply@resend.dev>",
        to: [email],
        subject: "Vérifie ton compte FL0W.addict",
        html: `
          <div style="font-family:Arial,sans-serif;max-width:480px;margin:0 auto;background:#080808;color:#ede8e0;padding:40px;border-radius:12px">
            <div style="text-align:center;margin-bottom:32px">
              <div style="font-size:32px;font-weight:300;letter-spacing:6px;color:#c9a84c">FL0W.</div>
              <div style="font-size:10px;letter-spacing:4px;color:#484440;margin-top:4px">ADDICT</div>
            </div>
            <h2 style="font-weight:300;font-size:22px;margin-bottom:12px">Bonjour ${name} 👋</h2>
            <p style="color:#8a8278;font-size:14px;line-height:1.6;margin-bottom:24px">
              Pour activer ton compte FL0W.addict, saisis ce code de vérification dans l'application :
            </p>
            <div style="background:#1f1f1f;border:1px solid rgba(201,168,76,0.2);border-radius:10px;padding:24px;text-align:center;margin-bottom:24px">
              <div style="font-size:36px;font-weight:700;letter-spacing:10px;color:#c9a84c">${code}</div>
              <div style="font-size:12px;color:#484440;margin-top:8px">Valable 24 heures</div>
            </div>
            <p style="color:#484440;font-size:12px">Si tu n'es pas à l'origine de cette inscription, ignore cet email.</p>
          </div>
        `,
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export default async (req: Request) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204 });
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405 });

  let body: { name?: string; email?: string; password?: string };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Corps invalide." }, { status: 400 });
  }

  const name = (body.name || "").trim();
  const email = (body.email || "").trim().toLowerCase();
  const password = body.password || "";

  if (!name || !email || !password) {
    return Response.json({ error: "Tous les champs sont requis." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: "Email invalide." }, { status: 400 });
  }
  if (password.length < 6) {
    return Response.json({ error: "Mot de passe trop court (6 caractères min)." }, { status: 400 });
  }

  const existing = await db.select().from(students).where(eq(students.email, email));
  if (existing.length > 0) {
    return Response.json({ error: "Un compte existe déjà avec cet email." }, { status: 409 });
  }

  const initials = name.split(" ").map((w: string) => w[0]).join("").toUpperCase().slice(0, 2);
  const hashed = hashPassword(password);

  const hasResend = !!process.env.RESEND_API_KEY;
  const code = generateCode();
  const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24h

  await db.insert(students).values({
    name,
    email,
    pwd: hashed,
    initials,
    offer: "Formation Starter",
    status: "attente",
    verified: !hasResend, // auto-vérifié si pas de Resend configuré
    verificationCode: hasResend ? code : null,
    codeExpiresAt: hasResend ? expiresAt : null,
  });

  let verificationSent = false;
  if (hasResend) {
    verificationSent = await sendVerificationEmail(email, name, code);
  }

  return Response.json({ success: true, verificationSent }, { status: 201 });
};

export const config: Config = {
  path: "/api/register",
};
