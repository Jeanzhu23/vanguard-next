import { FORMS, EVENT_PACKAGES } from "@/lib/site";

// Corporate / private event quote form — embedded on /events and used by /events/inquiry.
export default function EventQuoteForm({ dark = true }) {
  return (
    <form className="form" action={FORMS.event} method="POST" style={{ margin: "0 auto" }}>
      <div className="row">
        <div><label htmlFor="q-name">Name</label><input id="q-name" type="text" name="name" required /></div>
        <div><label htmlFor="q-company">Company / organization</label><input id="q-company" type="text" name="company" /></div>
      </div>
      <div className="row">
        <div><label htmlFor="q-email">Email</label><input id="q-email" type="email" name="email" required /></div>
        <div><label htmlFor="q-phone">Phone</label><input id="q-phone" type="tel" name="phone" required /></div>
      </div>
      <div className="row">
        <div><label htmlFor="q-date">Preferred date</label><input id="q-date" type="date" name="preferred_date" required /></div>
        <div><label htmlFor="q-size">Group size</label><input id="q-size" type="number" name="group_size" min="1" placeholder="e.g. 40" required /></div>
      </div>
      <div className="row">
        <div>
          <label htmlFor="q-package">Package</label>
          <select id="q-package" name="package">
            <option>Not sure yet — recommend one</option>
            {EVENT_PACKAGES.map((p) => <option key={p.name}>{p.name} ({p.guests})</option>)}
            <option>Corporate pack (prepaid bay hours)</option>
            <option>Something else</option>
          </select>
        </div>
        <div>
          <label htmlFor="q-food">Catering needed?</label>
          <select id="q-food" name="catering">
            <option>Yes — recommend a food tier</option><option>Light — snacks &amp; platters</option>
            <option>Classic — boxed lunches</option><option>Premium — full catered spread</option>
            <option>We&rsquo;ll bring our own caterer</option><option>No</option>
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="q-message">Message</label>
        <textarea id="q-message" name="message" placeholder="Occasion, timing, anything we should know"></textarea>
      </div>
      <input type="hidden" name="_subject" value="New EVENT quote request — Vanguard Golf Club" />
      <input type="text" name="_gotcha" className="hp" tabIndex={-1} autoComplete="off" />
      <button type="submit" className="btn btn-primary">Request a quote</button>
      <p style={{ fontSize: 13, color: dark ? "var(--bone-dim)" : "var(--ink-soft)", margin: 0 }}>
        We reply the same day and hold your date for 48 hours while you decide.
      </p>
    </form>
  );
}
