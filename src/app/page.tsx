import Link from "next/link";
import { brand } from "@/brand/config";
import "./landing.css";

export default function Home() {
  return (
    <main className="landing" id="top">
      <header className="landing-header landing-wrap">
        <a className="landing-word" href="#top" aria-label={brand.name + " home"}>{brand.name}</a>
        <nav aria-label="Main navigation">
          <a className="landing-nav" href="#purpose">Our purpose</a>
          <a className="landing-nav" href="#access">Account access</a>
          <Link className="landing-login" href="/sign-in" prefetch={false}>Sign in <span aria-hidden="true">↗</span></Link>
        </nav>
      </header>
      <section className="landing-hero landing-wrap" aria-labelledby="landing-title">
        <div className="landing-copy">
          <p className="landing-kicker"><span aria-hidden="true"></span>{brand.promise}</p>
          <h1 id="landing-title">{brand.tagline}</h1>
          <p className="landing-lede">A shared purpose for churches and families: helping young people grow in faith and find guidance as they navigate life online.</p>
          <Link className="landing-button" href="/sign-in" prefetch={false}>Sign in to your account <span aria-hidden="true">→</span></Link>
        </div>
        <div className="landing-art" role="img" aria-label="An illustrated golden path winds through rolling green hills at sunrise."></div>
      </section>
      <section className="landing-purpose" id="purpose" aria-labelledby="purpose-title">
        <div className="landing-wrap">
          <h2 id="purpose-title">Who we’re building for</h2>
          <div className="landing-columns">
            <article><h3>Young people</h3><p>Growing up online brings real questions. Our aim is to make room for curiosity, learning and asking for help.</p></article>
            <article><h3>Parents and guardians</h3><p>Families need ways to talk about digital habits while respecting a young person’s growing independence.</p></article>
            <article><h3>Ministry teams</h3><p>Youth leaders need clear boundaries as they teach, listen and connect young people with appropriate support.</p></article>
          </div>
        </div>
      </section>
      <section id="access" className="landing-access landing-wrap" aria-labelledby="access-title">
        <div><h2 id="access-title">Account access</h2><p>Access is currently limited to assigned test accounts.</p><Link className="landing-textlink" href="/preview/student" prefetch={false}>Explore student screen preview →</Link></div>
        <Link className="landing-textlink" href="/sign-in" prefetch={false}>Go to sign in <span aria-hidden="true">→</span></Link>
      </section>
    </main>
  );
}
