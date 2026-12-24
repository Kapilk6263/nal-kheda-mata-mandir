import { useEffect, useState } from "react";
import { Eye } from "lucide-react";
import { Reveal } from "./Reveal";

const STORAGE_KEY = "havan_visited";

// Guards against duplicate POSTs in React StrictMode or SPA remounts
let visitRecordedInSession = false;
let inFlightPost: Promise<number> | null = null;

function hasStoredVisit(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function markStoredVisit(): void {
  try {
    localStorage.setItem(STORAGE_KEY, "1");
  } catch {
    // Ignore storage errors (e.g. strict privacy modes); server cookie still deduplicates
  }
}

async function fetchHavanVisitorCount(): Promise<number> {
  const alreadyCounted = visitRecordedInSession || hasStoredVisit();

  if (alreadyCounted) {
    const res = await fetch("/api/havan-visitor-count", {
      method: "GET",
      cache: "no-store",
      credentials: "same-origin",
    });
    if (!res.ok) throw new Error("failed");
    const data: { count: number } = await res.json();
    return data.count;
  }

  if (!inFlightPost) {
    inFlightPost = (async () => {
      try {
        const res = await fetch("/api/havan-visitor-count", {
          method: "POST",
          cache: "no-store",
          credentials: "same-origin",
        });
        if (!res.ok) throw new Error("failed");
        const data: { count: number } = await res.json();
        visitRecordedInSession = true;
        markStoredVisit();
        return data.count;
      } finally {
        inFlightPost = null;
      }
    })();
  }

  return inFlightPost;
}

function AnimatedNumber({ value }: { value: number | null }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (value === null) return;
    if (value === 0) { setDisplay(0); return; }
    let start = 0;
    const duration = 1800;
    const step = Math.ceil(value / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= value) { setDisplay(value); clearInterval(timer); }
      else setDisplay(start);
    }, 16);
    return () => clearInterval(timer);
  }, [value]);

  if (value === null)
    return (
      <span className="inline-block h-7 w-12 animate-pulse rounded-lg bg-orange-200/60" />
    );
  return <>{display.toLocaleString("en-IN")}</>;
}

export function HavanVisitors() {
  const [count, setCount] = useState<number | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function track() {
      try {
        const nextCount = await fetchHavanVisitorCount();
        if (!cancelled) {
          setCount(nextCount);
        }
      } catch {
        if (!cancelled) setError(true);
      }
    }

    track();
    return () => { cancelled = true; };
  }, []);

  if (error) return null;

  return (
    <section className="py-10 md:py-14">
      <div className="mx-auto max-w-sm px-5">
        <Reveal className="text-center">
          <p className="text-sm text-muted-foreground">
            Devotees who have visited this page.
          </p>
        </Reveal>

        <Reveal>
          <div className="mt-4 overflow-hidden rounded-2xl border border-orange-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md hover:shadow-orange-100">
            {/* Top accent bar */}
            <div className="h-1.5 w-full bg-gradient-to-r from-orange-400 via-amber-400 to-orange-500" />

            <div className="flex items-center justify-between gap-4 px-4 py-3.5 sm:px-5">
              {/* Icon + label */}
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex-shrink-0 rounded-xl bg-orange-100 p-2.5 sm:p-3">
                  <Eye className="size-5 text-orange-600 sm:size-6" />
                </div>
                <p className="text-sm font-semibold leading-tight text-muted-foreground">
                  Devotees Visited
                </p>
              </div>

              {/* Count */}
              <p
                aria-live="polite"
                className="flex-shrink-0 font-display text-2xl font-bold tabular-nums tracking-tight text-orange-600 sm:text-3xl"
              >
                <AnimatedNumber value={count} />
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
