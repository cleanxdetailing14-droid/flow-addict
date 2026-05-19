import type { Config } from "@netlify/functions";
import { db } from "../../db/index.js";
import { students } from "../../db/schema.js";
import { eq } from "drizzle-orm";
import { hashPassword } from "./lib/auth.js";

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

  await db.insert(students).values({
    name,
    email,
    pwd: hashed,
    initials,
    offer: "Formation Starter",
    status: "attente",
  });

  return Response.json({ success: true }, { status: 201 });
};

export const config: Config = {
  path: "/api/register",
};
