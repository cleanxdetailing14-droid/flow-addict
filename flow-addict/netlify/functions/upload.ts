import type { Config } from "@netlify/functions";
import { getStore } from "@netlify/blobs";
import { getAuthUser } from "./lib/auth.js";

const ALLOWED_TYPES = [
  "video/mp4", "video/webm", "video/ogg", "video/quicktime",
  "application/pdf",
  "image/jpeg", "image/png", "image/gif", "image/webp",
  "audio/mpeg", "audio/ogg", "audio/wav", "audio/mp4",
];

const MAX_SIZE = 200 * 1024 * 1024; // 200 Mo

export default async (req: Request) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204 });
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405 });

  let user: Record<string, unknown>;
  try {
    user = getAuthUser(req);
  } catch {
    return Response.json({ error: "Non autorisé." }, { status: 401 });
  }
  if (user.role !== "admin") {
    return Response.json({ error: "Accès refusé." }, { status: 403 });
  }

  let formData: FormData;
  try {
    formData = await req.formData();
  } catch {
    return Response.json({ error: "Format invalide." }, { status: 400 });
  }

  const file = formData.get("file") as File | null;
  if (!file || !file.name) {
    return Response.json({ error: "Aucun fichier fourni." }, { status: 400 });
  }
  if (!ALLOWED_TYPES.includes(file.type)) {
    return Response.json({ error: "Type de fichier non supporté." }, { status: 400 });
  }
  if (file.size > MAX_SIZE) {
    return Response.json({ error: "Fichier trop volumineux (max 200 Mo)." }, { status: 400 });
  }

  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
  const key = `${Date.now()}-${Math.random().toString(36).slice(2)}-${safeName}`;
  const store = getStore("cours-files");

  const buffer = await file.arrayBuffer();
  await store.set(key, buffer, {
    metadata: { contentType: file.type, originalName: file.name },
  });

  return Response.json({ url: `/api/files/${key}` });
};

export const config: Config = {
  path: "/api/upload",
};
