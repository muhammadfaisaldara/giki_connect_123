"use client";

import { useState } from "react";
import { DEPARTMENTS } from "@/lib/constants";

const SECTIONS = [
  { id: "about", label: "About" },
  { id: "academics", label: "Academics" },
  { id: "campus", label: "Campus" },
  { id: "hostel", label: "Hostel Life" },
  { id: "admissions", label: "Admissions" },
  { id: "contacts", label: "Contacts" },
];

export default function GuidePage() {
  const [active, setActive] = useState("about");

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-brass">Reference</p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-parchment">
        The GIKI Campus Guide
      </h1>
      <p className="mt-2 max-w-2xl text-sm text-parchment/65">
        A quick-reference for new and current students. This page is
        student-maintained — if something's outdated, tell the admin so it
        can be fixed.
      </p>

      <div className="mt-8 flex flex-wrap gap-1 border-b border-parchment/15 pb-0">
        {SECTIONS.map((s) => (
          <button
            key={s.id}
            onClick={() => setActive(s.id)}
            className={`tab-cut px-4 py-2 font-mono text-xs uppercase tracking-wider ${
              active === s.id
                ? "bg-brass text-ink-deep font-semibold"
                : "text-parchment/60 hover:bg-parchment/10"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="mt-8 rounded-sm border border-parchment/15 bg-ink-light p-6 md:p-8">
        {active === "about" && (
          <div className="space-y-4 text-parchment/85">
            <h2 className="font-display text-xl font-semibold text-parchment">About GIKI</h2>
            <p>
              The Ghulam Ishaq Khan Institute of Engineering Sciences and
              Technology (GIKI) is a private research university in Topi,
              Swabi District, Khyber Pakhtunkhwa — founded in 1993 by former
              President Ghulam Ishaq Khan. The 400-acre campus sits beside
              the Indus River, close to Tarbela Dam, in the hills of
              Gadoon-Amazai.
            </p>
            <p>
              The Clock Tower — nicknamed{" "}
              <span className="font-mono text-brass">LoGIK</span> — is the
              tallest structure on campus and its unofficial symbol; you can
              see it from almost anywhere on the grounds, and it's what
              keeps the whole institute on one shared time.
            </p>
          </div>
        )}

        {active === "academics" && (
          <div className="space-y-4 text-parchment/85">
            <h2 className="font-display text-xl font-semibold text-parchment">
              Faculties & Departments
            </h2>
            <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {DEPARTMENTS.map((d) => (
                <li
                  key={d}
                  className="rounded border border-parchment/15 bg-ink px-3 py-2 font-mono text-xs text-parchment/80"
                >
                  {d}
                </li>
              ))}
            </ul>
            <p>
              Newer programs include BS Artificial Intelligence (launched
              with Huawei in 2020), BS Data Science (2021), and BS Cyber
              Security (2022) — alongside the long-running Computer Science,
              Electrical, Mechanical, Civil, Material Science/Metallurgy and
              Management Sciences degrees.
            </p>
          </div>
        )}

        {active === "campus" && (
          <div className="space-y-4 text-parchment/85">
            <h2 className="font-display text-xl font-semibold text-parchment">Campus Life</h2>
            <p>
              GIKI runs a full calendar of student-organised activity —
              technical societies (IEEE, ACM student chapters and similar),
              sports, dramatics, music, and the flagship annual festivals
              that bring participants from outside GIKI too. This site's
              Events and Forums sections are meant to be the easiest way to
              keep track of all of it in one place.
            </p>
            <p>
              The library, originally housed in the Faculty of Material
              Science building, and the academic blocks sit around the Clock
              Tower, with hostels, the sports complex and faculty housing
              spread across the rest of the 400-acre grounds.
            </p>
          </div>
        )}

        {active === "hostel" && (
          <div className="space-y-4 text-parchment/85">
            <h2 className="font-display text-xl font-semibold text-parchment">Hostel Life</h2>
            <p>
              Most undergraduates live on campus in the hostels for at least
              part of their degree. Add your hostel's specific rules, mess
              timings and warden contact details here — replace this
              placeholder with your hostel's real info once you're ready to
              publish.
            </p>
            <p className="text-sm text-parchment/55">
              Tip: use the <span className="font-mono text-brass">Forums → Hostel Life</span> category
              for day-to-day questions (room changes, laundry, mess menu
              complaints) so this guide page can stay short and factual.
            </p>
          </div>
        )}

        {active === "admissions" && (
          <div className="space-y-4 text-parchment/85">
            <h2 className="font-display text-xl font-semibold text-parchment">Admissions</h2>
            <p>
              Undergraduate admission is merit-based through an entry test
              covering Physics, Mathematics and English, run in several
              major Pakistani cities. GIKI also offers a range of
              need- and merit-based scholarships, including the GIK Merit
              Scholarship and several endowment and provincial scholarships.
            </p>
            <p className="text-sm text-parchment/55">
              For the current year's exact dates, fee structure and test
              centres, always check the official site —{" "}
              <a
                href="https://giki.edu.pk"
                target="_blank"
                rel="noreferrer"
                className="text-brass hover:underline"
              >
                giki.edu.pk
              </a>
              . Details here can lag behind official updates.
            </p>
          </div>
        )}

        {active === "contacts" && (
          <div className="space-y-3 text-parchment/85">
            <h2 className="font-display text-xl font-semibold text-parchment">Useful Contacts</h2>
            <ul className="space-y-2 font-mono text-sm text-parchment/75">
              <li>Official website: giki.edu.pk</li>
              <li>Campus address: GIK Institute, Topi 23640, District Swabi, KP, Pakistan</li>
              <li>Add: hostel wardens, security desk, medical centre, transport office</li>
            </ul>
            <p className="text-sm text-parchment/50">
              (Admin: replace the placeholder line above with real
              department numbers once you have them.)
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
