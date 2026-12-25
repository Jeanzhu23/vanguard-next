// ─────────────────────────────────────────────────────────────
// EDIT YOUR SITE-WIDE INFO HERE. Changing a link here updates it
// everywhere on the site automatically.
// ─────────────────────────────────────────────────────────────

export const WHOOSH = {
  book: "https://app.whoosh.io/patron/club/vanguard-golf-club/agenda/vanguard-golf-club/today",
  login: "https://app.whoosh.io/patron/club/vanguard-golf-club/agenda/vanguard-golf-club/today",
  store: "https://app.whoosh.io/patron/club/vanguard-golf-club/store",
  memberships: "https://app.whoosh.io/patron/club/vanguard-golf-club/store/memberships",
  lessons: "https://app.whoosh.io/patron/club/vanguard-golf-club/lessons/vanguard-golf-club",
  tour: "https://app.whoosh.io/patron/club/vanguard-golf-club/lessons/vanguard-golf-club",
};

export const GIFT_CARDS = "https://app.squareup.com/gift/ML4A6MF6GTKQZ/order";
export const INSTAGRAM = "https://www.instagram.com/vanguardgolfclub";
export const FACEBOOK = "https://www.facebook.com/vanguardgolfclub/";
export const APP_IOS = "https://apps.apple.com/us/app/whoosh-member-app/id1610151814";
export const APP_ANDROID =
  "https://play.google.com/store/apps/details?id=com.whoosh.whooshpatronapp&hl=en_US";

export const FORMS = {
  contact: "https://formspree.io/f/xeebydqn",
  event: "https://formspree.io/f/xgojgqeb",
  junior: "https://formspree.io/f/xrengjev",
  tour: "https://formspree.io/f/xjyblwpr",
};

export const CLUB = {
  name: "Vanguard Golf Club",
  address: "110 Stergis Way, Dedham, MA 02026",
  phone: "(781) 818-0666",
  email: "info@vanguardgolfclub.com",
  hours: "Open 24/7",
  tagline: "Great golf, no off‑season. A year-round indoor golf club in Dedham, MA.",
};

export const NAV = [
  { href: "/the-club", label: "The Club" },
  { href: "/membership", label: "Membership" },
  { href: "/lessons", label: "Lessons" },
  { href: "/leagues", label: "Leagues" },
  { href: "/junior-golf", label: "Junior Golf" },
  { href: "/fitness", label: "Fitness" },
  { href: "/events", label: "Events" },
  { href: "/calendar", label: "Calendar" },
  { href: "/contact", label: "Contact" },
];

// Membership tiers — edit prices/features here, they update on the page.
export const TIERS = [
  {
    tag: "Performance · Monthly", name: "The Regular", price: "$375", per: "/mo", featured: false,
    url: WHOOSH.memberships + "?membershipId=MembershipPackage%3A1c676933-ca7e-4f93-b9cd-dac9270f7d26",
    features: ["Unlimited gym, short-game area & putting green", "8 TrackMan bay hours every month",
      "Priority booking — reserve bays up to 7 days ahead", "Extra sim hours at $35/hr + member rate on lessons",
      "Locker access & showers", "3 guest passes + member-only events"],
  },
  {
    tag: "Family · Monthly", name: "The Family", price: "$500", per: "/mo", featured: true, badge: "Most popular",
    url: WHOOSH.memberships + "?membershipId=MembershipPackage%3A04fa5a40-0282-476f-a711-f6e8f22778dc",
    features: ["Two parents + up to two juniors on one membership", "10 TrackMan hours per month, shared as a family",
      "Extra sim hours at $35/hr + member rate on lessons", "First access to junior program registration",
      "Locker access & showers", "3 guest passes + member-only events"],
  },
  {
    tag: "Junior · Monthly", name: "The Junior", price: "$325", per: "/mo", featured: false,
    url: WHOOSH.memberships + "?membershipId=MembershipPackage%3A0c5fb259-0ee3-44c5-87be-bef952161970",
    features: ["Unlimited short-game area & putting green", "8 TrackMan bay hours every month",
      "Priority booking — reserve bays up to 7 days ahead", "Extra sim hours at $35/hr + member rate on lessons",
      "Locker access", "First access to junior program registration"],
  },
];

