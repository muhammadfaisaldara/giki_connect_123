"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import {
  fetchForumPost,
  fetchForumReplies,
  addForumReply,
} from "@/lib/firestoreHelpers";
import LoadingScreen from "@/components/LoadingScreen";

function formatDate(ts) {
  if (!ts?.toDate) return "";
  return ts.toDate().toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function ForumPostPage() {
  const { category, postId } = useParams();
  const { user } = useAuth();
  const [post, setPost] = useState(null);
  const [replies, setReplies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reply, setReply] = useState("");
  const [posting, setPosting] = useState(false);
  const [error, setError] = useState("");

  async function load() {
    setLoading(true);
    const [p, r] = await Promise.all([fetchForumPost(postId), fetchForumReplies(postId)]);
    setPost(p);
    setReplies(r);
    setLoading(false);
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [postId]);

  async function handleReply(e) {
    e.preventDefault();
    setError("");
    if (!reply.trim()) return;
    setPosting(true);
    try {
      await addForumReply({ postId, body: reply.trim(), user });
      setReply("");
      await load();
    } catch (e2) {
      setError(e2.message);
    } finally {
      setPosting(false);
    }
  }

  if (loading) return <LoadingScreen label="Loading post" />;
  if (!post)
    return (
      <div className="mx-auto max-w-3xl px-4 py-12">
        <p className="text-parchment/60">Post not found.</p>
      </div>
    );

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <Link
        href={`/forums/${category}`}
        className="font-mono text-xs text-parchment/50 hover:text-brass"
      >
        ← Back to category
      </Link>

      <article className="mt-4 rounded-sm border border-parchment/15 bg-ink-light p-6">
        <h1 className="font-display text-2xl font-semibold text-parchment">{post.title}</h1>
        <p className="mt-1 font-mono text-xs text-parchment/45">
          {post.authorName} · {formatDate(post.createdAt)}
        </p>
        <p className="mt-4 whitespace-pre-wrap text-parchment/85">{post.body}</p>
      </article>

      <h2 className="mt-8 font-display text-lg font-semibold text-parchment">
        {replies.length} {replies.length === 1 ? "reply" : "replies"}
      </h2>
      <div className="mt-4 space-y-3">
        {replies.map((r) => (
          <div key={r.id} className="rounded-sm border border-parchment/10 bg-ink px-4 py-3">
            <p className="whitespace-pre-wrap text-sm text-parchment/85">{r.body}</p>
            <p className="mt-1.5 font-mono text-xs text-parchment/40">
              {r.authorName} · {formatDate(r.createdAt)}
            </p>
          </div>
        ))}
      </div>

      {user ? (
        <form onSubmit={handleReply} className="mt-6">
          <textarea
            value={reply}
            onChange={(e) => setReply(e.target.value)}
            rows={3}
            placeholder="Write a reply…"
            className="w-full resize-none rounded border border-parchment/20 bg-ink-light px-3 py-2 text-parchment placeholder:text-parchment/30 focus:border-brass focus:outline-none"
          />
          {error && <p className="mt-1 text-sm text-rust">{error}</p>}
          <button
            disabled={posting}
            className="mt-2 rounded bg-brass px-5 py-2 font-mono text-sm font-semibold text-ink-deep hover:bg-brass-light disabled:opacity-60"
          >
            {posting ? "Posting…" : "Reply"}
          </button>
        </form>
      ) : (
        <p className="mt-6 text-sm text-parchment/60">Log in to reply.</p>
      )}
    </div>
  );
}
