"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { ALLOWED_EMAIL_DOMAIN } from "@/lib/constants";

export default function LoginPage() {
  const { login, resetPassword } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setInfo("");
    setBusy(true);
    try {
      await login(email, password);
      router.push("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function handleReset() {
    setError("");
    setInfo("");
    if (!email) {
      setError("Enter your email above first, then tap 'Forgot password'.");
      return;
    }
    try {
      await resetPassword(email);
      setInfo("Password reset email sent — check your inbox.");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-brass">Sign in</p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-parchment">
        Welcome back
      </h1>
      <p className="mt-2 text-sm text-parchment/60">
        Use your @{ALLOWED_EMAIL_DOMAIN} email address.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <div>
          <label className="font-mono text-xs uppercase tracking-wider text-parchment/60">
            Email
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={`you@${ALLOWED_EMAIL_DOMAIN}`}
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
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1 w-full rounded border border-parchment/20 bg-ink-light px-3 py-2.5 text-parchment focus:border-brass focus:outline-none"
          />
        </div>

        {error && <p className="text-sm text-rust">{error}</p>}
        {info && <p className="text-sm text-indus-light">{info}</p>}

        <button
          type="submit"
          disabled={busy}
          className="w-full rounded bg-brass px-5 py-2.5 font-mono text-sm font-semibold text-ink-deep hover:bg-brass-light disabled:opacity-60"
        >
          {busy ? "Signing in…" : "Log in"}
        </button>
      </form>

      <div className="mt-4 flex items-center justify-between text-sm">
        <button onClick={handleReset} className="text-parchment/60 hover:text-brass">
          Forgot password?
        </button>
        <Link href="/signup" className="text-brass hover:underline">
          Create account
        </Link>
      </div>
    </div>
  );
}
