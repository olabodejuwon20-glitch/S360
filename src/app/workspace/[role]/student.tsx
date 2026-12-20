import Link from "next/link";
import { brand } from "@/brand/config";
import { prettyDate } from "@/lib/learning";
import type { Tables } from "@/types/database.generated";
import type { Learning } from "./data";
import { LearningForm } from "./form";
import { SignOut } from "./sign-out";

const tabs = { home: "Home", learn: "Learn", activities: "Activities", support: "SafeSpace", profile: "Profile" };
const titles: Record<string,string> = { ...tabs, lesson: "Sunday lesson", activity: "Daily activity", progress: "My progress", practice: "Private practice" };
type Activity = Tables<"s360_activities">;

function Choices({ item, name }: { item: Activity; name: string }) {
  return <fieldset className="student-answers">
    <legend>{item.instructions}</legend>
    {item.choices?.map((choice,i) => <label key={i}>
      <input type="radio" required name={name} value={i} />{choice}
    </label>)}
  </fieldset>;
}

export function Student({ data, organization, view, id }: {
  data: Learning; organization: string; view?: string; id?: string;
}) {
  const { org, classes, lessons, activities, submissions, history, today } = data;
  const screen = view && Object.hasOwn(titles,view) ? view : "home";
  const active = screen === "lesson" ? "learn" : ["activity","practice"].includes(screen) ? "activities"
    : screen === "progress" ? "profile" : screen;
  const href = (tab: string, item?: string) => "/workspace/student?organization=" + org + "&view=" + tab + (item ? "&id=" + item : "");
  const className = (cid: string) => classes.find(c => c.id === cid)?.name;
  const answered = new Map(submissions.map(row => [row.activity_id,row]));
  const closed = (a: Activity) => !!a.closes_on && a.closes_on < today;
  const status = (a: Activity) => answered.has(a.id) ? "Completed" : closed(a) ? "Closed" : a.available_on < today ? "Catch up" : "Today";
  const focused = activities.find(a => a.id === id);
  const response = focused && answered.get(focused.id);
  const lesson = lessons.find(l => l.id === id);
  const current = lessons.find(l => l.lesson_date <= today) ?? lessons[0];
  const next = activities.find(a => a.available_on === today && !answered.has(a.id))
    ?? activities.find(a => !answered.has(a.id) && !closed(a));
  const practice = activities.filter(a => a.lesson_id === lesson?.id && answered.has(a.id));
  const last = history.find(r => r.lesson_id === lesson?.id);
  const unavailable = <section className="student-card"><h2>This item is unavailable</h2>
    <p>Check the date with your teacher or return to your assigned lessons.</p>
    <Link className="workspace-action" href={href("learn")}>Go to Learn</Link></section>;
  function lessonCard(item: Tables<"s360_lessons">) {
    return <section key={item.id} className="student-card lesson">
      <p className="eyebrow">{prettyDate(item.lesson_date)} · {className(item.class_id)}</p>
      <h2>{item.title}</h2>{item.bible_passage && <p>{item.bible_passage}</p>}
      <Link className="student-gold" href={href("lesson",item.id)}>View lesson →</Link>
    </section>;
  }
  function task(item: Activity) {
    return <Link key={item.id} href={href("activity",item.id)} className={"student-card card-link " + (status(item)==="Catch up" ? "catchup" : "")}>
      <span className="eyebrow">{prettyDate(item.available_on)} · {status(item)}</span>
      <strong>{item.title}</strong><span>{lessons.find(l => l.id === item.lesson_id)?.title}</span>
    </Link>;
  }
  const join = <section className="student-card tint"><h2>{classes.length ? "Join another class" : "Join your class"}</h2>
    <p>Enter the eight-character code from your teacher.</p>
    <LearningForm org={org} op="join" label="Join class">
      <label>Class code<input className="field" name="code" required autoComplete="off" autoCapitalize="characters" minLength={8} maxLength={8} pattern="[0-9a-fA-F]{8}" /></label>
    </LearningForm>
  </section>;
  const empty = <section className="student-card tint"><h2>Nothing published yet</h2>
    <p>Your lessons will appear here when your teacher publishes them.</p></section>;
  return <div className="student-preview">
    <div className="student-phone">
      <header className="student-header">
        {screen === "home" ? <><span className="student-wordmark">{brand.name}</span>
          <Link className="student-avatar" href={href("profile")} aria-label="Open my profile">{organization.slice(0,2).toUpperCase()}</Link></>
          : <><Link className="student-back secondary" href={href(screen==="activity" ? "activities" : screen==="lesson" ? "learn" : "home")}>Back</Link>{titles[screen]}</>}
      </header>
      <main id="workspace-main" className="student-content">
        <h1 className={screen === "home" ? "dashboard-title" : "screen-reader-heading"}>{screen === "home" ? "Your learning" : titles[screen]}</h1>
        {screen === "home" && <>
          <p>{organization} · {prettyDate(today)}</p>
          {!!classes.length && <p>{classes.map(c=>c.name).join(" · ")}</p>}
          {!classes.length ? join : current ? lessonCard(current) : empty}
          {!!classes.length && <>
            <h2>{next && next.available_on < today ? "Catch up" : "Today’s activity"}</h2>
            {next ? task(next) : <p>No activities waiting for you today.</p>}
            <Link href={href("activities")} className="workspace-action">View all activities</Link>
            <Link href={href("progress")} className="student-card tint"><h2>My progress</h2>
              <p>{submissions.length} of {activities.length} released activities completed</p></Link>
          </>}
        </>}
        {screen === "learn" && <>
          <h2>My lessons</h2>{lessons.length ? lessons.map(lessonCard) : empty}
          {classes.map(c => <p key={c.id}>Joined · {c.name}</p>)}{join}
        </>}
        {screen === "lesson" && (lesson ? <>
          <p className="eyebrow">{className(lesson.class_id)} · {prettyDate(lesson.lesson_date)}</p>
          <h2 className="student-title">{lesson.title}</h2>
          {lesson.bible_passage && <section className="student-card tint"><h3>Bible passage</h3><p>{lesson.bible_passage}</p></section>}
          <section className="student-card"><h3>What we’re learning</h3><p className="reading">{lesson.body}</p></section>
          <h2>Lesson activities</h2>
          {activities.some(a=>a.lesson_id===id) ? activities.filter(a=>a.lesson_id===id).map(task) : <p>No activities open yet.</p>}
          {!!practice.length && <Link className="workspace-action" href={href("practice",id)}>Start private practice</Link>}
        </> : unavailable)}
        {screen === "activities" && <>
          <h2>My activities</h2>
          {!activities.length && <p>Your teacher’s activities appear on the day they open.</p>}
          {["Today","Catch up","Completed","Closed"].map(group => {
            const items = activities.filter(a => status(a) === group);
            return items.length ? <section className="task-group" key={group}><h3>{group}</h3>{items.map(task)}</section> : null;
          })}
          {lessons.filter(l=>activities.some(a=>a.lesson_id===l.id && answered.has(a.id))).map(l=>
            <Link key={l.id} className="workspace-action secondary" href={href("practice",l.id)}>Practise · {l.title}</Link>)}
        </>}
        {screen === "activity" && (focused ? <>
          <p className="eyebrow">{status(focused)} · {prettyDate(focused.available_on)}</p>
          <h2 className="student-title">{focused.title}</h2>
          <Link className="workspace-action secondary" href={href("lesson",focused.lesson_id)}>Read lesson</Link>
          {response ? <section className="student-card tint">
            <h2>Activity completed</h2><p>{focused.instructions}</p>
            <p>Your answer · {response.response}</p>
            <strong>{response.is_correct ? "Correct" : "Review the lesson and try private practice."}</strong>
            <Link className="workspace-action" href={href("progress")}>See my progress</Link>
            <Link className="workspace-action secondary" href={href("practice",focused.lesson_id)}>Start private practice</Link>
          </section> : closed(focused) ? <p>This activity has closed.</p> :
          <LearningForm org={org} op="submit" label="Submit answer">
            <input type="hidden" name="activityId" value={focused.id} />
            <Choices item={focused} name="choice" />
            <p>Your answer is final. Submit by {focused.closes_on && prettyDate(focused.closes_on)} at 11:59 pm, Lagos time.</p>
          </LearningForm>}
        </> : unavailable)}
        {screen === "practice" && (lesson && practice.length ? <>
          <h2>{lesson.title}</h2>
          <p>Only you can see these scores. Practise completed questions as often as you like.</p>
          {last && <section className="student-card tint" role="status">
            <h2>Latest score · {last.score} / {last.total}</h2>
            <p>{history.filter(h=>h.lesson_id===id).length} attempts</p>
          </section>}
          <LearningForm org={org} op="practice" label={last ? "Score again" : "Check my answers"}>
            <input type="hidden" name="lessonId" value={lesson.id} />
            {practice.map(item => <Choices key={item.id} item={item} name={"answer:"+item.id} />)}
          </LearningForm>
        </> : unavailable)}
        {screen === "progress" && <>
          <section className="student-card lesson"><h2>{submissions.length} of {activities.length} completed</h2>
            <p>{submissions.filter(s=>s.is_correct).length} correct · All released activities</p>
            {!!activities.length && <progress max={activities.length} value={submissions.length} aria-label="My completion" />}
          </section>
          {activities.filter(a=>answered.has(a.id)).map(task)}
          <h2>Private practice results</h2>
          {history.length ? history.map(r=><section className="student-card" key={r.id}>
            <h3>{lessons.find(l=>l.id===r.lesson_id)?.title}</h3>
            <p>{r.score} / {r.total} · {prettyDate(r.completed_at)}</p>
          </section>) : <p>No practice attempts yet.</p>}
        </>}
        {screen === "profile" && <>
          <h2>My profile</h2><section className="student-card"><h3>{organization}</h3>
            <p>Student</p>{classes.map(c => <p key={c.id}>{c.name}</p>)}</section>
          <Link href={href("progress")} className="workspace-action">My progress</Link>
          <p>On a shared device, sign out before handing it back.</p>
        </>}
        {screen === "support" && <section className="student-card tint"><h2>SafeSpace is unavailable</h2>
          <p>No messages can be sent here. If you need support, reach out to a trusted adult.</p></section>}
        <SignOut />
      </main>
      <nav className="student-tabs" aria-label="Student">
        {Object.entries(tabs).map(([tab,title])=><Link key={tab} href={href(tab)} prefetch={false}
          aria-current={active===tab ? "page" : undefined}>{title}</Link>)}
      </nav>
    </div>
  </div>;
}
