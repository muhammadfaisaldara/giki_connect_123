"use client";

import Image from "next/image";

function formatDate(ts) {
  if (!ts?.toDate) return "";
  return ts.toDate().toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function PhotoCard({ photo, actions }) {
  return (
    <figure className="group overflow-hidden rounded-sm border border-parchment/15 bg-ink-light">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-ink-deep">
        <Image
          src={photo.imageUrl}
          alt={photo.caption || "GIKI campus photo"}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <figcaption className="p-3">
        {photo.caption && (
          <p className="font-body text-sm text-parchment/90">{photo.caption}</p>
        )}
        <div className="mt-1.5 flex items-center justify-between">
          <span className="font-mono text-[0.68rem] text-parchment/45">
            {photo.uploadedByName} · {formatDate(photo.createdAt)}
          </span>
        </div>
        {actions && <div className="mt-2">{actions}</div>}
      </figcaption>
    </figure>
  );
}
