export default function Footer() {
  return (
    <footer className="border-t border-parchment/10 bg-ink-deep">
      <div className="mx-auto max-w-6xl px-4 py-8 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="font-mono text-[0.7rem] uppercase tracking-[0.15em] text-parchment/40">
          GIKI Connect — built by students, for students · Topi, Swabi
        </p>
        <p className="font-mono text-[0.7rem] text-parchment/30">
          34.07°N 72.64°E · unofficial community project, not affiliated with GIKI administration
        </p>
      </div>
    </footer>
  );
}
