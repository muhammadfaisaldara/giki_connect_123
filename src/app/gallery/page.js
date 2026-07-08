"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import {
  fetchApprovedPhotos,
  fetchPhotosByUser,
  uploadPhoto,
} from "@/lib/firestoreHelpers";
import PhotoCard from "@/components/PhotoCard";
import StampBadge from "@/components/StampBadge";
import LoadingScreen from "@/components/LoadingScreen";

const MAX_FILE_MB = 8;

export default function GalleryPage() {
  const { user } = useAuth();
  const [photos, setPhotos] = useState([]);
  const [mine, setMine] = useState([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState("wall");
  const [file, setFile] = useState(null);
  const [caption, setCaption] = useState("");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function loadAll() {
    setLoading(true);
    try {
      const approved = await fetchApprovedPhotos();
      setPhotos(approved);
      if (user) {
        const own = await fetchPhotosByUser(user.uid);
        setMine(own);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  async function handleUpload(e) {
    e.preventDefault();
    setError("");
    setNotice("");
    if (!file) {
      setError("Choose a photo to upload first.");
      return;
    }
    if (file.size > MAX_FILE_MB * 1024 * 1024) {
      setError(`Please keep photos under ${MAX_FILE_MB}MB.`);
      return;
    }
    setUploading(true);
    try {
      await uploadPhoto({ file, caption, user });
      setNotice("Uploaded! It'll show on the wall once the admin approves it.");
      setFile(null);
      setCaption("");
      await loadAll();
    } catch (e2) {
      setError(e2.message);
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-brass">Photo log</p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-parchment">
        The GIKI photo wall
      </h1>
      <p className="mt-2 max-w-2xl text-sm text-parchment/65">
        Campus, events, sunsets over the Indus, hostel mischief — upload it.
        Every photo is reviewed by the admin before it goes public.
      </p>

      {user ? (
        <form
          onSubmit={handleUpload}
          className="mt-8 rounded-sm border border-parchment/15 bg-ink-light p-5"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <div className="flex-1">
              <label className="font-mono text-xs uppercase tracking-wider text-parchment/60">
                Photo (max {MAX_FILE_MB}MB)
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
                className="mt-1 w-full text-sm text-parchment/70 file:mr-3 file:rounded file:border-0 file:bg-brass file:px-3 file:py-1.5 file:font-mono file:text-xs file:font-semibold file:text-ink-deep"
              />
            </div>
            <div className="flex-1">
              <label className="font-mono text-xs uppercase tracking-wider text-parchment/60">
                Caption (optional)
              </label>
              <input
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder="Sunset from the hostel roof"
                className="mt-1 w-full rounded border border-parchment/20 bg-ink px-3 py-2 text-sm text-parchment placeholder:text-parchment/30 focus:border-brass focus:outline-none"
              />
            </div>
            <button
              disabled={uploading}
              className="rounded bg-brass px-5 py-2.5 font-mono text-sm font-semibold text-ink-deep hover:bg-brass-light disabled:opacity-60"
            >
              {uploading ? "Uploading…" : "Submit for review"}
            </button>
          </div>
          {error && <p className="mt-2 text-sm text-rust">{error}</p>}
          {notice && <p className="mt-2 text-sm text-indus-light">{notice}</p>}
        </form>
      ) : (
        <p className="mt-8 text-sm text-parchment/60">
          Log in with your GIKI email to upload photos.
        </p>
      )}

      <div className="mt-10 flex gap-1 border-b border-parchment/15">
        <button
          onClick={() => setView("wall")}
          className={`tab-cut px-4 py-2 font-mono text-xs uppercase tracking-wider ${
            view === "wall" ? "bg-brass text-ink-deep font-semibold" : "text-parchment/60"
          }`}
        >
          Photo wall
        </button>
        {user && (
          <button
            onClick={() => setView("mine")}
            className={`tab-cut px-4 py-2 font-mono text-xs uppercase tracking-wider ${
              view === "mine" ? "bg-brass text-ink-deep font-semibold" : "text-parchment/60"
            }`}
          >
            My uploads
          </button>
        )}
      </div>

      <div className="mt-8">
        {loading ? (
          <LoadingScreen label="Loading photos" />
        ) : view === "wall" ? (
          photos.length === 0 ? (
            <p className="text-sm text-parchment/50">
              Nothing approved yet — uploads will appear here once reviewed.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {photos.map((p) => (
                <PhotoCard key={p.id} photo={p} />
              ))}
            </div>
          )
        ) : mine.length === 0 ? (
          <p className="text-sm text-parchment/50">You haven't uploaded anything yet.</p>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {mine.map((p) => (
              <PhotoCard key={p.id} photo={p} actions={<StampBadge status={p.status} />} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
