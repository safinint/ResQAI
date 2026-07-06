import { useState, useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Layers, Locate, MapPinned, Plus, Minus, Filter, Loader2 } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { fetchMapIncidents } from "@/lib/api"; // Import our new function

export const Route = createFileRoute("/_app/map")({
  component: MapPage,
});

// Helper to match database severity to your UI colors
const getSeverityTone = (severity: string) => {
  const s = severity.toLowerCase();
  if (s === "critical" || s === "high") return "bg-critical";
  if (s === "moderate") return "bg-warning";
  return "bg-info";
};

// Helper to convert Lat/Lng into visual CSS percentages for your prototype map layout
const mapCoordsToPercent = (lat: number, lng: number) => {
  // This creates a safe spread of pins across your CSS grid map
  const top = Math.abs((lat * 12.34) % 80 + 10) + "%";
  const left = Math.abs((lng * 12.34) % 80 + 10) + "%";
  return { top, left };
};

function MapPage() {
  const [incidents, setIncidents] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch live data from FastAPI when the page loads
  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await fetchMapIncidents();
        setIncidents(data);
      } catch (error) {
        console.error("Failed to load map incidents:", error);
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []);

  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        eyebrow="Common Operating Picture"
        title="Interactive map"
        description="Real-time geospatial view of every incident, asset, and predictive impact zone."
        actions={
          <>
            <Button variant="outline"><Filter className="mr-2 h-4 w-4" />Filters</Button>
            <Button><Layers className="mr-2 h-4 w-4" />Layers</Button>
          </>
        }
      />

      <div className="card-elevated relative h-[70vh] overflow-hidden p-0">
        {/* Placeholder map surface */}
        <div className="absolute inset-0 bg-[linear-gradient(120deg,color-mix(in_oklab,var(--primary)_8%,var(--muted))_0%,var(--muted)_100%)]">
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />
          {/* Pretend rivers/roads */}
          <svg className="absolute inset-0 h-full w-full opacity-40" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0,30 C25,25 40,45 60,40 S90,55 100,50" stroke="oklch(0.65 0.14 230)" strokeWidth="0.4" fill="none" />
            <path d="M10,80 C30,70 50,90 70,75 S95,60 100,65" stroke="oklch(0.55 0.02 250)" strokeWidth="0.3" fill="none" />
          </svg>
        </div>

        {/* Live Pins from Google Cloud Firestore! */}
        {isLoading && (
           <div className="absolute inset-0 flex items-center justify-center bg-background/50 backdrop-blur-sm z-10">
             <Loader2 className="h-8 w-8 animate-spin text-primary" />
           </div>
        )}

        {incidents.map((incident) => {
          const pos = mapCoordsToPercent(incident.latitude, incident.longitude);
          const tone = getSeverityTone(incident.severity);
          
          return (
            <div key={incident.id} className="group absolute" style={{ top: pos.top, left: pos.left }}>
              <span className={`relative flex h-4 w-4 -translate-x-1/2 -translate-y-1/2 ${tone} rounded-full`}>
                <span className={`absolute inset-0 -z-10 animate-ping rounded-full ${tone} opacity-60`} />
              </span>
              <div className="pointer-events-none absolute left-4 top-4 hidden whitespace-nowrap rounded-md border border-border bg-popover px-3 py-2 text-xs shadow-md group-hover:block z-20">
                <p className="font-bold">{incident.title}</p>
                <p className="text-muted-foreground capitalize">{incident.category} • {incident.severity}</p>
              </div>
            </div>
          );
        })}

        {/* Overlay controls */}
        <div className="absolute right-4 top-4 flex flex-col gap-1 rounded-xl border border-border bg-card/95 p-1 shadow-md backdrop-blur">
          <Button size="icon" variant="ghost" className="h-8 w-8"><Plus className="h-4 w-4" /></Button>
          <Button size="icon" variant="ghost" className="h-8 w-8"><Minus className="h-4 w-4" /></Button>
          <Button size="icon" variant="ghost" className="h-8 w-8"><Locate className="h-4 w-4" /></Button>
        </div>

        <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-xl border border-border bg-card/95 px-3 py-2 text-xs shadow-md backdrop-blur">
          <MapPinned className="h-3.5 w-3.5 text-primary" />
          <span className="font-medium">{incidents.length} incidents live</span>
          <span className="text-emerald-500 font-semibold pl-2">● Synced to Google Cloud</span>
        </div>

        <div className="absolute bottom-4 right-4 flex flex-col gap-2">
          <Badge className="bg-critical text-critical-foreground hover:bg-critical">Critical</Badge>
          <Badge className="bg-warning text-warning-foreground hover:bg-warning">Warning</Badge>
          <Badge className="bg-info text-info-foreground hover:bg-info">Info</Badge>
        </div>
      </div>
    </div>
  );
}