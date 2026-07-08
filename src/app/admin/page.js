"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import AuthGate from "@/components/AuthGate";
import PhotoCard from "@/components/PhotoCard";
import DiaryEntryCard from "@/components/DiaryEntryCard";
import AnnouncementCard from "@/components/AnnouncementCard";
import EventCard from "@/components/EventCard";
import LoadingScreen from "@/components/LoadingScreen";
import {
  fetchPendingPhotos,
  reviewPhoto,
  deletePhoto,
  fetchPendingDiaryPosts,
  reviewDiaryPost,
  deleteDiaryPost,
  fetchAnnouncements,
  createAnnouncement,
  deleteAnnouncement,
  fetchEvents,
  createEvent,
  deleteEvent,
} from "@/lib/firestoreHelpers";

const TABS = ["Pending photos", "Pending day log", "Announcements", "Events"];

function AdminDashboard() {
  const { user } = useAuth();
  const [tab, setTab] = useState(TABS[0]);
  const [pendingPhotos, setPendingPhotos] = useState([]);
  const [pendingDiary, setPendingDiary] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  async function loadAll() {
    setLoading(true);
    const [pp, pd, an, ev] = await Promise.all([
      fetchPendingPhotos(),
      fetchPendingDiaryPosts(),
      fetchAnnouncements(),
      fetchEvents(),
    ]);
    setPendingPhotos(pp);
    setPendingDiary(pd);
    setAnnouncements(an);
    setEvents(ev);
    setLoading(false);
  }

  useEffect(() => {
    loadAll();
  }, []);

  async function handlePhotoApprove(photo) {
    await reviewPhoto(photo.id, true);
    setPendingPhotos((prev) => prev.filter((p) => p.id !== photo.id));
  }

  async function handlePhotoReject(photo) {
    await deletePhoto(photo);
    setPendingPhotos((prev) => prev.filter((p) => p.id !== photo.id));
  }

  async function handleDiaryApprove(entry) {
    await reviewDiaryPost(entry.id, true);
    setPendingDiary((prev) => prev.filter((e) => e.id !== entry.id));
  }

  async function handleDiaryReject(entry) {
    await deleteDiaryPost(entry.id);
    setPendingDiary((prev) => prev.filter((e) => e.id !== entry.id));
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-rust">Admin</p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-parchment">
        Moderation & posting
      </h1>
      <p className="mt-2 text-sm text-parchment/60">
        Pending items auto-approve after 24 hours if you don't act — review
        regularly to keep the wall clean.
      </p>

      <div className="mt-8 flex flex-wrap gap-1 border-b border-parchment/15">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`tab-cut px-4 py-2 font-mono text-xs uppercase tracking-wider ${
              tab === t ? "bg-rust text-parchment font-semibold" : "text-parchment/60"
            }`}
          >
            {t}
            {t === "Pending photos" && pendingPhotos.length > 0 && ` (${pendingPhotos.length})`}
            {t === "Pending day log" && pendingDiary.length > 0 && ` (${pendingDiary.length})`}
          </button>
        ))}
      </div>

      <div className="mt-8">
        {loading ? (
          <LoadingScreen label="Loading admin data" />
        ) : tab === "Pending photos" ? (
          pendingPhotos.length === 0 ? (
            <p className="text-sm text-parchment/50">No photos waiting for review.</p>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {pendingPhotos.map((p) => (
                <PhotoCard
                  key={p.id}
                  photo={p}
                  actions={
                    <div className="flex gap-2">
                      <button
                        onClick={() => handlePhotoApprove(p)}
                        className="rounded bg-indus px-3 py-1.5 font-mono text-xs font-semibold text-ink-deep hover:bg-indus-light"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handlePhotoReject(p)}
                        className="rounded border border-rust px-3 py-1.5 font-mono text-xs text-rust hover:bg-rust hover:text-parchment"
                      >
                        Reject & delete
                      </button>
                    </div>
                  }
                />
              ))}
            </div>
          )
        ) : tab === "Pending day log" ? (
          pendingDiary.length === 0 ? (
            <p className="text-sm text-parchment/50">No day log entries waiting for review.</p>
          ) : (
            <div className="space-y-4">
              {pendingDiary.map((e) => (
                <DiaryEntryCard
                  key={e.id}
                  entry={e}
                  actions={
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleDiaryApprove(e)}
                        className="rounded bg-indus px-3 py-1.5 font-mono text-xs font-semibold text-ink-deep hover:bg-indus-light"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleDiaryReject(e)}
                        className="rounded border border-rust px-3 py-1.5 font-mono text-xs text-rust hover:bg-rust hover:text-parchment"
                      >
                        Reject & delete
                      </button>
                    </div>
                  }
                />
              ))}
            </div>
          )
        ) : tab === "Announcements" ? (
          <AnnouncementsAdmin
            user={user}
            announcements={announcements}
            onChange={loadAll}
          />
        ) : (
          <EventsAdmin user={user} events={events} onChange={loadAll} />
        )}
      </div>
    </div>
  );
}

