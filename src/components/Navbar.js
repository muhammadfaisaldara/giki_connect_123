"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";

const LINKS = [
  { href: "/guide", label: "Guide" },
  { href: "/gallery", label: "Gallery" },
  { href: "/diary", label: "Day Log" },
  { href: "/announcements", label: "Notices" },
  { href: "/events", label: "Events" },
  { href: "/forums", label: "Forums" },
];

function ClockTowerMark() {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 26 26"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect x="11" y="2" width="4" height="6" fill="#C98A3B" />
      <rect x="7" y="7" width="12" height="3" fill="#EFE7D6" />
      <rect x="9" y="10" width="8" height="12" fill="#EFE7D6" />
      <circle cx="13" cy="15" r="2.6" stroke="#16233D" strokeWidth="1.1" fill="#C98A3B" />
      <rect x="6" y="22" width="14" height="2" fill="#EFE7D6" />
    </svg>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const { user, profile, isAdmin, logout } = useAuth();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  async function handleLogout() {
    await logout();
    router.push("/");
  }

  return (
    <header className="sticky top-0 z-50 border-b border-parchment/10 bg-ink-deep/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <ClockTowerMark />
          <span className="font-display text-lg font-semibold tracking-tight text-parchment">
            GIKI Connect
          </span>
        </Link>

        <nav className="hidden lg:flex items-end gap-1">
          {LINKS.map((link) => {
            const active = pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`tab-cut px-4 pt-2 pb-2 font-mono text-[0.72rem] uppercase tracking-[0.12em] transition-colors ${
                  active
                    ? "bg-brass text-ink-deep font-semibold"
                    : "text-parchment/70 hover:bg-parchment/10 hover:text-parchment"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          {isAdmin && (
            <Link
              href="/admin"
              className={`tab-cut px-4 pt-2 pb-2 font-mono text-[0.72rem] uppercase tracking-[0.12em] transition-colors ${
                pathname.startsWith("/admin")
                  ? "bg-rust text-parchment font-semibold"
                  : "text-rust/80 hover:bg-rust/10"
              }`}
            >
              Admin
            </Link>
          )}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          {user ? (
            <>
              <Link
                href="/profile"
                className="font-mono text-xs text-parchment/70 hover:text-brass"
              >
                {profile?.name || user.email}
              </Link>
              <button
                onClick={handleLogout}
                className="rounded border border-parchment/25 px-3 py-1.5 font-mono text-xs text-parchment/80 hover:border-brass hover:text-brass"
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="font-mono text-xs text-parchment/80 hover:text-brass"
              >
                Log in
              </Link>
              <Link
                href="/signup"
                className="rounded bg-brass px-3 py-1.5 font-mono text-xs font-semibold text-ink-deep hover:bg-brass-light"
              >
                Join
              </Link>
            </>
          )}
        </div>

        <button
          className="lg:hidden text-parchment"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-parchment/10 bg-ink-deep px-4 pb-4">
          <nav className="flex flex-col gap-1 pt-2">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded px-2 py-2 font-mono text-sm text-parchment/80 hover:bg-parchment/10"
              >
                {link.label}
              </Link>
            ))}
            {isAdmin && (
              <Link
                href="/admin"
                onClick={() => setOpen(false)}
                className="rounded px-2 py-2 font-mono text-sm text-rust"
              >
                Admin
              </Link>
            )}
            <div className="mt-2 flex gap-2 border-t border-parchment/10 pt-3">
              {user ? (
                <>
                  <Link href="/profile" onClick={() => setOpen(false)} className="text-sm text-parchment/80">
                    {profile?.name || "Profile"}
                  </Link>
                  <button onClick={handleLogout} className="ml-auto text-sm text-brass">
                    Log out
                  </button>
                </>
              ) : (
                <>
                  <Link href="/login" onClick={() => setOpen(false)} className="text-sm text-parchment/80">
                    Log in
                  </Link>
                  <Link href="/signup" onClick={() => setOpen(false)} className="ml-auto text-sm text-brass">
                    Join
                  </Link>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
