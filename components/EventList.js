import Link from "next/link";
import { EVENTS } from "@/lib/site";
import EventCalendar from "@/components/EventCalendar";

// "What's on" — the month calendar plus upcoming event cards. Lives on /calendar.
export default function EventList() {
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = [...EVENTS].filter((e) => (e.endDate || e.date) >= today).sort((a, b) => a.date.localeCompare(b.date));
  return (
    <>
      {EVENTS.length > 0 && <EventCalendar events={EVENTS} />}
      {upcoming.length === 0 ? (
        <p style={{ color: "var(--ink-soft)" }}>
          No events on the calendar right now — check back soon, or{" "}
          <Link href="/contact" style={{ color: "var(--gold)" }}>get in touch</Link> to plan your own.
        </p>
      ) : (
        <div className="ev-grid">
          {upcoming.map((e) => {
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
                        <a key={s.date} href={s.link} className="ev-link" target="_blank" rel="noopener">{s.label} →</a>
                      ))}
                    </div>
                  ) : e.link && (
                    <Link href={e.link} className="ev-link" target={external ? "_blank" : undefined} rel={external ? "noopener" : undefined}>
                      {e.linkLabel || "Register →"}
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </>
  );
}
