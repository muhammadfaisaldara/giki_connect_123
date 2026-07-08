function parts(startAt) {
  if (!startAt) return { day: "--", month: "---", time: "" };
  const d = new Date(startAt);
  return {
    day: d.toLocaleDateString("en-GB", { day: "2-digit" }),
    month: d.toLocaleDateString("en-GB", { month: "short" }).toUpperCase(),
    time: d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }),
  };
}

export default function EventCard({ event, actions }) {
  const { day, month, time } = parts(event.startAt);
  return (
    <article className="flex gap-4 rounded-sm border border-parchment/15 bg-ink-light p-4">
      <div className="flex w-16 shrink-0 flex-col items-center justify-center rounded-sm bg-brass text-ink-deep">
        <span className="font-display text-2xl font-bold leading-none">{day}</span>
        <span className="font-mono text-[0.65rem] tracking-widest">{month}</span>
      </div>
      <div className="flex-1">
        <h3 className="font-display text-lg font-semibold text-parchment">{event.title}</h3>
        <p className="mt-1 text-sm text-parchment/75">{event.description}</p>
        <p className="mt-1.5 font-mono text-[0.68rem] text-parchment/45">
          {time && `${time} · `}
          {event.location}
        </p>
        {actions && <div className="mt-2">{actions}</div>}
      </div>
    </article>
  );
}
