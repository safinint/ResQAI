import { createFileRoute, Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  MapPin,
  Shield,
  Siren,
  Radio,
  Cloud,
  Waves,
  Flame,
  ArrowUpRight,
  Sun,
  Wind,
  Droplets,
  Thermometer,
  Route as RouteIcon,
  Home,
  Phone,
  Hospital,
  Sparkles,
  CheckCircle2,
  Circle,
  Navigation,
  Clock,
  Users,
  MessageCircle,
  ChevronRight,
  Activity,
  BellRing,
} from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

export const Route = createFileRoute("/_app/dashboard/citizen")({
  component: CitizenDashboard,
  head: () => ({ meta: [{ title: "Citizen Dashboard · ResQAI" }] }),
});

const alerts = [
  {
    icon: Waves,
    title: "Flash flood warning",
    area: "Riverside district · 2.4 km away",
    level: "critical",
    color: "bg-critical",
    time: "12 min ago",
  },
  {
    icon: Cloud,
    title: "Severe thunderstorm advisory",
    area: "Metro West · 8 km",
    level: "warning",
    color: "bg-warning",
    time: "38 min ago",
  },
  {
    icon: Flame,
    title: "Air quality advisory (AQI 168)",
    area: "Regional",
    level: "info",
    color: "bg-info",
    time: "1 h ago",
  },
];

const shelters = [
  { name: "Lincoln High School", distance: "1.2 km", capacity: "340 / 500", status: "Open" },
  { name: "Community Center East", distance: "2.8 km", capacity: "180 / 250", status: "Open" },
  { name: "St. Mary's Church Hall", distance: "3.5 km", capacity: "72 / 120", status: "Open" },
];

const hospitals = [
  { name: "Mercy General Hospital", distance: "2.8 km", status: "Triage active", eta: "9 min" },
  { name: "Riverside Medical Center", distance: "4.1 km", status: "Accepting", eta: "13 min" },
  { name: "St. Luke's Emergency", distance: "5.6 km", status: "Limited", eta: "16 min" },
];

const contacts = [
  { label: "Emergency", number: "911" },
  { label: "Local EOC", number: "+1 (555) 018-2200" },
  { label: "Red Cross", number: "+1 (800) 733-2767" },
  { label: "Family group", number: "5 members" },
];

const recentIncidents = [
  { icon: Flame, title: "Structure fire contained", area: "12 Oak Ave", time: "24 min ago", severity: "warning" },
  { icon: Waves, title: "Road flooding reported", area: "Route 4 underpass", time: "1 h ago", severity: "critical" },
  { icon: Wind, title: "Downed power line", area: "Elm & 3rd", time: "2 h ago", severity: "warning" },
  { icon: AlertTriangle, title: "Traffic accident cleared", area: "Highway 22", time: "3 h ago", severity: "info" },
];

const checklist = [
  { done: true, label: "Emergency contact list saved" },
  { done: true, label: "Go-bag prepared (72h)" },
  { done: true, label: "Household check-in plan set" },
  { done: true, label: "Local shelter identified" },
  { done: true, label: "Battery bank charged" },
  { done: true, label: "Important documents scanned" },
  { done: false, label: "Water supply (1 gal/person/day)" },
  { done: false, label: "First-aid kit reviewed" },
  { done: false, label: "Evacuation route rehearsed" },
  { done: false, label: "Utility shut-off training" },
];

const mapPins = [
  { top: "22%", left: "28%", color: "bg-critical", label: "Flood" },
  { top: "38%", left: "58%", color: "bg-warning", label: "Fire" },
  { top: "62%", left: "40%", color: "bg-info", label: "Shelter" },
  { top: "48%", left: "74%", color: "bg-success", label: "Team" },
  { top: "72%", left: "66%", color: "bg-primary", label: "You" },
];

const severityColor: Record<string, string> = {
  critical: "text-critical",
  warning: "text-warning",
  info: "text-info",
};

