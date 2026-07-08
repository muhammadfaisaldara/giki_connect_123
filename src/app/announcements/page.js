"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { fetchAnnouncements } from "@/lib/firestoreHelpers";
import AnnouncementCard from "@/components/AnnouncementCard";
import LoadingScreen from "@/components/LoadingScreen";

export default function AnnouncementsPage() {
  const { isAdmin } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      setItems(await fetchAnnouncements());
      setLoading(false);
    })();
  }, []);

  const pinned = items.filter((i) => i.pinned);
  const rest = items.filter((i) => !i.pinned);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <div className="flex items-center justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-brass">Notices</p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-parchment">
            Announcements
          </h1>
        </div>
        {isAdmin && (
          <Link
            href="/admin"
            className="rounded border border-brass px-4 py-2 font-mono text-xs text-brass hover:bg-brass hover:text-ink-deep"
          >
            + New notice
          </Link>
        )}
      </div>

      <div className="mt-8 space-y-4">
        {loading ? (
          <LoadingScreen label="Loading notices" />
        ) : items.length === 0 ? (
          <p className="text-sm text-parchment/50">No announcements yet.</p>
        ) : (
          <>
            {pinned.map((a) => (
              <AnnouncementCard key={a.id} announcement={a} />
            ))}
            {rest.map((a) => (
              <AnnouncementCard key={a.id} announcement={a} />
            ))}
          </>
        )}
      </div>
    </div>
  );
}
