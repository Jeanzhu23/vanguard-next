import Link from "next/link";
import { EVENTS, EVENT_PACKAGES, CORPORATE_PACKS, CORPORATE_TERMS, EVENT_ADDONS, FOOD_TIERS, FOOD_RULES } from "@/lib/site";
import EventCalendar from "@/components/EventCalendar";

export const metadata = {
  title: "Corporate Events & Private Parties",
  description:
    "Host corporate outings, team building, birthdays, and private groups on TrackMan simulators in Dedham, MA. Outside catering welcome.",
};


export default function Events() {
  const today = new Date().toISOString().slice(0, 10);
  return (
    <>
      <section className="page-hero">
        <img className="bg" src="/img/hero-events.jpg" alt="" />
        <div className="wrap">
          <span className="eyebrow">Corporate events &amp; private groups</span>
          <h1>The best team outing your group has never had.</h1>
          <p>
            Ten TrackMan bays, a striking modern space, and golf that&rsquo;s genuinely fun for
            everyone — from first-timers to low handicaps. Play. Connect. Elevate.
          </p>
          <p style={{ marginTop: 24 }}>
            <Link href="/events/inquiry" className="btn btn-primary">Plan an event →</Link>
          </p>
        </div>
      </section>

      <section className="section section-bone">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">The experience</span>
            <h2>Turn any group into golfers.</h2>
            <p>
              No experience needed. TrackMan makes the game approachable and genuinely fun for
              everyone, so your whole team is engaged from the first swing.
            </p>
          </div>
          <div className="grid-3">
            <div className="card"><h3>Corporate outings</h3><p>Break the ice and build camaraderie over friendly competition.</p></div>
            <div className="card"><h3>Client entertaining</h3><p>Impress clients in a premium, private setting.</p></div>
            <div className="card"><h3>Holiday &amp; office parties</h3><p>A memorable seasonal celebration for the whole team.</p></div>
            <div className="card"><h3>Birthdays &amp; private groups</h3><p>A night out that&rsquo;s a world away from the usual venue.</p></div>
            <div className="card"><h3>Fundraisers</h3><p>A relaxed, social format that gets people talking — and giving.</p></div>
            <div className="card"><h3>Group lessons &amp; clinics</h3><p>Add a coach and everyone leaves a better golfer.</p></div>
          </div>
        </div>
      </section>

      {/* CALENDAR */}
      <section className="section section-cream">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">What&rsquo;s on</span>
            <h2>Upcoming at Vanguard.</h2>
            <p>Leagues, tournaments, clinics, and member socials — there&rsquo;s always something happening. Members get first access.</p>
          </div>

          {EVENTS.length > 0 && <EventCalendar events={EVENTS} />}

          {EVENTS.length === 0 ? (
            <p style={{ color: "var(--ink-soft)" }}>
              No events on the calendar right now — check back soon, or{" "}
              <Link href="/contact" style={{ color: "var(--gold)" }}>get in touch</Link> to plan your own.
            </p>
          ) : (
            <div className="ev-grid">
              {[...EVENTS].filter((e) => (e.endDate || e.date) >= today).sort((a, b) => a.date.localeCompare(b.date)).map((e) => {
                const d = new Date(e.date + "T00:00:00");
                const month = d.toLocaleString("en-US", { month: "short" });
                const day = d.getDate();
                const external = e.link && e.link.startsWith("http");
                return (
                  <article key={e.date + e.title} className="ev-card">
                    <div className="ev-media">
                      {e.image ? (
                        <a href={e.image} target="_blank" rel="noopener" title="View full size">
                          <img src={e.image} alt={e.title} loading="lazy" className={e.fit === "contain" ? "contain" : undefined} />
                        </a>
                      ) : (
                        <div className="ev-media-fallback" />
                      )}
                      <span className="ev-tag">{e.tag}</span>
                    </div>
                    <div className="ev-body">
                      <div className="ev-when">
                        <div className="ev-date">
                          <span className="ev-mon">{month}</span>
                          <span className="ev-day">{day}</span>
                        </div>
                        <div className="ev-time">{e.time}</div>
                      </div>
                      <h3>{e.title}</h3>
                      <p>{e.desc}</p>
                      {e.sessions && !e.link ? (
                        <div className="ev-sessions">
                          {e.sessions.filter((s) => s.date >= today).map((s) => (
                            <a key={s.date} href={s.link} className="ev-link" target="_blank" rel="noopener">
                              {s.label} →
                            </a>
                          ))}
                        </div>
                      ) : e.link && (
                        <Link href={e.link} className="ev-link"
                          target={external ? "_blank" : undefined}
                          rel={external ? "noopener" : undefined}>
                          {e.linkLabel || "Register →"}
                        </Link>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          <p style={{ marginTop: 32, color: "var(--ink-soft)", fontSize: 15 }}>
            Want to host your own?{" "}
            <Link href="/events/inquiry" style={{ color: "var(--gold)", fontWeight: 600 }}>
              Plan an event →
            </Link>
          </p>
        </div>
      </section>

      <section className="section section-green">
        <div className="wrap">
          <div className="sec-head center">
            <span className="eyebrow">Event packages</span>
            <h2>Choose your package.</h2>
            <p>Each fully managed, from setup to final leaderboard. Starting prices — every event is tailored to your group.</p>
          </div>
          <div className="tiers">
            {EVENT_PACKAGES.map((p) => (
              <Link key={p.name} href="/events/inquiry" data-badge={p.badge}
                    className={`tier tier-link${p.feat ? " feat" : ""}`}>
                <span className="tag">{p.guests}</span>
                <h3>{p.name}</h3>
                <div className="price">{p.price}<span> starting</span></div>
                {p.priceNote && <div className="price-note">{p.priceNote}</div>}
                <ul>{p.items.map((i) => <li key={i}>{i}</li>)}</ul>
                <span className={`btn ${p.feat ? "btn-primary" : "btn-dark"}`}>Request info →</span>
              </Link>
            ))}
          </div>
          {/* FOOD TIERS */}
          <div className="sec-head center" style={{ marginTop: 56 }}>
            <span className="eyebrow">Food &amp; drink</span>
            <h2>Add food in one line.</h2>
            <p style={{ color: "var(--bone-dim)" }}>
              Every package includes soft drinks, water, and coffee. For food, we&rsquo;ve partnered with
              Pressed Caf&eacute; in Dedham — pick a tier and we&rsquo;ll order, pick up, and have it ready
              when your group arrives. No kitchen to manage, no vendor to chase.
            </p>
          </div>
          <div className="packs food-tiers">
            {FOOD_TIERS.map((t) => (
              <Link key={t.name} href="/events/inquiry" className={`pack pack-link${t.feat ? " best" : ""}`} data-badge="Most popular">
                <h4>{t.name}</h4>
                <div className="p">{t.price}<small style={{ display: "inline", marginLeft: 6 }}>{t.per}</small></div>
                <small>{t.desc}</small>
              </Link>
            ))}
          </div>
          <ul className="food-rules">
            {FOOD_RULES.map((r) => <li key={r}>{r}</li>)}
          </ul>

          <div className="sec-head center" style={{ marginTop: 48, marginBottom: 0 }}>
            <p style={{ color: "var(--bone-dim)" }}>
              Add-ons, priced separately: {EVENT_ADDONS.join(", ").replace(/, ([^,]*)$/, ", and $1")}.
              A 50% deposit holds your date; the balance is due on the day.
            </p>
            <p style={{ marginTop: 22 }}>
              <Link href="/events/inquiry" className="btn btn-primary">Plan your event →</Link>
            </p>
          </div>
        </div>
      </section>

      {/* CORPORATE PACKS */}
      <section className="section section-bone" id="corporate">
        <div className="wrap">
          <div className="sec-head center">
            <span className="eyebrow">Corporate packs</span>
            <h2>Golf for your whole team, all year.</h2>
            <p>
              Prepaid bay hours on one company account — for client entertaining, team practice, or a
              standing Thursday game. Your people book any open bay and draw from the shared balance.
            </p>
          </div>
          <div className="tiers">
            {CORPORATE_PACKS.map((p) => (
              <Link key={p.name} href="/events/inquiry" data-badge={p.badge}
                    className={`tier tier-link${p.feat ? " feat" : ""}`}>
                <span className="tag">{p.hours}</span>
                <h3>{p.name}</h3>
                <div className="price">{p.price}<span> · {p.rate}</span></div>
                <ul>{p.items.map((i) => <li key={i}>{i}</li>)}</ul>
                <span className={`btn ${p.feat ? "btn-primary" : "btn-dark"}`}>Set up a company account →</span>
              </Link>
            ))}
          </div>
          <div className="corp-terms">
            <div className="subhead" style={{ margin: "40px 0 16px" }}>How corporate accounts work</div>
            <ul className="corp-list">
              {CORPORATE_TERMS.map((t) => <li key={t}>{t}</li>)}
            </ul>
            <p style={{ textAlign: "center", marginTop: 20, color: "var(--ink-soft)", fontSize: 15 }}>
              Using your hours faster than expected? Ask us about a monthly corporate membership.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