export const ANNUAL = [
  {
    tag: "Performance · Annual", name: "Annual Performance", price: "$4,188", per: "/yr", featured: false,
    url: WHOOSH.memberships + "?membershipId=MembershipPackage%3A61c291ff-f3bc-414f-92a6-b9ee022b50d4",
    features: ["Everything in The Regular", "Unlimited TrackMan hours — no monthly cap",
      "12 months of access", "Member rate on lessons",
      "Locker access & showers", "Guest passes + member-only events"],
  },
  {
    tag: "Family · Annual", name: "Annual Family Founding", price: "$6,000", per: "/yr", featured: true, badge: "Founding offer",
    url: WHOOSH.memberships + "?membershipId=MembershipPackage%3A9fec61ee-8c21-4228-bb94-75066977c14c",
    features: ["Two parents + up to two juniors on one membership", "Everything in Annual Performance, for the whole family",
      "Unlimited TrackMan hours — no monthly cap", "12 months of access",
      "Locker access & showers", "Founding-member pricing — limited availability"],
  },
];

export const PACKAGES = [
  {
    name: "Par · 5-Pack", price: "$300", note: "5 sim hours · $60/hr", best: false,
    url: "https://app.whoosh.io/patron/club/vanguard-golf-club/store/packages?packageId=StandardPackage%3A370a8683-7293-43cf-ad64-b5cc8b3f99b7",
  },
  {
    name: "Birdie · 10-Pack", price: "$600", note: "10 sim hours · $60/hr", best: false,
    url: "https://app.whoosh.io/patron/club/vanguard-golf-club/store/packages?packageId=StandardPackage%3A826dbedb-5368-4a64-ba1e-ad071c7941a0",
  },
  {
    name: "Eagle · 20-Pack", price: "$1,100", note: "20 sim hours · $55/hr", best: true, badge: "Best value",
    url: "https://app.whoosh.io/patron/club/vanguard-golf-club/store/packages?packageId=StandardPackage%3A2754de5a-7cba-432f-ae34-adae029be11c",
  },
];

// LESSON PACKS — prepaid private-lesson bundles sold in the Whoosh package store, shown on /lessons.
// Add `price: "$___"` to show a price in place of the lesson count.
const STORE = "https://app.whoosh.io/patron/club/vanguard-golf-club/store/packages";
export const LESSON_PACKS = [
  {
    name: "5-Lesson Pack", coach: "Coach Jonah Dupuis", count: "5 lessons",
    note: "Five private TrackMan lessons with a plan built around your game.",
    url: STORE + "?packageId=StandardPackage%3A7416056d-2fcc-4b80-ad9f-83bcbf02ee31",
  },
  {
    name: "Buy 10, Get 1 Free", coach: "Coach Jonah Dupuis", count: "11 lessons", best: true, badge: "1 lesson free",
    note: "Ten private lessons plus an eleventh on us. The best value for lasting change.",
    url: STORE + "?packageId=StandardPackage%3A6b60ba50-1f04-495d-a668-2fb6927d2603",
  },
  {
    name: "5-Lesson Pack", coach: "Coach Rick McCready", count: "5 lessons",
    note: "Five private TrackMan lessons with Golf Digest's #1 teacher in Massachusetts.",
    url: STORE + "?packageId=StandardPackage%3Ab57ed764-4ab9-4155-9be5-6d4eebbb64e1",
  },
  {
    name: "Buy 10, Get 1 Free", coach: "Coach Rick McCready", count: "11 lessons", best: true, badge: "1 lesson free",
    note: "Ten private lessons plus an eleventh on us with Golf Digest's #1 teacher in Massachusetts.",
    url: STORE + "?packageId=StandardPackage%3A2d279b74-6a67-434a-bda1-0910e37cd453",
  },
];

// JUNIOR GYM PACKAGES — prepaid gym sessions with James, sold in the Whoosh package store. Shown on /junior-golf and /lessons.
export const JUNIOR_GYM_PACKS = [
  { label: "4 sessions", note: "Four junior strength and movement sessions in the gym with James Ashcroft.", url: STORE + "?packageId=StandardPackage%3Affac4100-1a38-4aef-8676-66566bf4eb53" },
  { label: "12 sessions", note: "Twelve sessions for steady gains in speed, mobility, and strength with James.", url: STORE + "?packageId=StandardPackage%3Aec17bef9-ba5d-4dc6-9570-6f1df72c724c" },
];

// ONE-DAY PASS — try the club for a day. Shown on /membership and the home page band.
export const DAY_PASS = {
  name: "One-Day Pass",
  price: "$99",
  per: "per person",
  url: "https://app.whoosh.io/patron/club/vanguard-golf-club/store/packages?packageId=StandardPackage%3A4da329cf-e3c7-48ea-9cbf-883ec56bacd1",
  headline: "Three hours of golf, all under one roof.",
  items: [
    { time: "1 hour", title: "Simulator", copy: "Play world-famous courses or dial in your swing on TrackMan." },
    { time: "1 hour", title: "Putting", copy: "Sharpen your stroke on our PuttView green." },
    { time: "1 hour", title: "Chipping", copy: "Work your short game on the biggest indoor chipping green in New England." },
  ],
  credit: "Love it? Join within 7 days and we\u2019ll credit your pass toward your membership.",
};

