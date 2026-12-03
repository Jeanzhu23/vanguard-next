// app/junior-golf/page.js
// Hero + "For parents" live here; everything else is in
// components/JuniorPrograms.js, with all copy in lib/site.js.

import Link from "next/link";
import JuniorPrograms from "@/components/JuniorPrograms";
import { juniorHero, COACHES, FORMS } from "@/lib/site";

export const metadata = {
  title: "Junior Golf — Beginner, Intermediate & Elite Programs",
  description:
    "Three levels, one clear pathway. Year-round junior golf coaching in Dedham, MA — small groups, TrackMan feedback, and a plan built around every player.",
};

export default function Junior() {
  return (
    <>
      <section className="page-hero">
        <img className="bg" src="/img/hero-junior.jpg" alt="" />
        <div className="wrap">
          <span className="eyebrow">{juniorHero.eyebrow}</span>
          <h1>{juniorHero.headline}</h1>
          <p>{juniorHero.subhead}</p>
          <Link href={juniorHero.cta.href} className="btn btn-primary" style={{ marginTop: 26 }}>
            {juniorHero.cta.label}
          </Link>
        </div>
      </section>

      <section className="section section-dark">
        <div className="wrap">
          <div className="grid-2 feature" style={{ marginBottom: 64 }}>
            <div className="feature-img" style={{ aspectRatio: "3/4" }}>
              <img src="/img/junior-coaching.jpg" alt="A junior golfer training with a Vanguard coach on TrackMan" />
            </div>
            <div>
              <span className="tag">Year-round, indoors, in Dedham</span>
              <h3 style={{ marginTop: 14 }}>Small groups. Real attention.</h3>
              <p style={{ color: "var(--bone-dim)" }}>{juniorHero.intro}</p>
              <ul>
                <li>The best coaches in the state, teaching with heart</li>
                <li>Best-in-class technology: TrackMan, PuttView &amp; a dedicated short game area</li>
                <li>Every lesson comes with follow-up and a practice plan</li>
                <li>Small groups, so no junior gets lost in the crowd</li>
              </ul>
            </div>
          </div>

          <JuniorPrograms />

          <div className="card" style={{ marginTop: 56, borderLeft: "3px solid var(--gold)" }}>
            <h3>For parents</h3>
            <p>
              Small groups mean real attention. TrackMan means you can actually see the progress. And
              because we&rsquo;re open 24/7 year-round, development never takes a winter off. Not sure
              where your child fits? Request an evaluation and we&rsquo;ll place them.
            </p>
          </div>

          {/* COACHES */}
          <div className="sec-head center" style={{ marginTop: 72 }}>
            <span className="eyebrow">Your child&rsquo;s coaches</span>
            <h2>Taught by the best in the state.</h2>
          </div>
          <div className="jr-coaches">
            {COACHES.filter((c) => c.role === "Golf Coach").map((c) => (
              <div key={c.name} className="jr-coach">
                <img src={c.image} alt={c.name} loading="lazy" />
                <h4>{c.name}</h4>
                <p>{c.bio}</p>
              </div>
            ))}
          </div>

          {/* QUICK INQUIRY */}
          <div className="jr-inquiry" id="inquire">
            <div className="sec-head center" style={{ marginBottom: 24 }}>
              <span className="eyebrow">Quick inquiry</span>
              <h2>Tell us about your junior.</h2>
              <p>Four fields. A coach calls you back to talk through the right program and set up an evaluation.</p>
            </div>
            <form className="form" action={FORMS.junior} method="POST" style={{ margin: "0 auto" }}>
              <div className="row">
                <div><label htmlFor="jq-name">Parent / guardian name</label><input id="jq-name" type="text" name="parent_name" required /></div>
                <div><label htmlFor="jq-phone">Phone</label><input id="jq-phone" type="tel" name="phone" required /></div>
              </div>
              <div className="row">
                <div><label htmlFor="jq-age">Child&rsquo;s age</label><input id="jq-age" type="number" name="child_age" min="4" max="19" required /></div>
                <div>
                  <label htmlFor="jq-exp">Experience level</label>
                  <select id="jq-exp" name="experience">
                    <option>Brand new to golf</option><option>Has played a little</option>
                    <option>Plays regularly / school team</option><option>Competes in tournaments</option>
                  </select>
                </div>
              </div>
              <input type="hidden" name="_subject" value="New JUNIOR quick inquiry — Vanguard Golf Club" />
              <input type="text" name="_gotcha" className="hp" tabIndex={-1} autoComplete="off" />
              <button type="submit" className="btn btn-primary">Have a coach call me</button>
              <p style={{ fontSize: 13, color: "var(--bone-dim)", margin: 0 }}>
                Prefer the full form? <Link href="/junior-golf/evaluation" style={{ color: "var(--gold-bright)" }}>Request an evaluation →</Link>
              </p>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
