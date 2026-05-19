ALTER TABLE "students" ADD COLUMN "payment_type" text DEFAULT 'mensuel' NOT NULL;
ALTER TABLE "students" ADD COLUMN "payment_amount" text DEFAULT '' NOT NULL;

CREATE TABLE "course_progress" (
  "id" serial PRIMARY KEY,
  "student_id" integer NOT NULL,
  "course_id" integer NOT NULL,
  "status" text DEFAULT 'in_progress' NOT NULL,
  "started_at" timestamp DEFAULT now(),
  "completed_at" timestamp
);

CREATE UNIQUE INDEX "course_progress_student_course" ON "course_progress"("student_id", "course_id");