export const COACHES = [
  {
    name: "Shawn Hester", role: "Golf Coach", image: "/img/coaches/shawn.jpg",
    bio: "Golf Digest #1 Teacher in Massachusetts and GOLF Magazine Top Teacher. 3× New England PGA Teacher of the Year, PGA since 1995, Titleist advisory staff. Has coached PGA TOUR players and guided two amateurs to the Masters.",
    cta: "Book with Shawn",
  },
  {
    name: "Jonah Dupuis", role: "Golf Coach", image: "/img/coaches/jonah.jpg",
    bio: "Eastern Connecticut State golfer, PING All-Region 1, and part of the program's first NCAA Championship appearance. Assistant Golf Professional at TPC Boston. Uses TrackMan and data-driven coaching across full swing, short game, and on-course play.",
    cta: "Book with Jonah",
  },
  {
    name: "Rick McCready", role: "Golf Coach", image: "/img/coaches/rick.jpg",
    bio: "30+ years coaching, former Division I golfer at Colgate, Head Coach at Milton High School, and a Lead Coach with First Tee of Massachusetts. Specializes in short game and building strong fundamentals for new and recreational golfers.",
    cta: "Book with Rick",
  },
  {
    name: "James Ashcroft, DPT", role: "Gym & Performance Training", image: "/img/coaches/james.jpg",
    bio: "Founder of Tour Physio & Performance; licensed PT with 12+ years' experience. Board Certified in Orthopedic PT, CSCS, TPI Medical Level 2, TPI Power Level 3. Golf-specific training that adds distance and keeps you pain-free.",
    cta: "Book gym training",
  },
];

export const FAQ = [
  ["When are you open?", "Always. Vanguard is open 24/7 — book online and play at 6am or midnight."],
  ["Do I have to be a member to play?", "No. Anyone can book a bay online; members get better rates, priority booking, and discounts."],
  ["How do I book a lesson?", "Pick a coach on the Lessons page and book online — members get a discounted rate."],
  ["Do you allow outside food for events?", "Yes — outside catering is welcome for private events."],
  ["What ages do you coach?", "Ages 5 and up, from first-timers to college-bound competitors."],
];

// ─────────────────────────────────────────────────────────────
// CORPORATE — event packages, prepaid corporate packs, add-ons.
// Shown on /events. Prices are "from" prices; exact pricing goes in the quote.
// ─────────────────────────────────────────────────────────────
export const EVENT_PACKAGES = [
  { name: "Executive Networking", guests: "10–15 guests", price: "$750", perGuest: "About $50–75 per guest",
    items: ["Soft drinks, water & coffee included", "3–4 TrackMan bays", "2 hours of simulator access", "Putting competition setup", "Event staff support", "Basic scoring & leaderboard"] },
  { name: "Team Building", guests: "20–30 guests", price: "$1,500", feat: true, badge: "Most popular", perGuest: "About $50–75 per guest",
    items: ["Soft drinks, water & coffee included", "5–6 TrackMan bays", "2.5 hours of event time", "Multiple competition stations", "Digital leaderboard", "Event host & scoring support", "Putting & chipping challenges"] },
  { name: "Premium Facility Buyout", guests: "35+ guests", price: "$3,000",
    priceNote: "Mon–Wed & daytime · from $4,000 Thu–Sat evenings", perGuest: "About $60–85 per guest",
    items: ["Soft drinks, water & coffee included", "Full facility access", "All 10 TrackMan bays", "3 hours of event time", "Full tournament setup", "Live leaderboard management", "Dedicated event staff", "Presentation / awards area"] },
];

export const CORPORATE_PACKS = [
  { name: "Starter", price: "$2,600", hours: "50 pooled bay hours", rate: "$52/hr",
    items: ["One company account", "Valid 12 months", "Up to 2 bays at a time"] },
  { name: "Team", price: "$4,800", hours: "100 pooled bay hours", rate: "$48/hr", feat: true, badge: "Most popular",
    items: ["One company account", "Valid 12 months", "Up to 2 bays at a time", "10% off one event"] },
  { name: "Executive", price: "$8,800", hours: "200 pooled bay hours", rate: "$44/hr",
    items: ["One company account", "Valid 12 months", "Up to 2 bays at a time", "Includes an Executive Networking event"] },
];

export const CORPORATE_TERMS = [
  "Hours are loaded onto one account in your company's name; your team books through it",
  "Every booking covers up to four players — employees or clients",
  "Name one or two administrators to manage bookings and access",
  "Weekday evening and weekend bookings are limited to 2 hours each",
  "Paid in advance; hours are valid for 12 months from purchase",
];

