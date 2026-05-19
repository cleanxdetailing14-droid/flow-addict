import { getStore } from "@netlify/blobs";

export default async (request: Request) => {
  const url = new URL(request.url);
  const key = url.pathname.slice("/api/files/".length);

  if (!key) return new Response("Not found", { status: 404 });

  const store = getStore("cours-files");

  try {
    const result = await store.getWithMetadata(key, { type: "stream" });
    if (!result || !result.data) {
      return new Response("Fichier introuvable.", { status: 404 });
    }

    const contentType =
      (result.metadata?.contentType as string) || "application/octet-stream";

    return new Response(result.data as ReadableStream, {
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=31536000, immutable",
        "Access-Control-Allow-Origin": "*",
      },
    });
  } catch {
    return new Response("Erreur lors du chargement du fichier.", { status: 500 });
  }
};

export const config = { path: "/api/files/*" };
