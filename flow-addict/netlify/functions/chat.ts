import type { Config, Context } from "@netlify/functions";
import { eq, and, gt, desc, like } from "drizzle-orm";
import { db } from "../../db/index.js";
import { messages, students } from "../../db/schema.js";
import { getAuthUser } from "./lib/auth.js";

const PROFANITY = [
  'merde','putain','connard','connasse','salope','enculé','enculée','fdp','ntm','tg',
  'fuck','shit','bitch','asshole','bastard','cunt','whore','slut',
  'cul','bite','couille','couilles','niquer','nique','baiser','con','conne',
  'pute','bordel','va te faire','ferme ta gueule','ta gueule',
];

function containsProfanity(text: string): boolean {
  const normalized = text.toLowerCase().replace(/[0@]/g, 'o').replace(/[1!]/g, 'i').replace(/3/g, 'e');
  return PROFANITY.some(w => normalized.includes(w));
}

async function getStudentId(email: string): Promise<number | null> {
  const [me] = await db.select({ id: students.id }).from(students).where(eq(students.email, email));
  return me?.id ?? null;
}

export default async (req: Request, context: Context) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204 });

  let user: Record<string, unknown>;
  try {
    user = getAuthUser(req);
  } catch {
    return Response.json({ error: "Non autorisé." }, { status: 401 });
  }

  const url = new URL(req.url);
  const channelParam = context.params?.channel;

  // GET /api/chat/channels — admin: liste des canaux privés avec dernier message
  if (req.method === "GET" && channelParam === "channels") {
    if (user.role !== "admin") return Response.json({ error: "Accès refusé." }, { status: 403 });
    const privateMessages = await db
      .select()
      .from(messages)
      .where(like(messages.channel, "private_%"))
      .orderBy(desc(messages.createdAt));

    // Dédoublonner par channel et garder le dernier message
    const seen = new Map<string, typeof privateMessages[0]>();
    for (const m of privateMessages) {
      if (!seen.has(m.channel)) seen.set(m.channel, m);
    }
    return Response.json(Array.from(seen.values()));
  }

  // GET /api/chat?channel=public&since=ISO
  if (req.method === "GET") {
    const channel = url.searchParams.get("channel") || "public";
    const since = url.searchParams.get("since");

    // Vérifier accès au canal privé
    if (channel.startsWith("private_")) {
      const studentId = parseInt(channel.replace("private_", ""));
      if (user.role !== "admin") {
        const myId = await getStudentId(user.email as string);
        if (!myId || myId !== studentId) return Response.json({ error: "Accès refusé." }, { status: 403 });
      }
    }

    const conditions = [eq(messages.channel, channel)];
    if (since) conditions.push(gt(messages.createdAt, new Date(since)));

    const rows = await db
      .select()
      .from(messages)
      .where(and(...conditions))
      .orderBy(messages.createdAt)
      .limit(100);

    return Response.json(rows);
  }

  // POST /api/chat { channel, content }
  if (req.method === "POST") {
    let body: { channel?: string; content?: string };
    try {
      body = await req.json();
    } catch {
      return Response.json({ error: "Corps invalide." }, { status: 400 });
    }

    const content = (body.content || "").trim();
    if (!content) return Response.json({ error: "Message vide." }, { status: 400 });
    if (content.length > 1000) return Response.json({ error: "Message trop long (max 1000 caractères)." }, { status: 400 });
    if (containsProfanity(content)) {
      return Response.json({ error: "Message refusé : contenu inapproprié détecté." }, { status: 400 });
    }

    const channel = body.channel || "public";

    // Vérifier accès au canal privé
    if (channel.startsWith("private_")) {
      const studentId = parseInt(channel.replace("private_", ""));
      if (user.role !== "admin") {
        const myId = await getStudentId(user.email as string);
        if (!myId || myId !== studentId) return Response.json({ error: "Accès refusé." }, { status: 403 });
      }
    }

    let senderName = (user.name as string) || "Inconnu";
    let senderId: number | null = null;

    if (user.role !== "admin") {
      const myId = await getStudentId(user.email as string);
      if (myId) senderId = myId;
      const [me] = await db.select({ name: students.name }).from(students).where(eq(students.email, user.email as string));
      if (me) senderName = me.name;
    }

    const [msg] = await db.insert(messages).values({
      channel,
      senderId,
      senderName,
      senderRole: (user.role as string) || "student",
      content,
    }).returning();

    return Response.json(msg, { status: 201 });
  }

  // DELETE /api/chat/:id — admin seulement
  if (req.method === "DELETE" && channelParam) {
    if (user.role !== "admin") return Response.json({ error: "Accès refusé." }, { status: 403 });
    await db.delete(messages).where(eq(messages.id, parseInt(channelParam)));
    return Response.json({ success: true });
  }

  return new Response("Method not allowed", { status: 405 });
};

export const config: Config = {
  path: ["/api/chat", "/api/chat/:channel"],
};
