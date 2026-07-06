import { createFileRoute } from "@tanstack/react-router";
import { Layers, Locate, MapPinned, Plus, Minus, Filter } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/_app/map")({
  component: MapPage,
  head: () => ({ meta: [{ title: "Interactive Map · ResQAI" }] }),
});

const pins = [
  { top: "22%", left: "30%", tone: "bg-critical", label: "Flood · District 7" },
  { top: "38%", left: "58%", tone: "bg-warning", label: "Wildfire · Ridgeline" },
  { top: "62%", left: "40%", tone: "bg-info", label: "Chem spill · Port 12" },
  { top: "48%", left: "72%", tone: "bg-critical", label: "Landslide · Hillcrest" },
  { top: "70%", left: "20%", tone: "bg-info", label: "Advisory · Metro West" },
];

function MapPage() {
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

        {/* Pins */}
        {pins.map((p) => (
          <div key={p.label} className="group absolute" style={{ top: p.top, left: p.left }}>
            <span className={`relative flex h-3 w-3 -translate-x-1/2 -translate-y-1/2 ${p.tone} rounded-full`}>
              <span className={`absolute inset-0 -z-10 animate-ping rounded-full ${p.tone} opacity-60`} />
            </span>
            <div className="pointer-events-none absolute left-3 top-3 hidden whitespace-nowrap rounded-md border border-border bg-popover px-2 py-1 text-xs shadow-md group-hover:block">
              {p.label}
            </div>
          </div>
        ))}

        {/* Overlay controls */}
        <div className="absolute right-4 top-4 flex flex-col gap-1 rounded-xl border border-border bg-card/95 p-1 shadow-md backdrop-blur">
          <Button size="icon" variant="ghost" className="h-8 w-8"><Plus className="h-4 w-4" /></Button>
          <Button size="icon" variant="ghost" className="h-8 w-8"><Minus className="h-4 w-4" /></Button>
          <Button size="icon" variant="ghost" className="h-8 w-8"><Locate className="h-4 w-4" /></Button>
        </div>

        <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-xl border border-border bg-card/95 px-3 py-2 text-xs shadow-md backdrop-blur">
          <MapPinned className="h-3.5 w-3.5 text-primary" />
          <span className="font-medium">5 incidents visible</span>
          <span className="text-muted-foreground">· zoom 11 · lat 34.05, lng -118.24</span>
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
