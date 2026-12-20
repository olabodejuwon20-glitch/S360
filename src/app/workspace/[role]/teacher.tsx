import { brand } from "@/brand/config";
import { lagosDate, prettyDate } from "@/lib/learning";
import type { Tables } from "@/types/database.generated";
import type { Learning } from "./data";
import { LearningForm } from "./form";
import { SignOut } from "./sign-out";

function LessonEditor({ data, lesson }: { data: Learning; lesson?: Tables<"s360_lessons"> }) {
  return <LearningForm org={data.org} op="lesson" label="Publish lesson" editing={!!lesson}>
    {lesson && <input type="hidden" name="id" value={lesson.id} />}
    <label>Class
      <select name="classId" defaultValue={lesson?.class_id} required>
        {data.classes.filter(c => !lesson || c.id === lesson.class_id).map(c =>
          <option key={c.id} value={c.id}>{c.name}</option>)}
      </select>
    </label>
    <label>Lesson title<input name="title" defaultValue={lesson?.title} maxLength={140} required /></label>
    <label>Bible passage (optional)<input name="passage" defaultValue={lesson?.bible_passage ?? ""} maxLength={180} /></label>
    <label>Lesson content<textarea name="body" defaultValue={lesson?.body} maxLength={5000} required /></label>
    <label>Lesson date<input name="date" type="date" defaultValue={lesson?.lesson_date ?? data.today} required /></label>
    <p>Publishing makes this lesson visible to its class immediately and locks the text.</p>
  </LearningForm>;
}

function ActivityEditor({ data, lesson, item }: {
  data: Learning; lesson: Tables<"s360_lessons">; item?: Tables<"s360_activities">;
}) {
  const keys = data.codes.find(c => c.id === lesson.class_id)?.keys;
  return <LearningForm org={data.org} op="activity" label="Publish activity" draftOnly={!lesson.published_at} editing={!!item}>
    <input type="hidden" name="lessonId" value={lesson.id} />
    {item && <input type="hidden" name="id" value={item.id} />}
    <label>Activity title<input name="title" defaultValue={item?.title} maxLength={140} required /></label>
    <label>Question<textarea name="question" defaultValue={item?.instructions} maxLength={5000} required /></label>
    {["A","B","C","D"].map((letter, i) =>
      <label key={letter}>Choice {letter}{i > 1 ? " (optional)" : ""}
        <input name="choiceText" defaultValue={item?.choices?.[i]} maxLength={240} required={i < 2} />
      </label>)}
    <label>Correct answer
      <select name="correct" defaultValue={item ? keys?.[item.id] : ""} required>
        <option value="" disabled>Choose the correct letter</option>
        {["A","B","C","D"].map((letter,i) => <option key={letter} value={i}>{letter}</option>)}
      </select>
    </label>
    <label>Opens on<input type="date" name="date" defaultValue={item?.available_on ?? lagosDate()} required /></label>
    <p>Students can answer once through Sunday night, Lagos time. Published questions are locked.</p>
  </LearningForm>;
}

export function Teacher({ data, organization }: { data: Learning; organization: string }) {
  return <div className="workspace-shell staff">
    <header className="workspace-header">
      <span className="wordmark">{brand.name}</span><p className="workspace-label">Teacher workspace</p>
      <p>{organization}</p>
    </header>
    <nav className="workspace-nav" aria-label="Teacher">
      <a href="#classes">Classes</a><a href="#new">New lesson</a><a href="#lessons">Lessons</a>
    </nav>
    <main className="workspace-main" id="workspace-main">
      <h1>Teach your class</h1>
      <section id="classes" className="workspace-card">
        <h2>My classes</h2>
        {data.classes.length > 0 && <>
          <p>Share each code privately with the students in that class.</p>
          <ul className="workspace-list">{data.classes.map(c =>
            <li key={c.id}><strong>{c.name}</strong><code>{data.codes.find(row => row.id === c.id)?.code}</code></li>)}</ul>
        </>}
        <LearningForm org={data.org} op="create" label="Create class">
          <label>Class name<input name="name" maxLength={100} required /></label>
        </LearningForm>
      </section>
      <section id="new" className="workspace-card">
        <h2>New lesson</h2>
        {data.classes.length ? <LessonEditor data={data} /> : <p>Create your first class to prepare a lesson.</p>}
      </section>
      <h2 id="lessons">Class lessons</h2>
      {!data.lessons.length && <p>No lessons yet. Save a draft to start planning the week.</p>}
      {data.lessons.map(lesson =>
        <article key={lesson.id} className="workspace-card">
          <p className="workspace-label">{lesson.published_at ? "Published" : "Draft"} · {prettyDate(lesson.lesson_date)}</p>
          <h2>{lesson.title}</h2>
          <p>{data.classes.find(c => c.id === lesson.class_id)?.name}</p>
          {!lesson.published_at && lesson.created_by === data.userId ?
            <details><summary>Edit lesson</summary><LessonEditor data={data} lesson={lesson} /></details> :
            <details><summary>Read lesson</summary><strong>{lesson.bible_passage}</strong><p className="reading">{lesson.body}</p></details>}
          {data.activities.filter(a => a.lesson_id === lesson.id).map(a =>
            <section className="task-row" key={a.id}>
              <h3>{a.title}</h3><p>{a.published_at ? "Published" : "Draft"} · {prettyDate(a.available_on)}</p>
              {!a.published_at && a.created_by === data.userId ?
                <details><summary>Edit activity</summary><ActivityEditor data={data} lesson={lesson} item={a} /></details>
                : <p>{a.instructions}</p>}
            </section>)}
          <details><summary>Add activity</summary><ActivityEditor data={data} lesson={lesson} /></details>
        </article>)}
      <SignOut />
    </main>
  </div>;
}
