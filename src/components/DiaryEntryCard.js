function formatLogDate(ts) {
  if (!ts?.toDate) return "TODAY";
  return ts
    .toDate()
    .toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })
    .toUpperCase();
}

export default function DiaryEntryCard({ entry, actions }) {
  return (
    <article className="stitched-top rounded-sm border border-parchment/15 bg-parchment px-5 pt-6 pb-5 text-ink shadow-sm">
      <div className="mb-2 flex items-center justify-between">
        <span className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-ink/50">
          Day Log — {formatLogDate(entry.createdAt)}
        </span>
        {entry.mood && (
          <span className="font-mono text-[0.68rem] text-indus">{entry.mood}</span>
        )}
      </div>
      <p className="font-display text-[1.05rem] leading-relaxed text-ink/90 whitespace-pre-wrap">
        {entry.text}
      </p>
      <div className="mt-3 flex items-center justify-between">
        <span className="font-mono text-xs text-ink/50">— {entry.authorName}</span>
      </div>
      {actions && <div className="mt-3">{actions}</div>}
    </article>
  );
}
