"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { fetchEvents } from "@/lib/firestoreHelpers";
import EventCard from "@/components/EventCard";
import LoadingScreen from "@/components/LoadingScreen";

export default function EventsPage() {
  const { isAdmin } = useAuth();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const all = await fetchEvents();
      const now = Date.now();
      setEvents(all.filter((e) => !e.startAt || new Date(e.startAt).getTime() >= now - 86400000));
      setLoading(false);
    })();
  }, []);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <div className="flex items-center justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-brass">What's on</p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-parchment">
            Upcoming events
          </h1>
        </div>
        {isAdmin && (
          <Link
            href="/admin"
            className="rounded border border-brass px-4 py-2 font-mono text-xs text-brass hover:bg-brass hover:text-ink-deep"
          >
            + New event
          </Link>
        )}
      </div>

      <div className="mt-8 space-y-4">
        {loading ? (
          <LoadingScreen label="Loading events" />
        ) : events.length === 0 ? (
          <p className="text-sm text-parchment/50">Nothing scheduled right now.</p>
        ) : (
          events.map((e) => <EventCard key={e.id} event={e} />)
        )}
      </div>
    </div>
  );
}
