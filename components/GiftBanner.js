"use client";
import { GIFT_CARDS } from "@/lib/site";
import GiftIcon from "@/components/GiftIcon";
import { useEffect, useState } from "react";

// Site-wide holiday gift card bar, shown through the date below. Edit `until` to extend or remove.
const until = "2027-01-06";

export default function GiftBanner() {
  const [show, setShow] = useState(false);
  useEffect(() => { setShow(new Date().toISOString().slice(0, 10) <= until); }, []);
  if (!show) return null;
  return (
    <div className="gift-banner">
      <div className="wrap">
        <span><span className="gift-pill"><GiftIcon size={13} /> Holiday gift</span> <strong>The easiest gift for any golfer.</strong> E-gift cards in any amount — bought in two minutes, delivered by email instantly.</span>
        <a href={GIFT_CARDS} target="_blank" rel="noopener" className="gift-cta">Buy a gift card →</a>
      </div>
    </div>
  );
}
