-- Champs vérification email sur les élèves (défaut true pour ne pas bloquer les comptes existants)
ALTER TABLE "students" ADD COLUMN "verified" boolean NOT NULL DEFAULT true;
ALTER TABLE "students" ADD COLUMN "verification_code" text;
ALTER TABLE "students" ADD COLUMN "code_expires_at" timestamp;

-- Table messages (chat public + privés)
CREATE TABLE "messages" (
  "id" serial PRIMARY KEY,
  "channel" text NOT NULL DEFAULT 'public',
  "sender_id" integer,
  "sender_name" text NOT NULL,
  "sender_role" text NOT NULL DEFAULT 'student',
  "content" text NOT NULL,
  "created_at" timestamp DEFAULT now()
);

CREATE INDEX "messages_channel_idx" ON "messages"("channel");
CREATE INDEX "messages_created_at_idx" ON "messages"("created_at");
