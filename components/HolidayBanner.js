"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

// Slim banner shown at the top of /events through the date below. Edit `until` to extend.
const until = "2026-12-31";

export default function HolidayBanner() {
  const [show, setShow] = useState(false);
  useEffect(() => { setShow(new Date().toISOString().slice(0, 10) <= until); }, []);
  if (!show) return null;
  return (
    <div className="holiday-banner">
      <div className="wrap">
        <span><strong>Holiday parties at Vanguard.</strong> December dates are still open for groups of 10 or more.</span>
        <Link href="/events/inquiry" className="holiday-cta">Request a quote →</Link>
      </div>
    </div>
  );
}
