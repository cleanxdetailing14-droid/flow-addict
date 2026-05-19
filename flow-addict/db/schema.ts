import { pgTable, serial, text, timestamp, integer } from "drizzle-orm/pg-core";

export const students = pgTable("students", {
  id: serial().primaryKey(),
  name: text().notNull(),
  email: text().notNull().unique(),
  pwd: text().notNull(),
  initials: text().notNull().default(""),
  offer: text().notNull().default("Formation Starter"),
  status: text().notNull().default("paye"),
  paymentType: text("payment_type").notNull().default("mensuel"),
  paymentAmount: text("payment_amount").notNull().default(""),
  createdAt: timestamp("created_at").defaultNow(),
});

export const courses = pgTable("courses", {
  id: serial().primaryKey(),
  titre: text().notNull(),
  type: text().notNull().default("video"),
  duree: text().notNull().default(""),
  offre: text().notNull().default("all"),
  description: text().notNull().default(""),
  statut: text().notNull().default("publie"),
  fileUrl: text("file_url").notNull().default(""),
  createdAt: timestamp("created_at").defaultNow(),
});

export const courseProgress = pgTable("course_progress", {
  id: serial().primaryKey(),
  studentId: integer("student_id").notNull(),
  courseId: integer("course_id").notNull(),
  status: text().notNull().default("in_progress"), // in_progress | completed
  startedAt: timestamp("started_at").defaultNow(),
  completedAt: timestamp("completed_at"),
});
