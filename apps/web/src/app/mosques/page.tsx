"use client";

import { ManualLocationForm } from "@/components/prayer/ManualLocationForm";
import { Button } from "@/components/ui/Button";
import { IconMap } from "@/components/ui/Icon";
import { Notice } from "@/components/ui/Notice";
import { Page } from "@/components/ui/Page";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useGeolocation } from "@/lib/useGeolocation";

export default function MosquesPage() {
  const { coords, setCoords, status } = useGeolocation();

  const lat = coords?.latitude;
  const lon = coords?.longitude;
  const google = coords ? `https://www.google.com/maps/search/mosque/@${lat},${lon},15z` : null;
  const osm = coords ? `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=15/${lat}/${lon}` : null;

  return (
    <Page>
      <PageHero
        kicker="Mosques"
        title="Nearby masajid"
        body="Open a map already centred on you. HUDA does not invent pins or scrape directories."
      />

      {status === "locating" && <p className="text-sm text-muted">Finding your location…</p>}

      {status === "denied" && !coords && (
        <ManualLocationForm onSubmit={setCoords} hint="Location wasn’t available. Enter coordinates to centre the map." />
      )}

      {coords && google && osm && (
        <section className="flex flex-col gap-3">
          <SectionHeader
            title="Open a map"
            subtitle={`${coords.latitude.toFixed(3)}, ${coords.longitude.toFixed(3)}`}
          />
          <div className="surface flex flex-col gap-3 p-5">
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 text-gold">
              <IconMap size={20} />
            </span>
            <p className="text-sm leading-relaxed text-muted">
              Choose a provider. The link opens in a new tab and shares your position with that
              provider only — never with HUDA.
            </p>
            <div className="flex flex-wrap gap-2">
              <a
                href={google}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary focus-ring inline-flex items-center justify-center rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-300 hover:-translate-y-0.5"
              >
                Mosques on Google Maps
              </a>
              <a
                href={osm}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary focus-ring inline-flex items-center justify-center rounded-xl px-4 py-2.5 text-sm font-medium text-foreground transition-all duration-300 hover:-translate-y-0.5"
              >
                OpenStreetMap
              </a>
            </div>
          </div>
        </section>
      )}

      <Notice title="A real finder is planned">
        A verified geospatial index — with Jumuah and Taraweeh times, facilities, and community
        corrections — will replace this once it can be trusted.
      </Notice>

      <Button href="/prayer" variant="ghost">
        Back to prayer times
      </Button>
    </Page>
  );
}
