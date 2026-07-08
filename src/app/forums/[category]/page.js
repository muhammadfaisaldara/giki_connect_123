"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { FORUM_CATEGORIES } from "@/lib/constants";
import { fetchForumPosts, createForumPost } from "@/lib/firestoreHelpers";
import LoadingScreen from "@/components/LoadingScreen";

function formatDate(ts) {
  if (!ts?.toDate) return "";
  return ts.toDate().toLocaleDateString("en-GB", { day: "2-digit", month: "short" });
}

export default function ForumCategoryPage() {
  const { category } = useParams();
  const { user } = useAuth();
  const meta = FORUM_CATEGORIES.find((c) => c.slug === category);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [posting, setPosting] = useState(false);
  const [error, setError] = useState("");

  async function load() {
    setLoading(true);
    setPosts(await fetchForumPosts(category));
    setLoading(false);
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (!title.trim() || !body.trim()) {
      setError("Add both a title and some text.");
      return;
    }
    setPosting(true);
    try {
      await createForumPost({ category, title: title.trim(), body: body.trim(), user });
      setTitle("");
      setBody("");
      await load();
    } catch (e2) {
      setError(e2.message);
    } finally {
      setPosting(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <Link href="/forums" className="font-mono text-xs text-parchment/50 hover:text-brass">
        ← All forums
      </Link>
      <h1 className="mt-2 font-display text-3xl font-semibold text-parchment">
        {meta?.label || category}
      </h1>
      {meta?.blurb && <p className="mt-1 text-sm text-parchment/60">{meta.blurb}</p>}

      {user ? (
        <form
          onSubmit={handleSubmit}
          className="mt-8 rounded-sm border border-parchment/15 bg-ink-light p-5"
        >
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Post title"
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
            {error && <p className="text-sm text-rust">{error}</p>}
            <button
              disabled={posting}
              className="ml-auto rounded bg-brass px-5 py-2 font-mono text-sm font-semibold text-ink-deep hover:bg-brass-light disabled:opacity-60"
            >
              {posting ? "Posting…" : "Post"}
            </button>
          </div>
        </form>
      ) : (
        <p className="mt-8 text-sm text-parchment/60">Log in to start a discussion.</p>
      )}

      <div className="mt-8 divide-y divide-parchment/10 border-y border-parchment/10">
        {loading ? (
          <LoadingScreen label="Loading posts" />
        ) : posts.length === 0 ? (
          <p className="py-6 text-sm text-parchment/50">No posts yet in this category.</p>
        ) : (
          posts.map((p) => (
            <Link
              key={p.id}
              href={`/forums/${category}/${p.id}`}
              className="flex items-center justify-between gap-3 py-4 hover:bg-parchment/5"
            >
              <div>
                <p className="font-display text-base font-medium text-parchment">{p.title}</p>
                <p className="mt-0.5 font-mono text-xs text-parchment/45">
                  {p.authorName} · {formatDate(p.createdAt)}
                </p>
              </div>
              <span className="shrink-0 font-mono text-xs text-parchment/50">
                {p.replyCount || 0} replies
              </span>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
