// app/junior-golf/page.js
// Hero + "For parents" live here; everything else is in
// components/JuniorPrograms.js, with all copy in lib/site.js.

import Link from "next/link";
import JuniorPrograms from "@/components/JuniorPrograms";
import { juniorHero, COACHES, FORMS, FITNESS, JUNIOR_GYM_PACKS } from "@/lib/site";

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
          <h1 style={{ maxWidth: "15ch" }}>{juniorHero.headline}</h1>
          <p style={{ maxWidth: "40ch" }}>{juniorHero.subhead}</p>
          <Link href={juniorHero.cta.href} className="btn btn-primary" style={{ marginTop: 26 }}>
            {juniorHero.cta.label}
          </Link>
        </div>
      </section>

      <section className="section section-dark">
        <div className="wrap">
          <div className="grid-2 feature" style={{ marginBottom: 64 }}>
            <div className="feature-img" style={{ aspectRatio: "3/4" }}>
              <img src="/img/junior-coaching.jpg" alt="A junior golfer at full swing in a TrackMan bay at Vanguard" />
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
                <div className="jr-coach-role">{c.role}</div>
                <p>{c.bio}</p>
              </div>
            ))}
          </div>

          {/* JUNIOR GYM */}
          <div className="jr-gym">
            <div>
              <span className="eyebrow">Junior strength &amp; movement</span>
              <h2 style={{ marginTop: 10 }}>Gym sessions with James.</h2>
              {COACHES.filter((c) => c.role !== "Golf Coach").map((c) => (
                <div key={c.name} className="jr-james">
                  <img src={c.image} alt={c.name} loading="lazy" />
                  <div>
                    <h4>{c.name}</h4>
                    <div className="jr-coach-role" style={{ margin: "0 0 6px" }}>{c.role}</div>
                    <p>{c.bio}</p>
                  </div>
                </div>
              ))}
              <p style={{ color: "var(--bone-dim)" }}>
                Speed, mobility, and a body that can hold the swing. High school groups are capped at five
                athletes and run 60 minutes. Junior Movers is play-based athletic development for ages 7–12,
                no assessment required.
              </p>
              <p style={{ color: "var(--bone-dim)" }}>
                Junior Movers: {FITNESS.pricing.juniorMovers.prices.join(" · ")}. High school training from $180/month.
              </p>
              <p style={{ marginTop: 18 }}>
                <a href={FITNESS.bookUrl} target="_blank" rel="noopener" className="btn btn-primary">Book a gym session →</a>{" "}
                <Link href="/fitness" className="btn btn-ghost">About the program →</Link>
              </p>
              <div className="jr-gym-buy">
                <span className="eyebrow">Buy online · no assessment needed</span>
                <h4>Junior Movers Gym Package (ages 7–12)</h4>
                <p>
                  Junior athletes can start right away. Buy a package online, then come to any junior gym
                  session with James. No evaluation is required first.
                </p>
                <div className="jr-gym-buy-btns">
                  {JUNIOR_GYM_PACKS.map((k) => (
                    <a key={k.label} href={k.url} target="_blank" rel="noopener" className="btn btn-primary">
                      Buy {k.label} →
                    </a>
                  ))}
                </div>
              </div>
            </div>
            <div className="lb" style={{ background: "var(--green-800)", borderColor: "rgba(246,242,234,.12)" }}>
              {FITNESS.schedule.rows.map((r, i) => (
                <div key={i} className="lb-row"
                     style={{ gridTemplateColumns: "110px 80px 1fr", background: "transparent", borderColor: "rgba(246,242,234,.1)" }}>
                  <span style={{ fontFamily: "var(--font-display)", fontSize: 18, color: "var(--bone)" }}>{r.day}</span>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: 13, color: "var(--gold-bright)" }}>{r.time}</span>
                  <span style={{ fontSize: 14.5, color: "var(--bone-dim)" }}>{r.group}</span>
                </div>
              ))}
            </div>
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
