"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { brand } from "@/brand/config";
import { Button } from "@/components/ui/button";

type Screen = "home" | "learn" | "lesson" | "activities" | "activity" | "progress" | "quiz" | "profile" | "details" | "support" | "pending";
const tabs = [["home", "Home"], ["learn", "Learn"], ["activities", "Activities"], ["support", "SafeSpace"], ["profile", "Profile"]] as const;
const titles: Record<Screen, string> = { home: "Home", learn: "Learn", lesson: "Sunday lesson", activities: "My activities", activity: "Today’s activity", progress: "My progress", quiz: "Weekly quiz", profile: "My profile", details: "Profile details", support: "SafeSpace", pending: "Preview notice" };

function Card({ label, title, children, tone = "plain" }: { label?: string; title: string; children?: ReactNode; tone?: "plain" | "lesson" | "tint" }) {
  return <section className={`student-card ${tone}`}>
    {label && <p className="eyebrow">{label}</p>}
    <h2>{title}</h2>{children}
  </section>;
}

/** An isolated UI demonstration. No account, network request, or persisted child data. */
export function StudentPreview() {
  const [screen, setScreen] = useState<Screen>("home");
  const [completed, setCompleted] = useState(false);
  const [answer, setAnswer] = useState<number | null>(null);
  const [feedback, setFeedback] = useState("");
  const [pending, setPending] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const initial = useRef(true);
  useEffect(() => {
    if (initial.current) { initial.current = false; return; }
    heading.current?.focus();
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [screen]);

  function go(next: Screen) { setScreen(next); }
  function notice(message: string) { setPending(message); go("pending"); }
  function action(label: string, next: Screen, secondary = false) {
    return <Button className={secondary ? "student-action secondary" : "student-action"} onClick={() => go(next)}>{label}</Button>;
  }
  function lessonCard() {
    return <Card tone="lesson" label="THIS WEEK · TEEN CLASS" title="Being kind to others"><p>Ephesians 4:32 · Sunday, 13 December</p></Card>;
  }
  const active = ["lesson", "progress"].includes(screen) ? "learn" : ["activity", "quiz"].includes(screen) ? "activities" : screen === "details" ? "profile" : screen;

  return <div className="student-preview">
    <div className="preview-disclosure">UI preview · Fictional content · No sign-in required</div>
    <div className="student-phone">
      <header className="student-header">
        {screen === "home" ? <><span className="student-wordmark">{brand.name}</span><button className="student-avatar" aria-label="Open Tolu’s demo profile" onClick={() => go("profile")}>TO</button></> : <><Button className="student-back secondary" onClick={() => go(screen === "lesson" ? "learn" : "home")}>Back</Button><span>{titles[screen]}</span></>}
      </header>
      <main className={`student-content ${screen === "home" ? "dashboard" : ""}`}>
        <h1 ref={heading} tabIndex={-1} className={screen === "home" ? "dashboard-title" : "screen-reader-heading"}>{screen === "home" ? "Good morning, Tolu" : titles[screen]}</h1>
        {screen === "home" && <>
          <p>Here’s what’s ready for you today.</p>
          <Card tone="lesson" label="SUNDAY, 13 DEC · THIS WEEK" title="Being kind to others"><p>Ephesians 4:32 · Teen class</p><Button className="student-gold" onClick={() => go("lesson")}>View lesson →</Button></Card>
          <div className="section-title"><h2>Today’s activity</h2><p>Tuesday, 15 Dec · Teen class</p></div>
          <section className="student-card"><div className="activity-summary"><span className="activity-number">01</span><div><h3>Showing kindness</h3><p>{completed ? "Completed" : "Short questions · 5 min"}</p></div></div>{action(completed ? "Review activity →" : "Start activity →", "activity")}</section>
          <h2>Earlier this week</h2>
          <button className="student-card catchup card-link" onClick={() => notice("The Monday catch-up screen is queued for the next implementation batch.")}><span className="eyebrow">MONDAY’S ACTIVITY</span><strong>Kind words, kind actions</strong><span>Missed · Available this week →</span></button>
          <h2>Weekly quiz</h2>
          <button className="student-card tint card-link" onClick={() => go("quiz")}><span className="eyebrow">THIS WEEK</span><strong>Ready for a challenge?</strong><span>3 questions · Practice preview →</span></button>
        </>}
        {screen === "learn" && <>
          <p className="eyebrow">WEEK OF SUNDAY, 13 DECEMBER 2026</p><h2 className="student-title">A little learning,<br />every day.</h2>
          {lessonCard()}{action("Read Sunday’s lesson", "lesson")}
          <Card label="CONTINUE LEARNING" title="Your daily activities"><p>Short exercises connect the lesson to everyday life.</p></Card>
          {action("View this week’s activities", "activities", true)}{action("Weekly practice quiz", "quiz", true)}{action("See my progress", "progress", true)}
        </>}
        {screen === "lesson" && <>
          <p className="eyebrow">THIS WEEK’S LESSON</p><h2 className="student-title">Being kind<br />to others</h2><p>Teen class · Sunday, 13 December 2026</p>
          <Card tone="lesson" label="BIBLE PASSAGE" title="Ephesians 4:32"><p>Read the passage in your Bible or with your teacher.</p></Card>
          <h2>What we’re learning</h2><p>Kindness can be shown through the words we choose and the way we care for people around us.</p>
          <Card tone="tint" label="THINK ABOUT IT" title="What is one kind thing you could do for someone this week?" />
          <h2>Keep learning this week</h2><p>Your teacher has prepared activities to help you explore this lesson.</p>{action("Open this week’s activities", "activities")}
        </>}
        {screen === "activities" && <>
          <p className="eyebrow">WEEK OF 13–19 DECEMBER · TEEN CLASS</p><h2 className="student-title">Your week of learning</h2><p>Being kind to others · Ephesians 4:32</p>
          {[["MON 14 DEC", "Kind words, kind actions", "Missed · Available this week"], ["TUE 15 DEC · TODAY", "Showing kindness", completed ? "Completed" : "Ready to do"], ["WED 16 DEC", "Listening with care", "Opens Wednesday"], ["THU 17 DEC", "Helping someone", "Opens Thursday"], ["FRI 18 DEC", "Choosing kind words", "Opens Friday"], ["SAT 19 DEC", "Kindness in action", "Opens Saturday"]].map(([day, title, status], i) => <button key={day} className={`student-card card-link ${i > 1 ? "tint" : ""}`} onClick={() => i === 1 ? go("activity") : notice(i === 0 ? "The Monday catch-up screen is queued for the next implementation batch." : "This activity is not open yet in the example week. Dates are fixed demo content.")}><span className="eyebrow">{day}</span><strong>{title}</strong><span>{status}</span></button>)}
          {action("View my progress", "progress", true)}
        </>}
        {screen === "activity" && <>
          <p className="eyebrow">TUE, 15 DEC 2026 · WEEK OF 13 DEC</p><h2 className="student-title">Showing<br />kindness</h2><p>Teen class · About 5 minutes</p>
          <Card tone="lesson" label="FROM SUNDAY’S LESSON" title="Being kind to others"><p>Ephesians 4:32 · Read before answering.</p></Card>
          <fieldset className="student-answers"><legend>A classmate is sitting alone. What could you do?</legend><p>Read the passage, then choose one answer.</p>
            {["Invite them to join you", "Ignore them", "Laugh at them"].map((text, i) => <label key={text} className={answer === i ? "selected" : ""}><input type="radio" name="kindness" checked={answer === i} onChange={() => { setAnswer(i); setFeedback(i === 0 ? "" : "Think about how you could help them feel included. Try again."); }} />{text}</label>)}
          </fieldset>
          <p role="status">{feedback || (completed ? "Activity completed. You can review your answer." : "")}</p>
          <Button className="student-action" disabled={answer !== 0} onClick={() => { setCompleted(true); setFeedback("Well done. A small act of kindness can help someone feel welcome."); }}>{answer === null ? "Select an answer to continue" : completed ? "Completed" : "Complete activity"}</Button>
          {completed && action("See my progress", "progress", true)}
        </>}
        {screen === "progress" && <>
          <p className="eyebrow">THIS WEEK · 13–19 DECEMBER</p><h2 className="student-title">Every small step counts.</h2>
          <Card label="AVAILABLE DAILY ACTIVITIES" title={completed ? "1" : "0"}><p>of 2 available exercises completed.</p></Card>
          <Card title="Monday · Kind words"><p>Missed · Catch-up implementation pending</p></Card><Card title="Tuesday · Showing kindness"><p>{completed ? "Completed" : "Ready to do"}</p></Card><Card title="Weekly practice quiz"><p>Not started · Question screens pending</p></Card>
          <p>This is your own demo progress, not a public ranking. Reloading clears it.</p>{action("Continue learning", "activities")}
        </>}
        {screen === "quiz" && <>
          <p className="eyebrow">WEEK OF 13 DECEMBER · TEEN CLASS</p><h2 className="student-title">Put kindness<br />into practice.</h2>
          <Card tone="lesson" label="THIS WEEK’S LESSON" title="Being kind to others"><p>Three sample questions · No timer</p></Card><p>This is a practice preview. Competition rules, winners and recognition will be agreed separately.</p>
          <p>Choose an answer for each question, then review your choices before finishing.</p><Button className="student-action" disabled>Question screens coming next</Button>{action("View my progress", "progress", true)}
        </>}
        {screen === "profile" && <>
          <p className="eyebrow">STUDENT ACCOUNT PREVIEW</p><h2 className="student-title">Tolu</h2><Card tone="lesson" label="YOUR CLASS" title="Teen class"><p>Your own learning account, on any device.</p></Card>
          {action("My learning progress", "progress", true)}{action("Profile details", "details", true)}
          <Button className="student-action secondary" onClick={() => notice("Settings and notification preference screens are queued for the next batch. No notifications are sent.")}>Settings</Button>
          <Button className="student-action secondary" onClick={() => notice("This preview uses fictional content only. Nothing is saved. In the future authenticated app, sign out after using a shared phone and avoid saving your password.")}>Privacy and shared phones</Button>
          <Button className="student-action" onClick={() => { setCompleted(false); setAnswer(null); setFeedback(""); notice("Demo progress has been cleared. You were not signed into an account."); }}>Reset demo</Button>
        </>}
        {screen === "details" && <><p className="eyebrow">YOUR LEARNING IDENTITY</p><h2 className="student-title">Your details</h2><Card label="DISPLAY NAME" title="Tolu"><p>Fictional student used for this preview.</p></Card><Card label="CLASS" title="Teen class"><p>Your lessons are assigned to this class.</p></Card><p>If your name or class needs correcting, ask your teacher or the person who registered your account.</p>{action("Back to my profile", "profile")}</>}
        {screen === "support" && <>
          <p className="eyebrow">DESIGN REVIEW · SUPPORT NOT LIVE</p><h2 className="student-title">A space to<br />ask for help.</h2>
          <Card tone="tint" label="PREVIEW ONLY" title="No messages can be sent here"><p>Privacy notices, staffing, response times and escalation arrangements must be approved before this service is available.</p></Card>
          <Card label="PLANNED ROUTE" title="Ask without sharing your name"><p>A separate anonymous route is planned. Its privacy limits and reply-token process still need approval.</p></Card>
          <Card label="PLANNED ROUTE" title="Talk confidentially"><p>An identified conversation with assigned, approved support staff is planned. Safety-related disclosure limits must be explained first.</p></Card>
          <p>Please do not enter personal or private information into a design preview.</p>{action("Back to learning", "learn")}
        </>}
        {screen === "pending" && <><h2 className="student-title">Preview information</h2><p role="status">{pending}</p>{action("Back to learning", "learn")}</>}
      </main>
      <nav className="student-tabs" aria-label="Student navigation">{tabs.map(([id, label]) => <button key={id} aria-current={active === id ? "page" : undefined} onClick={() => go(id)}>{label}</button>)}</nav>
      <footer className="student-footer">Example week: 13–19 December 2026 · UI preview</footer>
    </div>
  </div>;
}