function AnnouncementsAdmin({ user, announcements, onChange }) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [pinned, setPinned] = useState(false);
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;
    setBusy(true);
    try {
      await createAnnouncement({ title: title.trim(), body: body.trim(), pinned, user });
      setTitle("");
      setBody("");
      setPinned(false);
      await onChange();
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <form
        onSubmit={handleSubmit}
        className="rounded-sm border border-parchment/15 bg-ink-light p-5"
      >
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Notice title"
          className="w-full rounded border border-parchment/20 bg-ink px-3 py-2 text-parchment placeholder:text-parchment/30 focus:border-brass focus:outline-none"
        />
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          rows={3}
          placeholder="Details…"
          className="mt-3 w-full resize-none rounded border border-parchment/20 bg-ink px-3 py-2 text-parchment placeholder:text-parchment/30 focus:border-brass focus:outline-none"
        />
        <div className="mt-3 flex items-center justify-between">
          <label className="flex items-center gap-2 font-mono text-xs text-parchment/70">
            <input type="checkbox" checked={pinned} onChange={(e) => setPinned(e.target.checked)} />
            Pin to top
          </label>
          <button
            disabled={busy}
            className="rounded bg-brass px-5 py-2 font-mono text-sm font-semibold text-ink-deep hover:bg-brass-light disabled:opacity-60"
          >
            {busy ? "Posting…" : "Post notice"}
          </button>
        </div>
      </form>

      <div className="mt-6 space-y-4">
        {announcements.map((a) => (
          <AnnouncementCard
            key={a.id}
            announcement={a}
            actions={
              <button
                onClick={() => deleteAnnouncement(a.id).then(onChange)}
                className="font-mono text-xs text-rust hover:underline"
              >
                Delete
              </button>
            }
          />
        ))}
      </div>
    </div>
  );
}

function EventsAdmin({ user, events, onChange }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [startAt, setStartAt] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim() || !startAt) return;
    setBusy(true);
    try {
      await createEvent({
        title: title.trim(),
        description: description.trim(),
        location: location.trim(),
        startAt,
        user,
      });
      setTitle("");
      setDescription("");
      setLocation("");
      setStartAt("");
      await onChange();
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 gap-3 rounded-sm border border-parchment/15 bg-ink-light p-5 sm:grid-cols-2"
      >
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Event title"
          className="rounded border border-parchment/20 bg-ink px-3 py-2 text-parchment placeholder:text-parchment/30 focus:border-brass focus:outline-none sm:col-span-2"
        />
        <input
          type="datetime-local"
          value={startAt}
          onChange={(e) => setStartAt(e.target.value)}
          className="rounded border border-parchment/20 bg-ink px-3 py-2 text-parchment focus:border-brass focus:outline-none"
        />
        <input
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Location"
          className="rounded border border-parchment/20 bg-ink px-3 py-2 text-parchment placeholder:text-parchment/30 focus:border-brass focus:outline-none"
        />
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={2}
          placeholder="Description"
          className="resize-none rounded border border-parchment/20 bg-ink px-3 py-2 text-parchment placeholder:text-parchment/30 focus:border-brass focus:outline-none sm:col-span-2"
        />
        <button
          disabled={busy}
          className="rounded bg-brass px-5 py-2 font-mono text-sm font-semibold text-ink-deep hover:bg-brass-light disabled:opacity-60 sm:col-span-2"
        >
          {busy ? "Adding…" : "Add event"}
        </button>
      </form>

      <div className="mt-6 space-y-4">
        {events.map((e) => (
          <EventCard
            key={e.id}
            event={e}
            actions={
              <button
                onClick={() => deleteEvent(e.id).then(onChange)}
                className="font-mono text-xs text-rust hover:underline"
              >
                Delete
              </button>
            }
          />
        ))}
      </div>
    </div>
  );
}

export default function AdminPage() {
  return (
    <AuthGate adminOnly>
      <AdminDashboard />
    </AuthGate>
  );
}
