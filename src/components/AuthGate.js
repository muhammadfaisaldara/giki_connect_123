"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import LoadingScreen from "./LoadingScreen";

export default function AuthGate({ children, adminOnly = false }) {
  const { user, isAdmin, loading } = useAuth();

  if (loading) return <LoadingScreen label="Checking your session" />;

  if (!user) {
    return (
      <div className="mx-auto max-w-md px-4 py-24 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-brass">
          Sign-in required
        </p>
        <h1 className="mt-3 font-display text-2xl text-parchment">
          Log in with your GIKI email to continue
        </h1>
        <Link
          href="/login"
          className="mt-6 inline-block rounded bg-brass px-5 py-2.5 font-mono text-sm font-semibold text-ink-deep hover:bg-brass-light"
        >
          Go to login
        </Link>
      </div>
    );
  }

  if (adminOnly && !isAdmin) {
    return (
      <div className="mx-auto max-w-md px-4 py-24 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-rust">
          Admin only
        </p>
        <h1 className="mt-3 font-display text-2xl text-parchment">
          This page is for the site admin.
        </h1>
      </div>
    );
  }

  return children;
}
