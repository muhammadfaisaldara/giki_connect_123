"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { updateUserProfile } from "@/lib/firestoreHelpers";
import { DEPARTMENTS } from "@/lib/constants";
import AuthGate from "@/components/AuthGate";

function ProfileForm() {
  const { user, profile, setProfile } = useAuth();
  const [name, setName] = useState(profile?.name || "");
  const [department, setDepartment] = useState(profile?.department || "");
  const [bio, setBio] = useState(profile?.bio || "");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    try {
      await updateUserProfile(user.uid, { name, department, bio });
      setProfile({ ...profile, name, department, bio });
      setSaved(true);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="mx-auto max-w-lg px-4 py-12">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-brass">Your profile</p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-parchment">{profile?.name}</h1>
      <p className="mt-1 font-mono text-sm text-parchment/50">{user.email}</p>

      <form onSubmit={handleSave} className="mt-8 space-y-4">
        <div>
          <label className="font-mono text-xs uppercase tracking-wider text-parchment/60">
            Display name
          </label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 w-full rounded border border-parchment/20 bg-ink-light px-3 py-2.5 text-parchment focus:border-brass focus:outline-none"
          />
        </div>
        <div>
          <label className="font-mono text-xs uppercase tracking-wider text-parchment/60">
            Department
          </label>
          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="mt-1 w-full rounded border border-parchment/20 bg-ink-light px-3 py-2.5 text-parchment focus:border-brass focus:outline-none"
          >
            <option value="">Select…</option>
            {DEPARTMENTS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="font-mono text-xs uppercase tracking-wider text-parchment/60">
            Short bio
          </label>
          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            rows={3}
            className="mt-1 w-full resize-none rounded border border-parchment/20 bg-ink-light px-3 py-2.5 text-parchment focus:border-brass focus:outline-none"
          />
        </div>
        {saved && <p className="text-sm text-indus-light">Saved.</p>}
        <button
          disabled={saving}
          className="rounded bg-brass px-5 py-2.5 font-mono text-sm font-semibold text-ink-deep hover:bg-brass-light disabled:opacity-60"
        >
          {saving ? "Saving…" : "Save changes"}
        </button>
      </form>
    </div>
  );
}

export default function ProfilePage() {
  return (
    <AuthGate>
      <ProfileForm />
    </AuthGate>
  );
}
