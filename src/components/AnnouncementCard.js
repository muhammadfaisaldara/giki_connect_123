function formatDate(ts) {
  if (!ts?.toDate) return "";
  return ts.toDate().toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function AnnouncementCard({ announcement, actions }) {
  return (
    <article
      className={`rounded-sm border-l-4 bg-ink-light p-4 ${
        announcement.pinned ? "border-brass" : "border-indus"
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-display text-lg font-semibold text-parchment">
          {announcement.title}
        </h3>
        {announcement.pinned && (
          <span className="font-mono text-[0.65rem] uppercase tracking-wider text-brass">
            Pinned
          </span>
        )}
      </div>
      <p className="mt-1.5 whitespace-pre-wrap text-sm text-parchment/80">
        {announcement.body}
      </p>
      <p className="mt-2 font-mono text-[0.68rem] text-parchment/40">
        {announcement.createdByName} · {formatDate(announcement.createdAt)}
      </p>
      {actions && <div className="mt-2">{actions}</div>}
    </article>
  );
}
