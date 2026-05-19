import type { Config, Context } from "@netlify/functions";
import { eq, and } from "drizzle-orm";
import { db } from "../../db/index.js";
import { courseProgress, students } from "../../db/schema.js";
import { getAuthUser } from "./lib/auth.js";

export default async (req: Request, context: Context) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204 });

  let user: Record<string, unknown>;
  try {
    user = getAuthUser(req);
  } catch {
    return Response.json({ error: "Non autorisé." }, { status: 401 });
  }

  const studentIdParam = context.params?.studentId;

  // GET — admin: tout le monde; student: sa propre progression
  if (req.method === "GET") {
    if (user.role === "admin") {
      if (studentIdParam) {
        const rows = await db
          .select()
          .from(courseProgress)
          .where(eq(courseProgress.studentId, parseInt(studentIdParam)));
        return Response.json(rows);
      }
      const rows = await db.select().from(courseProgress);
      return Response.json(rows);
    } else {
      // student: on récupère son id depuis la DB via son email
      const [me] = await db
        .select({ id: students.id })
        .from(students)
        .where(eq(students.email, user.email as string));
      if (!me) return Response.json([]);
      const rows = await db
        .select()
        .from(courseProgress)
        .where(eq(courseProgress.studentId, me.id));
      return Response.json(rows);
    }
  }

  // POST — student: upsert sa progression sur un cours
  if (req.method === "POST") {
    let body: { courseId?: number; status?: string };
    try {
      body = await req.json();
    } catch {
      return Response.json({ error: "Corps invalide." }, { status: 400 });
    }
    if (!body.courseId || !body.status) {
      return Response.json({ error: "courseId et status requis." }, { status: 400 });
    }

    const [me] = await db
      .select({ id: students.id })
      .from(students)
      .where(eq(students.email, user.email as string));
    if (!me) return Response.json({ error: "Compte introuvable." }, { status: 404 });

    const existing = await db
      .select()
      .from(courseProgress)
      .where(
        and(
          eq(courseProgress.studentId, me.id),
          eq(courseProgress.courseId, body.courseId)
        )
      );

    if (existing.length > 0) {
      const updateData: Record<string, unknown> = { status: body.status };
      if (body.status === "completed") updateData.completed_at = new Date();
      await db
        .update(courseProgress)
        .set(updateData)
        .where(
          and(
            eq(courseProgress.studentId, me.id),
            eq(courseProgress.courseId, body.courseId)
          )
        );
    } else {
      await db.insert(courseProgress).values({
        studentId: me.id,
        courseId: body.courseId,
        status: body.status,
        completedAt: body.status === "completed" ? new Date() : null,
      });
    }

    return Response.json({ success: true });
  }

  return new Response("Method not allowed", { status: 405 });
};

export const config: Config = {
  path: ["/api/progress", "/api/progress/student/:studentId"],
};
