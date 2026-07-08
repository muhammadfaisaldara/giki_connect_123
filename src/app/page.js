"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  fetchApprovedDiaryPosts,
  fetchApprovedPhotos,
  fetchAnnouncements,
} from "@/lib/firestoreHelpers";
import DiaryEntryCard from "@/components/DiaryEntryCard";
import PhotoCard from "@/components/PhotoCard";
import AnnouncementCard from "@/components/AnnouncementCard";

function TowerSchematic() {
  return (
    <svg
      viewBox="0 0 320 420"
      className="h-full w-full"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g stroke="#C98A3B" strokeWidth="1.2" fill="none" opacity="0.9">
        <rect x="130" y="20" width="60" height="40" />
        <line x1="160" y1="20" x2="160" y2="0" />
        <rect x="110" y="60" width="100" height="24" />
        <rect x="120" y="84" width="80" height="230" />
        <circle cx="160" cy="150" r="34" />
        <line x1="160" y1="150" x2="160" y2="126" />
        <line x1="160" y1="150" x2="180" y2="150" />
        <circle cx="160" cy="150" r="3" fill="#C98A3B" />
        <line x1="120" y1="200" x2="200" y2="200" />
        <line x1="120" y1="250" x2="200" y2="250" />
        <rect x="60" y="314" width="200" height="16" />
        <rect x="40" y="330" width="240" height="60" />
        <line x1="60" y1="330" x2="60" y2="390" />
        <line x1="100" y1="330" x2="100" y2="390" />
        <line x1="140" y1="330" x2="140" y2="390" />
        <line x1="180" y1="330" x2="180" y2="390" />
        <line x1="220" y1="330" x2="220" y2="390" />
        <line x1="260" y1="330" x2="260" y2="390" />
      </g>
      <text x="20" y="410" fill="#EFE7D6" opacity="0.5" fontFamily="monospace" fontSize="11">
        FIG. 01 — CLOCK TOWER, LOGIK · 34.07°N 72.64°E
      </text>
    </svg>
  );
}

export default function HomePage() {
  const [diary, setDiary] = useState([]);
  const [photos, setPhotos] = useState([]);
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const [d, p, a] = await Promise.all([
          fetchApprovedDiaryPosts(),
          fetchApprovedPhotos(),
          fetchAnnouncements(),
        ]);
        setDiary(d.slice(0, 3));
        setPhotos(p.slice(0, 3));
        setNotices(a.slice(0, 2));
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <div>
      {/* HERO */}
      <section className="border-b border-parchment/10">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 py-14 md:grid-cols-5 md:py-20">
          <div className="md:col-span-3">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-brass">
              Est. 1993 · Topi, Swabi, KP
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-parchment md:text-5xl">
              One logbook for everything happening at GIKI.
            </h1>
            <p className="mt-5 max-w-xl text-parchment/75">
              A guide to the campus, a photo wall curated by students, a daily
              log of what actually happened today, notices, events and
              forums — built by a student, for every GIK-ian.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/signup"
                className="rounded bg-brass px-5 py-2.5 font-mono text-sm font-semibold text-ink-deep hover:bg-brass-light"
              >
                Join with your GIKI email
              </Link>
              <Link
                href="/guide"
                className="rounded border border-parchment/25 px-5 py-2.5 font-mono text-sm text-parchment/85 hover:border-brass hover:text-brass"
              >
                Read the campus guide
              </Link>
            </div>
          </div>
          <div className="hidden md:col-span-2 md:block h-[340px]">
            <TowerSchematic />
          </div>
        </div>
      </section>

      {/* FEED TEASERS */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
          <div>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-xl font-semibold text-parchment">
                Latest day log
              </h2>
              <Link href="/diary" className="font-mono text-xs text-brass hover:underline">
                View all →
              </Link>
            </div>
            <div className="space-y-4">
              {loading && <p className="font-mono text-xs text-parchment/40">Loading…</p>}
              {!loading && diary.length === 0 && (
                <p className="text-sm text-parchment/50">No approved entries yet — be the first to write one.</p>
              )}
              {diary.map((d) => (
                <DiaryEntryCard key={d.id} entry={d} />
              ))}
            </div>
          </div>

          <div>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-xl font-semibold text-parchment">
                Photo wall
              </h2>
              <Link href="/gallery" className="font-mono text-xs text-brass hover:underline">
                View all →
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-1">
              {!loading && photos.length === 0 && (
                <p className="text-sm text-parchment/50 col-span-2">No approved photos yet.</p>
              )}
              {photos.map((p) => (
                <PhotoCard key={p.id} photo={p} />
              ))}
            </div>
          </div>

          <div>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-xl font-semibold text-parchment">
                Notices
              </h2>
              <Link href="/announcements" className="font-mono text-xs text-brass hover:underline">
                View all →
              </Link>
            </div>
            <div className="space-y-4">
              {!loading && notices.length === 0 && (
                <p className="text-sm text-parchment/50">No notices posted yet.</p>
              )}
              {notices.map((n) => (
                <AnnouncementCard key={n.id} announcement={n} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
