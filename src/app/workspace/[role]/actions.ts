"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { currentAccess } from "@/lib/auth/access";
import { appConfig } from "@/lib/env";
import { command, lagosDate } from "@/lib/learning";

const denied = { ok: false, message: "Your access has changed. Sign in again." };

export async function save(org: string, form: FormData) {
  if ((await headers()).get("origin") !== appConfig().APP_ORIGIN || !z.uuid().safeParse(org).success) return denied;
  const answers = Array.from(form.entries()).filter(([key]) => key.startsWith("answer:"))
    .map(([key, value]) => [key.slice(7), value]);
  const options = form.getAll("choiceText");
  if (options[2] === "" && options[3]) return { ok: false, message: "Fill choice C before choice D." };
  const input = command.safeParse({
    ...Object.fromEntries(form),
    choices: options.filter(value => value !== ""),
    answers: Object.fromEntries(answers),
  });
  if (!input.success) return { ok: false, message: "Check all required fields and try again." };
  const data = input.data;
  const role = ["lesson", "activity", "create"].includes(data.op) ? "teacher" : "student";
  const { db, memberships } = await currentAccess();
  if (!memberships.some(m => m.organization_id === org && m.role === role)) return denied;
  if (data.op === "activity") {
    if (data.correct >= data.choices.length || new Set(data.choices.map(c => c.toLowerCase())).size !== data.choices.length)
      return { ok: false, message: "Enter different choices and select an answer you filled in." };
    if (data.publish === "yes") {
      const end = new Date(data.date);
      end.setUTCDate(end.getUTCDate() + (7 - end.getUTCDay()) % 7);
      if (end.toISOString().slice(0,10) < lagosDate()) return { ok: false, message: "Choose a day in an open week." };
    }
  }
  const { error, data: id } = await db.rpc("s360_learning", { org, payload: data });
  if (error || !id) {
    const message = data.op === "join" ? "Check the code with your teacher and try again."
      : error?.code === "23505" && data.op === "submit" ? "Already submitted. Refresh to see your result."
      : data.op === "submit" || data.op === "practice" ? "We couldn’t confirm your answer. Check the deadline or refresh for updates."
      : "We couldn’t confirm the save. Check the class and connection, then refresh before retrying.";
    return { ok: false, message };
  }
  revalidatePath("/workspace/" + role);
  const message = data.op === "create" ? "Class created. Your join code is ready."
    : data.op === "join" ? "You are in the class."
    : data.op === "submit" ? "Activity completed."
    : data.op === "practice" ? "Practice scored."
    : data.publish === "no" ? "Draft saved."
    : data.op === "lesson" ? "Lesson published." : "Activity published.";
  return { ok: true, message };
}
