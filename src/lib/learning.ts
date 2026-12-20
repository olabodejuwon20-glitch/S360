import { z } from "zod";

export const field = (max: number) => z.string().trim().min(1).max(max);
const uuid = z.uuid();
const draft = { id: uuid.optional(), title: field(140), publish: z.enum(["yes","no"]) };

export const command = z.discriminatedUnion("op", [
  z.object({ op: z.literal("create"), name: field(100) }),
  z.object({ op: z.literal("join"), code: z.string().trim().toUpperCase().regex(/^[0-9A-F]{8}$/) }),
  z.object({ op: z.literal("lesson"), ...draft, classId: uuid, passage: z.string().trim().max(180), body: field(5000), date: z.iso.date() }),
  z.object({ op: z.literal("activity"), ...draft, lessonId: uuid, question: field(5000), date: z.iso.date(),
    choices: z.array(field(240)).min(2).max(4), correct: z.string().regex(/^[0-3]$/).transform(Number) }),
  z.object({ op: z.literal("submit"), activityId: uuid, choice: z.string().regex(/^[0-3]$/) }),
  z.object({ op: z.literal("practice"), lessonId: uuid, answers: z.record(uuid, z.string().regex(/^[0-3]$/)) }),
]);

export function lagosDate(now = new Date()) {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Africa/Lagos" }).format(now);
}

export function closingSunday(date: string) {
  const end = new Date(date);
  end.setUTCDate(end.getUTCDate() + (7 - end.getUTCDay()) % 7);
  return end.toISOString().slice(0, 10);
}

export function prettyDate(date: string) {
  return new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeZone: "Africa/Lagos" }).format(new Date(date));
}
