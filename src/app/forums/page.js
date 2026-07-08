import Link from "next/link";
import { FORUM_CATEGORIES } from "@/lib/constants";

export default function ForumsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-brass">Discussion</p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-parchment">Forums</h1>
      <p className="mt-2 max-w-2xl text-sm text-parchment/65">
        Ask, vent, sell, warn — organised so the hostel-life chatter doesn't
        drown out the academics questions.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {FORUM_CATEGORIES.map((c) => (
          <Link
            key={c.slug}
            href={`/forums/${c.slug}`}
            className="group rounded-sm border border-parchment/15 bg-ink-light p-5 transition-colors hover:border-brass"
          >
            <h2 className="font-display text-lg font-semibold text-parchment group-hover:text-brass">
              {c.label}
            </h2>
            <p className="mt-1.5 text-sm text-parchment/65">{c.blurb}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
