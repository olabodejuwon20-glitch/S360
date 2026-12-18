"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { currentAccess } from "@/lib/auth/access";
import { sessionClient } from "@/lib/auth/client";

const uuid = z.uuid();
const classInput = z.object({
  organizationId: uuid,
  name: z.string().trim().min(1).max(100),
});
const lessonInput = z.object({
  organizationId: uuid,
  classId: uuid,
  title: z.string().trim().min(1).max(140),
  biblePassage: z.string().trim().max(180),
  body: z.string().trim().min(1).max(5000),
  lessonDate: z.iso.date(),
});
const joinInput = z.object({
  organizationId: uuid,
  code: z.string().trim().toUpperCase().regex(/^[A-Z0-9]{8}$/),
});

function inputs(form: FormData) {
  return Object.fromEntries(form.entries());
}

function workspacePath(role: "student" | "teacher", organizationId: string) {
  return `/workspace/${role}?organization=${encodeURIComponent(organizationId)}`;
}

export async function createClass(form: FormData) {
  const parsed = classInput.safeParse(inputs(form));
  if (!parsed.success) redirect("/session");

  const { user, memberships } = await currentAccess();
  if (!memberships.some((membership) => membership.organization_id === parsed.data.organizationId && membership.role === "teacher")) redirect("/session");

  const db = sessionClient(await cookies(), () => {});
  const { data: created, error } = await db
    .from("s360_classes")
    .insert({ organization_id: parsed.data.organizationId, name: parsed.data.name, created_by: user.id })
    .select("id")
    .single();
  if (error || !created) redirect(workspacePath("teacher", parsed.data.organizationId));

  const { error: assignmentError } = await db
    .from("s360_teacher_classes")
    .insert({ class_id: created.id, teacher_id: user.id });
  if (assignmentError) redirect(workspacePath("teacher", parsed.data.organizationId));

  redirect(workspacePath("teacher", parsed.data.organizationId));
}

export async function createLesson(form: FormData) {
  const parsed = lessonInput.safeParse(inputs(form));
  if (!parsed.success) redirect("/session");

  const { user, memberships } = await currentAccess();
  if (!memberships.some((membership) => membership.organization_id === parsed.data.organizationId && membership.role === "teacher")) redirect("/session");

  const db = sessionClient(await cookies(), () => {});
  const { data: assignment } = await db
    .from("s360_teacher_classes")
    .select("class_id")
    .eq("class_id", parsed.data.classId)
    .eq("teacher_id", user.id)
    .maybeSingle();
  if (!assignment) redirect(workspacePath("teacher", parsed.data.organizationId));

  const { error } = await db.from("s360_lessons").insert({
    class_id: parsed.data.classId,
    title: parsed.data.title,
    bible_passage: parsed.data.biblePassage || null,
    body: parsed.data.body,
    lesson_date: parsed.data.lessonDate,
    published_at: new Date().toISOString(),
    created_by: user.id,
  });
  if (error) redirect(workspacePath("teacher", parsed.data.organizationId));

  redirect(workspacePath("teacher", parsed.data.organizationId));
}

export async function joinClass(form: FormData) {
  const parsed = joinInput.safeParse(inputs(form));
  if (!parsed.success) redirect("/session");

  const { memberships } = await currentAccess();
  if (!memberships.some((membership) => membership.organization_id === parsed.data.organizationId && membership.role === "student")) redirect("/session");

  const db = sessionClient(await cookies(), () => {});
  const { error } = await db.rpc("s360_join_class", { code: parsed.data.code });
  if (error) redirect(workspacePath("student", parsed.data.organizationId));

  redirect(workspacePath("student", parsed.data.organizationId));
}
