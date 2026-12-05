import Link from "next/link";
import EventList from "@/components/EventList";

export const metadata = {
  title: "Calendar — Leagues, Clinics & Events",
  description: "What's on at Vanguard Golf Club in Dedham, MA — leagues, clinics, junior programs, and member socials. Sign up online.",
};

export default function Calendar() {
  return (
    <>
      <section className="page-hero">
        <img className="bg" src="/img/hero-events.jpg" alt="" />
        <div className="wrap">
          <span className="eyebrow">What&rsquo;s on</span>
          <h1>Upcoming at Vanguard.</h1>
          <p>Leagues, tournaments, clinics, and member socials — there&rsquo;s always something happening. Members get first access.</p>
        </div>
      </section>
      <section className="section section-cream">
        <div className="wrap">
          <EventList />
          <p style={{ marginTop: 32, color: "var(--ink-soft)", fontSize: 15 }}>
            Planning something for your company or group?{" "}
            <Link href="/events" style={{ color: "var(--gold)", fontWeight: 600 }}>See event packages →</Link>
          </p>
        </div>
      </section>
    </>
  );
}
