export const ALLOWED_EMAIL_DOMAIN =
  process.env.NEXT_PUBLIC_ALLOWED_EMAIL_DOMAIN || "giki.edu.pk";

export const AUTO_APPROVE_HOURS = 24;

export const FORUM_CATEGORIES = [
  { slug: "academics", label: "Academics", blurb: "Courses, professors, exam prep, project help." },
  { slug: "hostel-life", label: "Hostel Life", blurb: "Room-mates, mess food, hostel rules, laundry." },
  { slug: "clubs-societies", label: "Clubs & Societies", blurb: "IEEE, ACM, dramatics, GIKI Music Society, and more." },
  { slug: "lost-and-found", label: "Lost & Found", blurb: "Lost your ID card again? Post it here." },
  { slug: "marketplace", label: "Marketplace", blurb: "Buy, sell, or give away books, cycles, gadgets." },
  { slug: "general", label: "General Chatter", blurb: "Anything else on your mind." },
];

export const DEPARTMENTS = [
  "Faculty of Computer Science & Engineering",
  "Faculty of Electrical Engineering",
  "Faculty of Mechanical Engineering",
  "Faculty of Material Science & Engineering",
  "Faculty of Civil Engineering",
  "Faculty of Management Sciences",
];