// Food tiers — per guest, added to any package. Prices are "from"; exact menu in the quote.
export const FOOD_TIERS = [
  { name: "Light", price: "$12", per: "per guest",
    desc: "Snack and shareable platters from Pressed Café — the right call for a two-hour networking event." },
  { name: "Classic", price: "$20", per: "per guest", feat: true,
    desc: "Pressed Café boxed lunches — sandwiches, salads, and bowls — ready when your group arrives." },
  { name: "Premium", price: "$30", per: "per guest",
    desc: "A full catered spread for holiday parties and buyouts, from Pressed Café or the caterer of your choice." },
];
export const FOOD_RULES = [
  "Soft drinks, water, and coffee are included with every package",
  "Food packages start at 10 guests; final count and menu confirmed 48 hours before your event",
  "Prefer another caterer or your own? Always welcome — we'll handle setup and coordination",
];

export const BOOKING_STEPS = [
  ["Tell us your date and group size", "We send a quote the same day and hold the date for 48 hours."],
  ["A 50% deposit reserves it", "The balance is due on the day of the event."],
  ["Our host runs the show", "Setup, contests, and scoring are handled. You arrive and play."],
];
export const EVENT_FORMATS = [
  ["Closest to the pin", "One swing, one target — anyone can win it."],
  ["Longest drive", "The crowd favorite. Big screens, big numbers."],
  ["Team scramble", "Mixed-ability teams play a real course together."],
];

export const EVENT_ADDONS = [
  "Coach-led instruction", "Trophies & prizes", "Company branding on screens",
  "Extra hours", "Extra guests",
];

