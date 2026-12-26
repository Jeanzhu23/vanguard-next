import Link from "next/link";
import { TIERS, ANNUAL, PACKAGES, DAY_PASS, GIFT_CARDS, CORPORATE_PACKS, CORPORATE_TERMS } from "@/lib/site";

export const metadata = {
  title: "Membership & Simulator Packages",
  description:
    "Year-round indoor golf membership and prepaid TrackMan simulator packages in Dedham, MA — priority booking, TPI screening, and member events.",
};

function Tier({ t }) {
  return (
    <a href={t.url} target="_blank" rel="noopener"
       data-badge={t.badge}
       className={`tier tier-link${t.featured ? " feat" : ""}`}>
      <span className="tag">{t.tag}</span>
      <h3>{t.name}</h3>
      <div className="price">{t.price}<span>{t.per}</span></div>
      <ul>{t.features.map((f) => <li key={f}>{f}</li>)}</ul>
      <span className={`btn ${t.featured ? "btn-primary" : "btn-dark"}`}>Join →</span>
    </a>
  );
}

export default function Membership() {
  return (
    <>
      <section className="page-hero">
        <img className="bg" src="/img/hero-membership-green.jpg" alt="" />
        <div className="wrap">
          <span className="eyebrow">Membership</span>
          <h1>Make Vanguard your home course.</h1>
          <p>Membership is for players who don&rsquo;t want golf to be seasonal. Ten TrackMan bays, the region&rsquo;s best indoor short game, and a performance gym — with priority booking, better rates, and a training home that&rsquo;s open whenever you are.</p>
        </div>
      </section>

      <section className="section section-bone">
        <div className="wrap">
          <div className="tiers">{TIERS.map((t) => <Tier key={t.name} t={t} />)}</div>

          <div className="subhead">Annual memberships · unlimited TrackMan hours</div>
          <div className="tiers-2">{ANNUAL.map((t) => <Tier key={t.name} t={t} />)}</div>
          <p style={{ textAlign: "center", marginTop: 18, color: "var(--ink-soft)", fontSize: 14 }}>
            Sibling add-ons available from $100/mo per child.
          </p>
          {/* ONE-DAY PASS */}
          <a href={DAY_PASS.url} target="_blank" rel="noopener" className="daypass">
            <div className="daypass-main">
              <span className="eyebrow">Not ready to join? Try us for a day</span>
              <h3>The Vanguard {DAY_PASS.name}</h3>
              <p className="daypass-lead">{DAY_PASS.headline}</p>
              <ul>
                {DAY_PASS.items.map((i) => (
                  <li key={i.title}>
                    <strong>{i.time} · {i.title}</strong>
                    <span>{i.copy}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="daypass-buy">
              <div className="price">{DAY_PASS.price}<span>{DAY_PASS.per}</span></div>
              <span className="btn btn-primary">Get your pass →</span>
              <small>{DAY_PASS.credit}</small>
            </div>
          </a>
          <div className="tour-nudge">
            <div>
              <strong>Not ready to join online?</strong>
              <span>Come see the bays, the short game green, and the gym — 20 minutes, no pressure.</span>
            </div>
            <Link href="/tour" className="btn btn-dark">Book a tour →</Link>
          </div>
        </div>
      </section>

      {/* PACKAGES */}
      <section className="section section-green">
        <div className="wrap">
          <div className="sec-head center">
            <span className="eyebrow">Simulator packages</span>
            <h2>Prefer to buy hours?</h2>
            <p>Flexibility without a monthly commitment — book any open bay and draw from your hours. Valid one year.</p>
          </div>
          <div className="packs">
            {PACKAGES.map((p) => (
              <a key={p.name} href={p.url} target="_blank" rel="noopener"
                 data-badge={p.badge}
                 className={`pack pack-link${p.best ? " best" : ""}`}>
                <h4>{p.name}</h4>
                <div className="p">{p.price}</div>
                <small>{p.note}</small>
                <span className={`btn ${p.best ? "btn-primary" : "btn-ghost"}`}
                      style={{ marginTop: 16 }}>
                  Purchase →
                </span>
              </a>
            ))}
          </div>
          <p style={{ textAlign: "center", marginTop: 22 }}>
            <a href={GIFT_CARDS} target="_blank" rel="noopener" className="btn btn-ghost">Buy a gift card →</a>
          </p>
          <p style={{ textAlign: "center", marginTop: 10, fontSize: 14, color: "var(--bone-dim)" }}>
            Gift cards can be used for simulator time, packs, lessons, clinics, programs, events, and snacks.
            They can&rsquo;t be used for membership dues.
          </p>
        </div>
      </section>

      {/* CORPORATE PACKS */}
      <section className="section section-bone" id="corporate">
        <div className="wrap">
          <div className="sec-head center">
            <span className="eyebrow">For companies</span>
            <h2>Corporate Packs</h2>
            <p>
              Golf for your whole team, all year. Prepaid bay hours on one company account — for client
              entertaining, team practice, or a standing Thursday game. Your people book any open bay and
              draw from the shared balance.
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
              Hosting an outing? <Link href="/events" style={{ color: "var(--gold)", fontWeight: 600 }}>See event packages →</Link>
            </p>
          </div>
        </div>
      </section>

      {/* CANCELLATION */}
      <section className="section section-dark" id="cancellation">
        <div className="wrap narrow">
          <div className="sec-head center">
            <span className="eyebrow">Membership terms</span>
            <h2>Cancellation policy.</h2>
          </div>
          <div className="faq">
            <details><summary>Annual memberships (12-month commitment)</summary><p>Annual memberships require a 12-month commitment, then continue month-to-month automatically unless canceled. To cancel once your commitment is complete, email info@vanguardgolfclub.com before your next billing date.</p></details>
            <details><summary>Early cancellation of an annual membership</summary><p>To cancel before the 12 months are complete, you may buy out the remainder of your term by paying 50% of the remaining balance (e.g. $349/mo × 4 months remaining ÷ 2). Once paid, your commitment is fulfilled and your membership is canceled.</p></details>
            <details><summary>Exceptions</summary><p>Exceptions may be considered for a medical injury or condition preventing golf, military deployment or active-duty orders, relocation out of state, or pregnancy and postpartum recovery. Documentation may be required.</p></details>
            <details><summary>Month-to-month memberships</summary><p>Monthly memberships renew automatically and may be canceled at any time — email info@vanguardgolfclub.com before your next billing date to avoid the following charge.</p></details>
            <details><summary>One-Day Pass</summary><p>The One-Day Pass is valid for one person on one day and includes one hour each of simulator, putting, and chipping time. Join within 7 days of your visit and the price of your pass is credited toward your membership.</p></details>
            <details><summary>Simulator packages</summary><p>Prepaid Par, Birdie, and Eagle packages are non-refundable and valid for one year from the date of purchase.</p></details>
          </div>
        </div>
      </section>
    </>
  );
}
