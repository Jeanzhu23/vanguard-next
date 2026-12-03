import Link from "next/link";
import EventQuoteForm from "@/components/EventQuoteForm";

export const metadata = {
  title: "Request an Event Quote",
  description: "Tell us about your event at Vanguard Golf Club — corporate outings, team building, holiday parties, and private groups in Dedham, MA. Same-day quotes.",
};

export default function EventInquiry() {
  return (
    <section className="section section-green">
      <div className="wrap narrow">
        <div className="sec-head center">
          <span className="eyebrow">Corporate &amp; private events</span>
          <h2>Ready to plan your event?</h2>
          <p>Send us your date and group size and we&rsquo;ll hold the date for 48 hours while you decide.</p>
        </div>
        <EventQuoteForm />
        <p style={{ textAlign: "center", marginTop: 28 }}>
          <Link href="/events" style={{ color: "var(--gold-bright)" }}>← Back to events</Link>
        </p>
      </div>
    </section>
  );
}