// ─────────────────────────────────────────────────────────────
// UPCOMING EVENTS — edit this list to update the calendar.
// Delete past events so the page never looks stale.
// date: use YYYY-MM-DD so they sort correctly.
// tag:  League | Tournament | Social | Junior | Clinic | Corporate
// ─────────────────────────────────────────────────────────────
export const EVENTS = [
  {
    date: "2026-12-01",
    endDate: "2026-12-19",
    dates: ["2026-12-01", "2026-12-02", "2026-12-05", "2026-12-08", "2026-12-15", "2026-12-19"],
    time: "December series — Tue, Wed & Sat",
    title: "Women's Clinics — Small-Group Golf for All Levels",
    shortTitle: "Women's Clinics",
    lesson: true,
    tag: "Clinic",
    image: "/img/events/womens-clinic-green.jpg",
    desc: "One-hour small-group clinics for women of all skill levels with Coach Rick McCready: grip, setup, and contact, then full swing, chipping, and putting on TrackMan and the short game green. $40 per session; groups of five. Tuesdays 1–2 & 6–7 PM (Dec 1, 8, 15) · Wednesday Dec 2, 4–5 & 7–8 PM · Saturdays 9–10 & 10–11 AM (Dec 5, 19).",
    sessions: [
      { date: "2026-12-01", label: "Tue Dec 1", time: "1:00 – 2:00 PM · 6:00 – 7:00 PM", link: "https://app.whoosh.io/patron/club/vanguard-golf-club/events" },
      { date: "2026-12-02", label: "Wed Dec 2", time: "4:00 – 5:00 PM · 7:00 – 8:00 PM", link: "https://app.whoosh.io/patron/club/vanguard-golf-club/events" },
      { date: "2026-12-05", label: "Sat Dec 5", time: "9:00 – 10:00 AM · 10:00 – 11:00 AM", link: "https://app.whoosh.io/patron/club/vanguard-golf-club/events" },
      { date: "2026-12-08", label: "Tue Dec 8", time: "1:00 – 2:00 PM · 6:00 – 7:00 PM", link: "https://app.whoosh.io/patron/club/vanguard-golf-club/events" },
      { date: "2026-12-15", label: "Tue Dec 15", time: "1:00 – 2:00 PM · 6:00 – 7:00 PM", link: "https://app.whoosh.io/patron/club/vanguard-golf-club/events" },
      { date: "2026-12-19", label: "Sat Dec 19", time: "9:00 – 10:00 AM · 10:00 – 11:00 AM", link: "https://app.whoosh.io/patron/club/vanguard-golf-club/events" },
    ],
    link: "https://app.whoosh.io/patron/club/vanguard-golf-club/event-detail/Event%3Abe4c0ba6-28d4-4af3-88cc-4b9207166ab2",
    linkLabel: "Sign up →",
  },
  {
    date: "2026-12-01",
    endDate: "2026-12-15",
    dates: ["2026-12-01", "2026-12-08", "2026-12-15"],
    time: "Tuesdays Dec 1, 8 & 15, 4:00 – 5:00 PM",
    dayTime: "4:00 – 5:00 PM",
    title: "HS Girls Short Game Clinic",
    shortTitle: "HS Girls Clinic",
    lesson: true,
    tag: "Junior",
    image: "/img/events/short-game-clinic.jpg",
    desc: "A one-hour chipping and putting clinic for high school girls (ages 13–19) with Coach Rick McCready in the short game area. Technique, distance control, and getting up and down around the green. $50; groups of four.",
    sessions: [
      { date: "2026-12-01", label: "Tue Dec 1", link: "https://app.whoosh.io/patron/club/vanguard-golf-club/event-detail/Event%3A1d737efb-6294-4339-8ec0-0cd181de0f3a" },
      { date: "2026-12-08", label: "Tue Dec 8", link: "https://app.whoosh.io/patron/club/vanguard-golf-club/event-detail/Event%3A36074cde-a1e6-4ff8-ac67-3c5827e2b8b5" },
      { date: "2026-12-15", label: "Tue Dec 15", link: "https://app.whoosh.io/patron/club/vanguard-golf-club/event-detail/Event%3Acfcc444b-b8e0-4997-be17-85d9bf96cbf9" },
    ],
    linkLabel: "Sign up →",
  },
  {
    date: "2026-12-20",
    time: "Sunday Dec 20, 4:00 – 5:00 PM",
    dayTime: "4:00 – 5:00 PM",
    title: "Driver Clinic — Consistency, Distance & Optimization",
    shortTitle: "Driver Clinic",
    lesson: true,
    tag: "Clinic",
    image: "/img/events/driver-clinic.jpg",
    desc: "Hit more fairways and pick up real yards off the tee. A one-hour adult group clinic with Coach Jonah Dupuis in Bay 9, built around the three things that make a great driver: consistency, distance, and optimization. All skill levels welcome; six spots.",
    link: "https://app.whoosh.io/patron/club/vanguard-golf-club/event-detail/Event%3A70bd9a6f-620a-4f4c-af7d-bc8849b57f81",
    linkLabel: "Sign up →",
  },

  // To add a future event, copy this format (delete the // marks):
  // {
  //   date: "2026-10-01",              // YYYY-MM-DD
  //   endDate: "2026-10-22",           // optional — for multi-date events; keeps it listed until this date
  //   dates: ["2026-10-01", "2026-10-08"], // optional — every day it runs, so the calendar marks each one
  //   shortTitle: "Thu League",        // optional — short label for the calendar chip
  //   dayTime: "6:30 – 8:00 PM",       // optional — time shown in the calendar when `time` is a summary
  //   sessions: [                      // optional — one sign-up link per date (use instead of `link`)
  //     { date: "2026-10-01", label: "Thu Oct 1", time: "6:30 – 8:00 PM", link: "https://app.whoosh.io/..." },
  //   ],
  //   time: "6:30 PM",
  //   title: "Thursday Night League",
  //   tag: "League",                   // League | Tournament | Social | Junior | Clinic | Corporate
  //   image: "/img/events/flyer.jpg",  // optional — put the flyer or photo in public/img/events/
  //   fit: "contain",                  // optional — use for flyers so the whole poster shows; omit for photos
  //   lesson: true,                    // optional — also show it under "Group lessons" on the Lessons page
  //   desc: "2-person teams. Sign up solo and we'll match you.",
  //   link: "/contact",                // optional — adds a gold link to the row
  //   linkLabel: "Sign up →",          // optional — link text
  // },
];

// ─────────────────────────────────────────────────────────────
// LEAGUE LEADERBOARD — update weekly during the season.
// Set `active: false` in the off-season and the page will show
// a "season starting soon" message instead of stale standings.
// standingsUrl: paste your TrackMan/Whoosh public standings link.
// ─────────────────────────────────────────────────────────────
export const LEAGUE = {
  active: false,
  season: "Fall 2026",
  week: "Week 4 of 10",
  updated: "Updated weekly",
  standingsUrl: "", // ← paste the TrackMan/Whoosh standings link here
  teams: [
    // { pos: 1, name: "Team name", pts: 42 },
    // { pos: 2, name: "Team name", pts: 39 },
  ],
};
// ─────────────────────────────────────────────────────────────
// JUNIOR GOLF — everything on /junior-golf lives here.
// Three programs: Beginner, Intermediate, Elite (by invitation).
// Set a program's `price` to "" to hide the price.
// ─────────────────────────────────────────────────────────────

export const juniorHero = {
  eyebrow: "Junior Golf",
  headline: "Where junior golfers grow, in every season.",
  subhead:
    "Three levels. One clear pathway. From a child's very first swing to college-bound competition.",
  intro:
    "Golf shouldn't stop when the weather turns. Inside our Dedham facility, juniors train year-round with the best technology in the game and coaches who care about every player, not just every swing. Each lesson comes with follow-up and a practice plan, so your child always knows what to work on next. Whether they're picking up a club for the first time or chasing a college roster spot, there is a place for them here and a clear next step when they're ready for more.",
  cta: { label: "Request an evaluation →", href: "/junior-golf/evaluation" },
};

