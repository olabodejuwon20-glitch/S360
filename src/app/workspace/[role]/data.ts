import "server-only";
import { z } from "zod";
import type { currentAccess } from "@/lib/auth/access";
import { lagosDate } from "@/lib/learning";

type Access = Awaited<ReturnType<typeof currentAccess>>;
const codes = z.array(z.object({
  id: z.uuid(), code: z.string(), keys: z.record(z.string(), z.number()).nullable()
}));

export async function loadLearning({ db, user }: Access, org: string, teaching: boolean) {
  const assigned = teaching
    ? await db.from("s360_teacher_classes").select("class_id").eq("teacher_id", user.id)
    : await db.from("s360_student_classes").select("class_id").eq("student_id", user.id);
  if (assigned.error) throw new Error("Unable to load assignments");
  const ids = assigned.data.map(row => row.class_id);
  const classes = ids.length ? await db.from("s360_classes").select("id,name")
    .eq("organization_id", org).in("id", ids).order("created_at", { ascending: false }) : { data: [], error: null };
  if (classes.error) throw new Error("Unable to load classes");
  const selected = classes.data.map(c => c.id);
  const today = lagosDate();
  let lessonsQuery = db.from("s360_lessons").select("*").in("class_id", selected)
    .order("lesson_date", { ascending: false }).order("created_at", { ascending: false });
  if (!teaching) lessonsQuery = lessonsQuery.not("published_at", "is", null);
  const [lessonRows, teacherInfo] = await Promise.all([
    selected.length ? lessonsQuery : { data: [], error: null },
    teaching ? db.rpc("s360_teacher_info", { org }) : { data: [], error: null },
  ]);
  if (lessonRows.error || teacherInfo.error) throw new Error("Unable to load lessons");
  const lessons = lessonRows.data;
  const lessonIds = lessons.map(l => l.id);
  let activitiesQuery = db.from("s360_activities").select("*").in("lesson_id", lessonIds)
    .order("available_on").order("created_at");
  if (!teaching) activitiesQuery = activitiesQuery.not("published_at","is",null).lte("available_on", today);
  const [activityRows, history] = await Promise.all([
    lessonIds.length ? activitiesQuery : { data: [], error: null },
    !teaching && lessonIds.length ? db.from("s360_practice_results").select("*")
      .eq("student_id",user.id).in("lesson_id",lessonIds).order("completed_at",{ascending:false}) : { data: [], error: null }
  ]);
  if (activityRows.error || history.error) throw new Error("Unable to load activities");
  const activities = activityRows.data;
  const submissions = !teaching && activities.length ? await db.from("s360_activity_submissions")
    .select("*").eq("student_id",user.id).in("activity_id",activities.map(a=>a.id)) : { data: [], error: null };
  if (submissions.error) throw new Error("Unable to load progress");
  return { org, userId: user.id, today, classes: classes.data, lessons, activities,
    codes: codes.parse(teacherInfo.data), submissions: submissions.data, history: history.data };
}

export type Learning = Awaited<ReturnType<typeof loadLearning>>;
