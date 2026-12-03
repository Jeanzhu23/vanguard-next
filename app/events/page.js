import Link from "next/link";
import { EVENT_PACKAGES, EVENT_ADDONS, FOOD_TIERS, FOOD_RULES, BOOKING_STEPS, EVENT_FORMATS } from "@/lib/site";
import HolidayBanner from "@/components/HolidayBanner";
import EventQuoteForm from "@/components/EventQuoteForm";

export const metadata = {
  title: "Corporate Events & Private Parties",
  description:
    "Host corporate outings, team building, holiday parties, and private groups on TrackMan simulators in Dedham, MA. Packages from $750, food handled, same-day quotes.",
};

export default function Events() {
  return (
    <>
      <HolidayBanner />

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
            <Link href="/events/inquiry" className="btn btn-primary">Request a quote →</Link>
          </p>
        </div>
      </section>

      {/* PACKAGES — directly under the hero */}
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
                {p.perGuest && <div className="price-note">{p.perGuest}</div>}
                <ul>{p.items.map((i) => <li key={i}>{i}</li>)}</ul>
                <span className={`btn ${p.feat ? "btn-primary" : "btn-dark"}`}>Request a quote →</span>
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
            </p>
          </div>
        </div>
      </section>

      {/* HOW BOOKING WORKS + NO EXPERIENCE NEEDED */}
      <section className="section section-bone">
        <div className="wrap">
          <div className="grid-2" style={{ gap: 48, alignItems: "start" }}>
            <div>
              <span className="eyebrow">How booking works</span>
              <h2 style={{ marginTop: 10 }}>Three steps. No surprises.</h2>
              <ol className="steps-list">
                {BOOKING_STEPS.map(([t, d]) => (
                  <li key={t}><strong>{t}</strong><span>{d}</span></li>
                ))}
              </ol>
            </div>
            <div>
              <span className="eyebrow">No experience needed</span>
              <h2 style={{ marginTop: 10 }}>Most of our corporate guests have never played.</h2>
              <p style={{ color: "var(--ink-soft)", marginTop: 14 }}>
                Our formats work for every level, and a coach is on hand to help anyone who wants it.
                TrackMan does the rest — everyone sees their shot fly, and the leaderboard keeps it friendly.
              </p>
              <div className="formats">
                {EVENT_FORMATS.map(([t, d]) => (
                  <div key={t} className="format"><strong>{t}</strong><span>{d}</span></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* THE EXPERIENCE */}
      <section className="section section-cream">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">Who we host</span>
            <h2>Turn any group into golfers.</h2>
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

      {/* CORPORATE PACKS POINTER */}
      <section className="section section-bone">
        <div className="wrap narrow" style={{ textAlign: "center" }}>
          <span className="eyebrow">For companies</span>
          <h2>Corporate Packs</h2>
          <p style={{ color: "var(--ink-soft)", fontSize: 18, marginTop: 14 }}>
            From $2,600. A pool of TrackMan bay hours for your team and your clients, valid for 12 months,
            with no monthly fee. Choose 50, 100, or 200 hours.
          </p>
          <p style={{ marginTop: 24 }}>
            <Link href="/membership" className="btn btn-dark">See corporate packs →</Link>{" "}
            <Link href="/tour" className="btn btn-ghost-dark">Arrange a tour →</Link>
          </p>
        </div>
      </section>

      {/* QUOTE FORM */}
      <section className="section section-green" id="quote">
        <div className="wrap narrow">
          <div className="sec-head center">
            <span className="eyebrow">Request a quote</span>
            <h2>Ready to plan your event?</h2>
            <p>Send us your date and group size and we&rsquo;ll hold the date for 48 hours while you decide.</p>
          </div>
          <EventQuoteForm />
        </div>
      </section>
    </>
  );
}
