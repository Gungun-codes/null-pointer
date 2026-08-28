"use client";

import { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { getAllSchemes, getSchemeById } from "@/lib/recommend";
import { nearestPartners, healthLabel } from "@/lib/geo";
import partnersData from "@/lib/partners.json";
import type { Partner } from "@/lib/types";

const MapView = dynamic(() => import("@/components/MapView"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center text-sm text-[var(--color-ink)]/50">
      Loading map…
    </div>
  ),
});

const partners = partnersData as Partner[];

// Default to Meerut if geolocation is denied/unavailable — matches demo dataset
const FALLBACK_LOCATION = { lat: 28.9845, lng: 77.7064 };

export default function LocatorPage() {
  const schemes = getAllSchemes();
  const [schemeId, setSchemeId] = useState(schemes[0].id);
  const [location, setLocation] = useState<{ lat: number; lng: number }>(
    FALLBACK_LOCATION
  );
  const [locStatus, setLocStatus] = useState<"idle" | "granted" | "denied">(
    "idle"
  );

  useEffect(() => {
    const raw =
      typeof window !== "undefined"
        ? localStorage.getItem("disha:selection")
        : null;
    if (raw) {
      const { schemeId: sid } = JSON.parse(raw);
      if (getSchemeById(sid)) setSchemeId(sid);
    }
  }, []);

  function requestLocation() {
    if (!navigator.geolocation) {
      setLocStatus("denied");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
        setLocStatus("granted");
      },
      () => setLocStatus("denied"),
      { timeout: 5000 }
    );
  }

  const results = useMemo(
    () => nearestPartners(partners, location.lat, location.lng, schemeId, 6),
    [location, schemeId]
  );

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <p className="text-sm font-medium uppercase tracking-widest text-[var(--color-amber-600)]">
        Step 3
      </p>
      <h1 className="font-display mt-2 text-3xl font-semibold text-[var(--color-teal-900)]">
        Nearest channel partner
      </h1>
      <p className="mt-2 text-[var(--color-ink)]/75">
        Only partners authorised for your scheme are shown, ranked by
        distance and current fund-health.
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <select
          value={schemeId}
          onChange={(e) => setSchemeId(e.target.value)}
          className="rounded-lg border border-[var(--color-line)] bg-white p-2.5 text-sm"
        >
          {schemes.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
        <button
          onClick={requestLocation}
          className="rounded-full border border-[var(--color-teal-900)] px-4 py-2 text-sm font-medium text-[var(--color-teal-900)]"
        >
          {locStatus === "granted" ? "Location set ✓" : "Use my location"}
        </button>
        {locStatus === "denied" && (
          <span className="text-xs text-[var(--color-clay)]">
            Couldn&apos;t access location — showing results near Meerut.
          </span>
        )}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        <div className="h-80 overflow-hidden rounded-2xl border border-[var(--color-line)] lg:h-[420px]">
          <MapView center={location} partners={results} />
        </div>

        <div className="space-y-3">
          {results.length === 0 && (
            <p className="text-sm text-[var(--color-ink)]/60">
              No authorised partners found nearby for this scheme.
            </p>
          )}
          {results.map((p) => {
            const h = healthLabel(p.health_score);
            return (
              <div
                key={p.id}
                className="rounded-xl border border-[var(--color-line)] bg-white/60 p-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-medium text-[var(--color-teal-900)]">
                      {p.name}
                    </p>
                    <p className="text-xs text-[var(--color-ink)]/60">
                      {p.type} · {p.city} · {p.distance.toFixed(1)} km away
                    </p>
                  </div>
                  <span
                    className="whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium text-white"
                    style={{ background: h.color }}
                  >
                    {p.health_score}
                  </span>
                </div>
                <p className="mt-2 text-xs" style={{ color: h.color }}>
                  {h.label}
                </p>
              </div>
            );
          })}
          <p className="pt-2 text-xs text-[var(--color-ink)]/50">
            Fund-health scores are simulated for this prototype. In
            production, this would sync with NBCFDC&apos;s internal MIS for
            live NPA/utilization data.
          </p>
        </div>
      </div>
    </div>
  );
}