export const juniorPathway = {
  eyebrow: "The Junior Pathway",
  headline: "Three levels. One pathway. Every junior placed by a coach.",
  intro:
    "No one guesses where a child belongs. Every junior starts with a short, coach-led evaluation, and our staff recommends the level that fits. As players progress, they move up.",
  footnote:
    "Beginners who progress move up to Intermediate. Top-performing Intermediate players may be invited to join Elite.",
};

export const juniorPrograms = [
  {
    id: "beginner",
    level: 1,
    name: "Beginner Program",
    tagline: "Skills · Confidence · Love of the game",
    summary: "One or two group sessions a week for juniors new to golf. No experience needed.",
    price: "From $200",
    per: "/ month",
    headline: "Learn the game the right way, from the very first swing.",
    subtagline: "Real skills, real confidence, and a lasting love for the game.",
    intro:
      "The Beginner Program is for juniors who are brand new to golf or still early in their development. In a small, friendly group, players learn the basics the right way: grip, setup, posture, alignment, and a swing they can repeat, plus the short game skills that turn practice into scores. It is structured, it is fun, and no experience is needed.",
    weeklyTitle: "What sessions cover",
    weekly: [
      ["Group golf lesson (60 minutes)", "Swing fundamentals in our TrackMan bays, with instant feedback on every shot."],
      ["Group short game lesson (60 minutes)", "Chipping and putting on PuttView and in the short game area."],
    ],
    facts: [["1 session / week", "$200 / month"], ["2 sessions / week", "$400 / month"], ["Session", "60 minutes"], ["Coach to players", "1:6"]],
    gainsTitle: "What your junior will gain",
    gains: [
      "A confident, repeatable swing built on sound fundamentals",
      "Short game skills to chip and putt with purpose",
      "On-course readiness: the basics of rules, etiquette, and pace of play",
      "A clear next step toward the Intermediate Program when ready",
    ],
    note: "Junior membership is not included in the program fee, but highly recommended for practice between lessons.",
    cta: { label: "Enroll in Beginner →", href: "/junior-golf/evaluation" },
  },
  {
    id: "intermediate",
    level: 2,
    name: "Intermediate Program",
    tagline: "Consistency · Strategy · Strength",
    summary: "Two group lessons a week for players with the fundamentals who are ready for more structure, strategy, and strength.",
    price: "From $600",
    per: "/ month",
    headline: "Sharpen the game. Build the player.",
    subtagline: "More structure, more feedback, more consistent training.",
    intro:
      "The Intermediate Program is our advanced junior development program for players who have the fundamentals and are ready for the next step. Two group sessions each week, led by our senior teaching professionals, build consistency, course strategy, and the strength behind a faster, more stable swing. It is designed for committed juniors preparing for tournament play or advancement into the Elite Program.",
    whoFor: [
      "Juniors with demonstrated skill and a commitment to improving",
      "Players who have progressed through the Beginner Program, or show equivalent ability",
      "Families committed to structured, high-performance development",
    ],
    weekly: [
      ["Group golf lesson (60 minutes)", "Full swing, short game, and course strategy with Shawn or Jonah on TrackMan, in a small group."],
      ["Group fitness training (60 minutes)", "Strength, mobility, and movement on TPI principles, Saturdays at 9:00 AM."],
    ],
    facts: [["Price", "From $600 / month"], ["Schedule", "2× per week"], ["Session", "60 minutes"], ["Coach to players", "1:4"]],
    experience: [
      "Full swing mechanics and shot shaping",
      "Precision short game with putting analytics",
      "Course management and decision-making",
      "Pre-shot routines and handling pressure",
      "Tournament preparation and competitive simulation",
    ],
    gainsTitle: "Desired outcomes",
    gains: [
      "A tournament-ready competitive skill set",
      "Self-directed practice habits and goal-setting discipline",
      "A strong mental game and competitive temperament",
      "Readiness for advancement into the Elite Program by invitation",
    ],
    note: "Private lessons can be added to the program. Junior membership is not included in the program fee, but highly recommended for practice between sessions.",
    cta: { label: "Request an evaluation →", href: "/junior-golf/evaluation" },
  },
  {
    id: "elite",
    level: 3,
    name: "Elite Program",
    label: "By invitation only",
    tagline: "Train · Measure · Compete · Develop",
    summary: "Year-round competitive training for tournament and college-bound juniors. By invitation only.",
    price: "",
    priceNote: "Quoted at evaluation",
    headline: "The training home for New England's elite juniors.",
    subtagline: "Train · Measure · Compete · Develop",
    intro:
      "The Elite Program is a year-round training environment for serious juniors competing in tournaments and high school golf, and preparing for college recruiting. While other players wait for spring, Elite players train through the winter at Vanguard, so they start the season ahead of the field. Every candidate completes an evaluation; the coaching staff extends invitations based on results, work ethic, and competitive readiness.",
    whoFor: [
      "Juniors committed to year-round competitive development",
      "Players pursuing college golf recruitment and placement",
      "Athletes who have shown excellence through the Intermediate Program or equivalent competitive play",
      "Families ready to invest in a comprehensive, long-term development program",
    ],
    structureTitle: "How it's structured",
    structure: [
      "12-week training blocks, four times a year, with TrackMan baseline testing and re-testing every block",
      "Two 90-minute team sessions a week: Player Development, and Performance & Competition",
      "A weekly private lesson with a senior-level teaching professional",
      "Weekly golf fitness on TPI principles",
      "On-course training in season at some of the region's most prestigious private clubs and championship-caliber venues",
      "Groups capped at six players per coach",
    ],
    nextBlock: {
      title: "Winter block — now enrolling",
      rows: [
        ["Team sessions", "Tue & Thu, 6:00–7:30 PM"],
        ["Fitness", "Sat, 10:00 AM"],
      ],
    },
    experienceTitle: "Beyond the swing",
    experience: [
      "Mental performance and nutrition",
      "Tournament planning and post-event review",
      "The monthly Elite Order of Merit",
      "An end-of-block Player Card for every athlete",
      "College recruiting workshops",
    ],
    gainsTitle: "Desired outcomes",
    gains: [
      "A tournament-proven skill set at the regional level and beyond",
      "College recruitment readiness, with a clear plan through commitment",
      "Self-directed training habits and professional-level discipline",
      "A strong mental game and competitive resilience",
    ],
    note: "Full junior membership and the end-of-block Player Card are included.",
    cta: { label: "Request an Elite evaluation →", href: "/junior-golf/evaluation" },
  },
];

