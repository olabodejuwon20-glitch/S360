import Link from "next/link";
import { notFound } from "next/navigation";
import { cookies } from "next/headers";
import { currentAccess } from "@/lib/auth/access";
import { sessionClient } from "@/lib/auth/client";
import { isRole } from "@/lib/auth/roles";
import { Button } from "@/components/ui/button";
import { createClass, createLesson, joinClass } from "./actions";
import "../workspace.css";

export const dynamic = "force-dynamic";

export default async function Workspace({ params, searchParams }: { params: Promise<{role: string}>; searchParams: Promise<{organization?: string}> }) {
  const { role } = await params;
  if (!isRole(role)) notFound();
  const { organization } = await searchParams;
  const { user, memberships } = await currentAccess();
  const membership = memberships.find((m) => m.organization_id === organization && m.role === role);
  if (!membership) return <main className="workspace-denied"><h1>This workspace is unavailable</h1><p>You do not have an active assignment for this workspace.</p><Link href="/session">Return to your workspaces</Link></main>;
  if (role === "student") return <StudentWorkspace organizationId={membership.organization_id} organization={membership.s360_organizations?.name} />;
  if (role !== "teacher") return <EmptyWorkspace role={role} organization={membership.s360_organizations?.name} />;
  const db = sessionClient(await cookies(), () => {});
  const { data: classes } = await db.from("s360_classes").select("id,name,join_code").eq("organization_id", membership.organization_id).eq("created_by", user.id);
  const { data: lessons } = await db.from("s360_lessons").select("id,title,lesson_date").eq("created_by", user.id).order("lesson_date", { ascending: false });
  return <div className="workspace-shell staff"><header className="workspace-header"><Link className="wordmark" href="/session">Shepherd360</Link><p className="workspace-label">teacher workspace</p><p>{membership.s360_organizations?.name}</p></header><main id="workspace-main" className="workspace-main"><p className="workspace-label">LEARNING</p><h1>Teach your class.</h1><p>Create real learning records. Nothing is prefilled.</p><section className="workspace-card"><h2>Create a class</h2><form action={createClass}><input type="hidden" name="organizationId" value={membership.organization_id}/><label>Class name<input name="name" maxLength={100} required placeholder="Teen class"/></label><Button type="submit">Create class</Button></form></section>{classes?.length ? <section className="workspace-card"><h2>Class join codes</h2><p>Share a code only with students in this church who should join the class.</p><ul className="workspace-list">{classes.map((item: {id: string; name: string; join_code: string}) => <li key={item.id}><strong>{item.name}</strong><code>{item.join_code}</code></li>)}</ul><hr/><h2>Publish a lesson</h2><form action={createLesson}><label>Class<select name="classId" required>{classes.map((item: {id: string; name: string}) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label><label>Lesson title<input name="title" maxLength={140} required/></label><label>Bible passage<input name="biblePassage" maxLength={180}/></label><label>Lesson content<textarea name="body" maxLength={5000} required/></label><label>Date<input name="lessonDate" type="date" required/></label><Button type="submit">Publish lesson</Button></form></section> : null}<section className="workspace-card"><h2>Your lessons</h2>{lessons?.length ? <ul>{lessons.map((lesson: {id: string; title: string; lesson_date: string}) => <li key={lesson.id}><strong>{lesson.title}</strong> - {lesson.lesson_date}</li>)}</ul> : <p>No lessons have been created.</p>}</section><SignOut/></main></div>;
}

function EmptyWorkspace({ role, organization }: { role: "student" | "parent"; organization?: string | null }) {
  const copy = role === "student" ? ["Your next lesson is on its way.", "Your teacher has not published a lesson for your class yet."] : ["No child linked yet", "A verified parent connection is required before learning progress can appear."];
  return <div className="workspace-shell mobile"><header className="workspace-header"><Link className="wordmark" href="/session">Shepherd360</Link><p className="workspace-label">{role} workspace</p><p>{organization}</p></header><main id="workspace-main" className="workspace-main"><p className="workspace-label">NOTHING PUBLISHED YET</p><h1>{copy[0]}</h1><section className="workspace-card"><h2>Getting started</h2><p>{copy[1]}</p><p>No sample records are displayed.</p></section><SignOut/></main></div>;
}
async function StudentWorkspace({ organizationId, organization }: { organizationId: string; organization?: string | null }) {
  const db = sessionClient(await cookies(), () => {});
  const { data: memberships } = await db.from("s360_student_classes").select("class_id");
  const classIds = (memberships ?? []).map((item: { class_id: string }) => item.class_id);
  const { data: lessons } = classIds.length ? await db.from("s360_lessons").select("id,title,bible_passage,body,lesson_date").in("class_id", classIds).not("published_at", "is", null).order("lesson_date", { ascending: false }) : { data: [] };
  return <div className="workspace-shell mobile"><header className="workspace-header"><Link className="wordmark" href="/session">Shepherd360</Link><p className="workspace-label">student workspace</p><p>{organization}</p></header><main id="workspace-main" className="workspace-main"><p className="workspace-label">LEARNING</p><h1>Your learning.</h1>{lessons?.length ? <section className="workspace-card"><h2>Published lessons</h2>{lessons.map((lesson: {id:string;title:string;bible_passage:string|null;body:string;lesson_date:string}) => <article key={lesson.id}><h3>{lesson.title}</h3><p>{lesson.bible_passage}</p><p>{lesson.body}</p><p>{lesson.lesson_date}</p></article>)}</section> : <><section className="workspace-card"><h2>Join your class</h2><p>Ask your teacher for the class code. No content is shown until you join.</p><form action={joinClass}><input type="hidden" name="organizationId" value={organizationId}/><label>Class code<input name="code" maxLength={8} required/></label><Button type="submit">Join class</Button></form></section><section className="workspace-card"><h2>Nothing published yet</h2><p>Your teacher has not published a lesson for your class.</p></section></>}<SignOut/></main></div>;
}
function SignOut() { return <form action="/auth/sign-out" method="post"><Button type="submit">Sign out</Button></form>; }
