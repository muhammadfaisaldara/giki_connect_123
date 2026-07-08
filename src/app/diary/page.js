"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import {
  fetchApprovedDiaryPosts,
  fetchDiaryByUser,
  createDiaryPost,
} from "@/lib/firestoreHelpers";
import DiaryEntryCard from "@/components/DiaryEntryCard";
import StampBadge from "@/components/StampBadge";
import LoadingScreen from "@/components/LoadingScreen";

export default function DiaryPage() {
  const { user, profile } = useAuth();
  const [entries, setEntries] = useState([]);
  const [mine, setMine] = useState([]);
  const [view, setView] = useState("wall");
  const [loading, setLoading] = useState(true);
  const [text, setText] = useState("");
  const [mood, setMood] = useState("");
  const [posting, setPosting] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  async function loadAll() {
    setLoading(true);
    try {
      const approved = await fetchApprovedDiaryPosts();
      setEntries(approved);
      if (user) {
        const own = await fetchDiaryByUser(user.uid);
        setMine(own);
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  async function handlePost(e) {
    e.preventDefault();
    setError("");
    setNotice("");
    if (!text.trim()) {
      setError("Write something first.");
      return;
    }
    setPosting(true);
    try {
      await createDiaryPost({ text: text.trim(), mood, user });
      setNotice("Posted! It'll appear once the admin approves it.");
      setText("");
      setMood("");
      await loadAll();
    } catch (e2) {
      setError(e2.message);
    } finally {
      setPosting(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-brass">Day Log</p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-parchment">
        What happened today?
      </h1>
      <p className="mt-2 text-sm text-parchment/65">
        A shared journal of everyday GIKI moments — a surprise quiz, a hostel
        power cut, a win at the football ground. Write it down.
      </p>

      {user ? (
        <form
          onSubmit={handlePost}
          className="mt-8 rounded-sm border border-parchment/15 bg-ink-light p-5"
        >
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={4}
            placeholder={`So ${profile?.name?.split(" ")[0] || "today"}, what happened?`}
            className="w-full resize-none rounded border border-parchment/20 bg-ink px-3 py-2.5 text-parchment placeholder:text-parchment/30 focus:border-brass focus:outline-none"
          />
          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
            <input
              value={mood}
              onChange={(e) => setMood(e.target.value)}
              placeholder="Mood (optional) — e.g. exhausted, hyped, nostalgic"
              className="flex-1 rounded border border-parchment/20 bg-ink px-3 py-2 text-sm text-parchment placeholder:text-parchment/30 focus:border-brass focus:outline-none"
            />
            <button
              disabled={posting}
              className="rounded bg-brass px-5 py-2.5 font-mono text-sm font-semibold text-ink-deep hover:bg-brass-light disabled:opacity-60"
            >
              {posting ? "Posting…" : "Submit entry"}
            </button>
          </div>
          {error && <p className="mt-2 text-sm text-rust">{error}</p>}
          {notice && <p className="mt-2 text-sm text-indus-light">{notice}</p>}
        </form>
      ) : (
        <p className="mt-8 text-sm text-parchment/60">
          Log in with your GIKI email to write an entry.
        </p>
      )}

      <div className="mt-10 flex gap-1 border-b border-parchment/15">
        <button
          onClick={() => setView("wall")}
          className={`tab-cut px-4 py-2 font-mono text-xs uppercase tracking-wider ${
            view === "wall" ? "bg-brass text-ink-deep font-semibold" : "text-parchment/60"
          }`}
        >
          The log
        </button>
        {user && (
          <button
            onClick={() => setView("mine")}
            className={`tab-cut px-4 py-2 font-mono text-xs uppercase tracking-wider ${
              view === "mine" ? "bg-brass text-ink-deep font-semibold" : "text-parchment/60"
            }`}
          >
            My entries
          </button>
        )}
      </div>

      <div className="mt-8 space-y-4">
        {loading ? (
          <LoadingScreen label="Loading entries" />
        ) : view === "wall" ? (
          entries.length === 0 ? (
            <p className="text-sm text-parchment/50">No entries yet — write the first one.</p>
          ) : (
            entries.map((e) => <DiaryEntryCard key={e.id} entry={e} />)
          )
        ) : mine.length === 0 ? (
          <p className="text-sm text-parchment/50">You haven't written anything yet.</p>
        ) : (
          mine.map((e) => (
            <DiaryEntryCard key={e.id} entry={e} actions={<StampBadge status={e.status} />} />
          ))
        )}
      </div>
    </div>
  );
}