export const juniorMembership = {
  eyebrow: "Junior membership",
  headline: "Practice between lessons. That's where the progress happens.",
  intro:
    "A junior membership gives your child the run of the club between coaching sessions, so what they learn on Monday is still there on Thursday. It is included with the Elite Program and highly recommended for Beginner and Intermediate players.",
  perks: [
    { label: "24/7 club access", caption: "Train before school, after practice, or any hour in between" },
    { label: "8 complimentary TrackMan sessions every month", caption: "Simulator time to sharpen what they learn in lessons" },
    { label: "Unlimited chipping and putting", caption: "Open access to the short game area and putting studio, every day" },
    { label: "Unlimited gym access", caption: "The full TPI performance training space, whenever they need it" },
  ],
  price: "$325 / month",
  cta: { label: "Buy junior membership →", href: WHOOSH.memberships + "?membershipId=MembershipPackage%3A0c5fb259-0ee3-44c5-87be-bef952161970", external: true },
};

export const juniorGetStarted = {
  eyebrow: "How to get started",
  headline: "Every junior begins with an evaluation.",
  intro:
    "A coach spends time with your child on TrackMan, the short game area, and the putting studio, then recommends the program that fits. Evaluations are available weekdays and weekends, and a tour of the facility is always welcome.",
  steps: [
    ["Request an evaluation", "Tell us a little about your junior and when you're generally available."],
    ["Get placed", "Our coaches recommend the level that fits your child's game and goals."],
    ["Start training", "Weekly coaching, measurable progress, and a clear path to the next level."],
  ],
  cta: { label: "Request an evaluation →", href: "/junior-golf/evaluation" },
};