function CitizenDashboard() {
  const doneCount = checklist.filter((c) => c.done).length;
  const progressPct = Math.round((doneCount / checklist.length) * 100);

  return (
    <div className="mx-auto max-w-7xl pb-24">
      <PageHeader
        eyebrow="Citizen · Riverside, Metro City"
        title="Good afternoon, Alex"
        description="Live situational picture for your location. Updated 12 seconds ago."
        actions={
          <>
            <Button variant="outline" asChild>
              <Link to="/map"><MapPin className="mr-2 h-4 w-4" />Open map</Link>
            </Button>
            <Button asChild>
              <Link to="/report"><Siren className="mr-2 h-4 w-4" />Report incident</Link>
            </Button>
          </>
        }
      />

      {/* Live disaster alert banner */}
      <div className="mb-6 overflow-hidden rounded-2xl border border-critical/40 bg-gradient-to-r from-critical/15 via-critical/10 to-transparent">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 p-4 sm:flex sm:flex-wrap sm:justify-between sm:gap-6 sm:p-5">
          <div className="flex min-w-0 items-center gap-4">
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-critical text-white shadow-lg">
              <BellRing className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <Badge className="bg-critical text-white hover:bg-critical">LEVEL 3 · ELEVATED</Badge>
                <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Active civil alert
                </span>
              </div>
              <p className="mt-1 truncate text-sm font-semibold text-foreground sm:text-base">
                Flash flood warning in effect until 21:00 · move to higher ground if near Riverside
              </p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <Button size="sm" variant="outline">Details</Button>
            <Button size="sm" className="bg-critical text-white hover:bg-critical/90">
              <Navigation className="mr-1.5 h-4 w-4" />Safe route
            </Button>
          </div>
        </div>
      </div>

      {/* Top row: risk score, weather, quick check */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="card-elevated p-5">
          <div className="flex items-center justify-between">
            <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              AI Risk Score
            </div>
            <Badge className="bg-warning text-warning-foreground hover:bg-warning">Elevated</Badge>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <div className="font-display text-4xl font-bold">6.4</div>
            <div className="text-sm text-muted-foreground">/ 10</div>
          </div>
          <Progress value={64} className="mt-3" />
          <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
            <div className="rounded-lg bg-muted/50 p-2">
              <div className="font-semibold text-foreground">2</div>
              <div className="text-muted-foreground">Alerts</div>
            </div>
            <div className="rounded-lg bg-muted/50 p-2">
              <div className="font-semibold text-foreground">7 min</div>
              <div className="text-muted-foreground">Response</div>
            </div>
            <div className="rounded-lg bg-muted/50 p-2">
              <div className="font-semibold text-foreground">1.2 km</div>
              <div className="text-muted-foreground">Shelter</div>
            </div>
          </div>
        </div>

        <div className="card-elevated p-5">
          <div className="flex items-center justify-between">
            <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Weather</div>
            <span className="text-xs text-muted-foreground">Riverside</span>
          </div>
          <div className="mt-3 flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-warning/10 text-warning">
              <Cloud className="h-6 w-6" />
            </div>
            <div>
              <div className="font-display text-3xl font-bold leading-none">21°C</div>
              <div className="mt-1 text-xs text-muted-foreground">Heavy rain · gusts 48 km/h</div>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Droplets className="h-3.5 w-3.5" /> 92%
            </div>
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Wind className="h-3.5 w-3.5" /> 48 km/h
            </div>
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Thermometer className="h-3.5 w-3.5" /> Feels 19°
            </div>
          </div>
        </div>

        <div className="card-elevated p-5">
          <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Household status
          </div>
          <div className="mt-3 flex items-center gap-2">
            <Shield className="h-5 w-5 text-success" />
            <span className="font-display text-lg font-semibold">All safe</span>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">4 of 4 members checked in</p>
          <div className="mt-4 flex -space-x-2">
            {["A", "M", "J", "K"].map((n) => (
              <div
                key={n}
                className="grid h-8 w-8 place-items-center rounded-full border-2 border-background bg-primary/15 text-xs font-semibold text-primary"
              >
                {n}
              </div>
            ))}
          </div>
          <Button size="sm" variant="outline" className="mt-4 w-full">
            Update status
          </Button>
        </div>
      </div>

      {/* Quick actions */}
      <div className="mt-6">
        <h2 className="mb-3 font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Quick actions
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <QuickAction
            to="/report"
            icon={Siren}
            title="Report incident"
            desc="Send geo-tagged report to EOC"
            tone="critical"
          />
          <QuickAction
            to="/map"
            icon={Home}
            title="Nearby shelter"
            desc="1.2 km · Lincoln High"
            tone="primary"
          />
          <QuickAction
            to="/map"
            icon={RouteIcon}
            title="Safe route"
            desc="AI-optimized · avoid flood zone"
            tone="success"
          />
          <QuickAction
            to="/settings"
            icon={Phone}
            title="Emergency contacts"
            desc="911 · EOC · Family"
            tone="warning"
          />
        </div>
      </div>

      {/* Map + Alerts */}
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <section className="card-elevated overflow-hidden lg:col-span-2">
          <div className="flex items-center justify-between border-b border-border p-4">
            <div>
              <h2 className="font-display text-lg font-semibold">Live map</h2>
              <p className="text-xs text-muted-foreground">Incidents, shelters, and teams within 10 km</p>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/map">Open full map <ArrowUpRight className="ml-1 h-3.5 w-3.5" /></Link>
            </Button>
          </div>
          <div
            className="relative h-72 w-full bg-[linear-gradient(135deg,oklch(0.95_0.02_240/0.6),oklch(0.9_0.03_200/0.4))] dark:bg-[linear-gradient(135deg,oklch(0.25_0.03_240/0.6),oklch(0.2_0.04_200/0.5))]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(120,120,140,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(120,120,140,0.12) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          >
            {mapPins.map((p) => (
              <div
                key={p.label}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ top: p.top, left: p.left }}
              >
                <span className={`absolute inset-0 -m-1 animate-ping rounded-full ${p.color} opacity-40`} />
                <div className={`relative grid h-4 w-4 place-items-center rounded-full ${p.color} shadow-md ring-2 ring-background`} />
                <div className="mt-1 whitespace-nowrap rounded-md bg-background/90 px-1.5 py-0.5 text-[10px] font-medium text-foreground shadow-sm backdrop-blur">
                  {p.label}
                </div>
              </div>
            ))}
            <div className="absolute bottom-3 left-3 flex flex-wrap gap-2 rounded-lg bg-background/85 px-3 py-2 text-[11px] shadow-sm backdrop-blur">
              <LegendDot color="bg-critical" label="Critical" />
              <LegendDot color="bg-warning" label="Warning" />
              <LegendDot color="bg-info" label="Info" />
              <LegendDot color="bg-success" label="Responders" />
              <LegendDot color="bg-primary" label="You" />
            </div>
          </div>
        </section>

        <section className="card-elevated p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold">Active alerts</h2>
            <Badge variant="outline" className="text-xs">{alerts.length} live</Badge>
          </div>
          <ul className="divide-y divide-border">
            {alerts.map((a) => (
              <li key={a.title} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
                <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl text-white ${a.color}`}>
                  <a.icon className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{a.title}</p>
                  <p className="text-xs text-muted-foreground">{a.area}</p>
                  <div className="mt-1 flex items-center gap-2">
                    <Badge variant="outline" className="text-[10px] uppercase">
                      {a.level}
                    </Badge>
                    <span className="text-[11px] text-muted-foreground">{a.time}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* AI Recommendation */}
      <section className="mt-6 overflow-hidden rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent p-5">
        <div className="flex items-start gap-4">
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground shadow">
            <Sparkles className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-display text-lg font-semibold">AI safety recommendation</h2>
              <Badge variant="outline" className="text-[10px] uppercase">Personalized · 94% confidence</Badge>
            </div>
            <p className="mt-2 text-sm text-foreground/90">
              Given the active flash-flood warning near Riverside and rising water at the Route 4 underpass,
              stay indoors on upper floors for the next 90 minutes. If evacuation is issued, take{" "}
              <strong>Route 4 North</strong> toward Lincoln High School (1.2 km, ~6 min drive). Keep phones
              charged and monitor this dashboard for updates.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button size="sm"><RouteIcon className="mr-1.5 h-4 w-4" />Preview safe route</Button>
              <Button size="sm" variant="outline"><Home className="mr-1.5 h-4 w-4" />Reserve shelter</Button>
              <Button size="sm" variant="ghost" asChild>
                <Link to="/chat"><MessageCircle className="mr-1.5 h-4 w-4" />Ask ResQAI</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Recent incidents + Shelters + Hospitals */}
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <section className="card-elevated p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold">Recent incidents</h2>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </div>
          <ul className="space-y-3">
            {recentIncidents.map((i) => (
              <li key={i.title} className="flex items-start gap-3">
                <div className={`mt-0.5 ${severityColor[i.severity]}`}>
                  <i.icon className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{i.title}</p>
                  <p className="text-xs text-muted-foreground">{i.area} · {i.time}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="card-elevated p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold">Nearby shelters</h2>
            <Home className="h-4 w-4 text-muted-foreground" />
          </div>
          <ul className="space-y-4">
            {shelters.map((s) => (
              <li key={s.name} className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{s.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {s.distance} · {s.capacity}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <Badge className="bg-success/15 text-success hover:bg-success/15">{s.status}</Badge>
                  <Button size="icon" variant="ghost" className="h-7 w-7">
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="card-elevated p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold">Nearby hospitals</h2>
            <Hospital className="h-4 w-4 text-muted-foreground" />
          </div>
          <ul className="space-y-4">
            {hospitals.map((h) => (
              <li key={h.name} className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{h.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {h.distance} · {h.status}
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <div className="flex items-center gap-1 text-xs font-semibold text-foreground">
                    <Clock className="h-3 w-3" /> {h.eta}
                  </div>
                  <div className="text-[10px] uppercase text-muted-foreground">ETA</div>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Contacts + Preparedness */}
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <section className="card-elevated p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold">Emergency contacts</h2>
            <Phone className="h-4 w-4 text-muted-foreground" />
          </div>
          <ul className="space-y-3">
            {contacts.map((c) => (
              <li
                key={c.label}
                className="flex items-center justify-between rounded-lg border border-border/60 p-3"
              >
                <div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">{c.label}</div>
                  <div className="text-sm font-semibold">{c.number}</div>
                </div>
                <Button size="sm" variant="outline">
                  <Phone className="mr-1.5 h-3.5 w-3.5" />Call
                </Button>
              </li>
            ))}
          </ul>
        </section>

        <section className="card-elevated p-5 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <h2 className="font-display text-lg font-semibold">Preparedness checklist</h2>
              <p className="text-xs text-muted-foreground">
                {doneCount} of {checklist.length} recommended actions completed
              </p>
            </div>
            <div className="shrink-0 text-right">
              <div className="font-display text-2xl font-bold text-primary">{progressPct}%</div>
            </div>
          </div>
          <Progress value={progressPct} className="mb-4" />
          <ul className="grid gap-2 sm:grid-cols-2">
            {checklist.map((c) => (
              <li
                key={c.label}
                className={`flex items-center gap-2 rounded-lg border p-2.5 text-sm ${
                  c.done ? "border-success/30 bg-success/5" : "border-border"
                }`}
              >
                {c.done ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-success" />
                ) : (
                  <Circle className="h-4 w-4 shrink-0 text-muted-foreground" />
                )}
                <span
                  className={c.done ? "text-muted-foreground line-through" : "text-foreground"}
                >
                  {c.label}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Floating AI assistant button */}
      <Link
        to="/chat"
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full bg-primary px-5 py-3.5 text-sm font-semibold text-primary-foreground shadow-2xl shadow-primary/40 transition-transform hover:scale-105"
      >
        <span className="relative">
          <Sparkles className="h-5 w-5" />
          <span className="absolute -right-1 -top-1 h-2 w-2 animate-pulse rounded-full bg-success ring-2 ring-primary" />
        </span>
        Ask ResQAI
      </Link>
    </div>
  );
}

function QuickAction({
  to,
  icon: Icon,
  title,
  desc,
  tone,
}: {
  to: string;
  icon: typeof Siren;
  title: string;
  desc: string;
  tone: "critical" | "primary" | "success" | "warning";
}) {
  const tones: Record<string, string> = {
    critical: "bg-critical/10 text-critical",
    primary: "bg-primary/10 text-primary",
    success: "bg-success/10 text-success",
    warning: "bg-warning/10 text-warning",
  };
  return (
    <Link
      to={to}
      className="card-elevated group flex items-center gap-4 p-4 transition-all hover:-translate-y-0.5 hover:shadow-lg"
    >
      <div className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${tones[tone]}`}>
        <Icon className="h-5 w-5" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="truncate text-sm font-semibold text-foreground">{title}</div>
        <div className="truncate text-xs text-muted-foreground">{desc}</div>
      </div>
      <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}

function LegendDot({ color, label }: { color: string; label: string }) {
  return (
    <span className="flex items-center gap-1.5">
      <span className={`h-2 w-2 rounded-full ${color}`} />
      <span className="text-muted-foreground">{label}</span>
    </span>
  );
}
