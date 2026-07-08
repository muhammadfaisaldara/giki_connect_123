"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { ALLOWED_EMAIL_DOMAIN } from "@/lib/constants";

export default function SignupPage() {
  const { signup } = useAuth();
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await signup(name, email, password);
      setDone(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    return (
      <div className="mx-auto max-w-md px-4 py-24 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-brass">Almost there</p>
        <h1 className="mt-3 font-display text-2xl text-parchment">Check your inbox</h1>
        <p className="mt-3 text-sm text-parchment/70">
          We sent a verification link to <span className="text-parchment">{email}</span>.
          Once verified, log in to start using GIKI Connect.
        </p>
        <button
          onClick={() => router.push("/login")}
          className="mt-6 rounded bg-brass px-5 py-2.5 font-mono text-sm font-semibold text-ink-deep hover:bg-brass-light"
        >
          Go to login
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-brass">Join GIKI Connect</p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-parchment">
        Create your account
      </h1>
      <p className="mt-2 text-sm text-parchment/60">
        Only @{ALLOWED_EMAIL_DOMAIN} addresses can sign up.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <div>
          <label className="font-mono text-xs uppercase tracking-wider text-parchment/60">
            Full name
          </label>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 w-full rounded border border-parchment/20 bg-ink-light px-3 py-2.5 text-parchment focus:border-brass focus:outline-none"
          />
        </div>
        <div>
          <label className="font-mono text-xs uppercase tracking-wider text-parchment/60">
            GIKI email
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={`2025508@${ALLOWED_EMAIL_DOMAIN}`}
            className="mt-1 w-full rounded border border-parchment/20 bg-ink-light px-3 py-2.5 text-parchment placeholder:text-parchment/30 focus:border-brass focus:outline-none"
          />
        </div>
        <div>
          <label className="font-mono text-xs uppercase tracking-wider text-parchment/60">
            Password
          </label>
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1 w-full rounded border border-parchment/20 bg-ink-light px-3 py-2.5 text-parchment focus:border-brass focus:outline-none"
          />
        </div>

        {error && <p className="text-sm text-rust">{error}</p>}

        <button
          type="submit"
          disabled={busy}
          className="w-full rounded bg-brass px-5 py-2.5 font-mono text-sm font-semibold text-ink-deep hover:bg-brass-light disabled:opacity-60"
        >
          {busy ? "Creating account…" : "Create account"}
        </button>
      </form>

      <p className="mt-4 text-sm text-parchment/60">
        Already have an account?{" "}
        <Link href="/login" className="text-brass hover:underline">
          Log in
        </Link>
      </p>
    </div>
  );
}