// ─────────────────────────────────────────────────────────────
// FITNESS / PERFORMANCE GYM — Tour Physio & Performance (/fitness)
// ─────────────────────────────────────────────────────────────
export const FITNESS = {
  partnerName: "Tour Physio & Performance",
  partnerUrl: "https://www.tourphysiogolf.com/vanguard",
  bookUrl:
    "https://app.whoosh.io/patron/club/vanguard-golf-club/lessons/vanguard-golf-club/instructor/StaffProfile%3A5aa71b0a-5e61-40a4-9c37-7259f7d78131",
  discoveryCallUrl: "https://www.tourphysiogolf.com/discovery-call",
  startDate: "the week of November 2",

  hero: {
    eyebrow: "Fitness · Tour Physio & Performance",
    title: "A better swing starts with a stronger body.",
    copy:
      "Golf performance training inside Vanguard, led by our official performance partner, Tour Physio & Performance. Small groups of five or fewer, every program built from your own assessment.",
  },

  announcement: {
    tag: "Now enrolling · Starts the week of Nov 2",
    title: "Junior & high school small groups are open.",
    copy:
      "Tour Physio & Performance is launching golf performance group training right here at Vanguard. Our first junior and high school groups (ages 12 and up) are filling now, and opening group times are limited. More times, including adult groups, arrive after Thanksgiving.",
  },

  assessments: {
    intro:
      "Every athlete starts with a Golf Performance Assessment so the program can be built around their goals and their body. Vanguard members receive 50% off, and members who commit to the 12-week program have the assessment fee credited toward their training package.",
    items: [
      {
        name: "Foundational Golf Assessment",
        length: "55 min",
        who: "New Vanguard members, within 45 days of joining the club",
        price: "$99",
        was: "$199",
      },
      {
        name: "Complete Performance Assessment",
        length: "About 2 hrs",
        who: "All Vanguard members, ongoing. Includes TrackMan data and swing video review",
        price: "$149",
        was: "$299",
      },
    ],
  },

  pricing: {
    intro:
      "Pick your weekly frequency. Training packages are billed every 4 weeks, and the 12-week commitment saves up to $60 per month. A re-assessment is included every 12 weeks when you train two or more times per week.",
    rows: [
      { freq: "Up to 1× per week", sessions: "4 sessions per 4 weeks", open: "$240", commit: "$180" },
      { freq: "Up to 2× per week", sessions: "8 sessions per 4 weeks", open: "$380", commit: "$340" },
      { freq: "Up to 3× per week", sessions: "12 sessions per 4 weeks", open: "$460", commit: "$420" },
    ],
    juniorMovers: {
      title: "Junior Movers (ages 8–12)",
      copy:
        "A play-based athletic development group. No assessment required and no commitment.",
      prices: ["Drop-in $50", "4 sessions $160", "12 sessions $400"],
    },
  },

  schedule: {
    intro: "Sessions begin the week of November 2. Each high school group is capped at 5 athletes and runs 60 minutes.",
    rows: [
      { day: "Monday", time: "4:00 PM", group: "H.S. / Junior Group (12+)" },
      { day: "Monday", time: "5:00 PM", group: "Junior Movers (ages 8–12)" },
      { day: "Tuesday", time: "6:00 PM", group: "H.S. / Junior Group (12+)" },
      { day: "Wednesday", time: "4:00 PM", group: "H.S. / Junior Group (12+)" },
      { day: "Wednesday", time: "5:00 PM", group: "Junior Movers (ages 8–12) · more times coming soon" },
      { day: "Thursday", time: "6:00 PM", group: "H.S. / Junior Group (12+)" },
    ],
    upcomingTitle: "Starting in December",
    upcoming: [
      { day: "Saturday", time: "8:00 AM", group: "Adult Small Group" },
      { day: "Saturday", time: "9:00 AM", group: "H.S. / Collegiate Small Group (ages 12+)" },
      { day: "Weekdays", time: "TBA", group: "Additional Adult Small Group classes" },
    ],
    oneOnOne: {
      title: "1-on-1 training",
      copy: "Private sessions scheduled around your needs and coach availability.",
    },
  },

  whoFor: [
    "Junior and high school golfers ages 12 and up who want to hit it farther, get stronger, and build confidence",
    "Players working toward a high school team, junior tournaments, or college golf",
    "Golfers who want a fully personalized program built around their body rather than a generic workout",
    "Players who want to stay healthy and pain-free through a long season",
  ],

  steps: [
    {
      title: "Book your discounted assessment",
      copy: "Reserve your Golf Performance Assessment through the Vanguard app. Every athlete starts here so the program fits their goals and their body.",
    },
    {
      title: "Commit to 12 weeks",
      copy: "Sign up for the 12-week program and your assessment fee is applied toward your training package.",
    },
    {
      title: "Choose your training days",
      copy: "Pick the group days and times that work for you and start the week of November 2.",
    },
  ],

  faq: [
    {
      q: "Do I have to commit to Monday/Wednesday or Tuesday/Thursday?",
      a: "No. Most athletes do best training 2 to 3 times per week, and you can choose whichever group days and times work for you on a week-by-week basis.",
    },
    {
      q: "What about holidays or tournament travel?",
      a: "No problem. If you need to pause your training package for holiday or golf travel, just let Tour Physio know in advance. They want you to get full use of every session you've paid for.",
    },
    {
      q: "Will more group times be added?",
      a: "Yes. As the program grows through the fall, Tour Physio plans to open several more group times and options, including adult groups after Thanksgiving.",
    },
    {
      q: "I have more questions. Who do I talk to?",
      a: "Book a quick discovery call with Joe, Tour Physio & Performance's office manager.",
    },
  ],
};
