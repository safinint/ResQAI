import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight, Radio, Shield, Brain, MapPinned, Activity, Users, Sparkles,
  AlertTriangle, Clock, Building2, Ambulance, Waves, Hospital, MapPin,
  Camera, FileWarning, Route as RouteIcon, TrendingUp, Boxes,
  MessageSquare, BarChart3, Zap, CheckCircle2, ChevronRight, Dot,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/")({
  component: Landing,
  head: () => ({
    meta: [
      { title: "ResQAI — AI Decision Intelligence for Disaster Response" },
      { name: "description", content: "Enterprise AI platform fusing satellite, sensor, and citizen signals into ranked recommendations for emergency operations, responders, and government agencies." },
      { property: "og:title", content: "ResQAI — AI Decision Intelligence for Disaster Response" },
      { property: "og:description", content: "Live situational awareness, predictive impact modeling, and AI copilots for every phase of a crisis." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

const kpis = [
  { label: "Active Incidents", value: "47", delta: "+6 last hour", icon: AlertTriangle, tone: "text-destructive" },
  { label: "Shelters Available", value: "128", delta: "82% capacity", icon: Building2, tone: "text-primary" },
  { label: "Teams Deployed", value: "312", delta: "24 en route", icon: Users, tone: "text-primary" },
  { label: "Avg. Response Time", value: "4m 12s", delta: "-38s vs baseline", icon: Clock, tone: "text-success" },
];

const recommendations = [
  { priority: "Critical", title: "Flood risk increasing in Ward 7", body: "Hydrological model projects +2.1m within 90 min. Evacuate low-lying blocks along Riverside Rd.", confidence: 94, tone: "destructive" as const },
  { priority: "High", title: "Recommend opening Shelter B", body: "Shelter A projected to exceed capacity in 42 min. Shelter B has 340 beds and is 3.2 km from displaced zone.", confidence: 88, tone: "default" as const },
  { priority: "Medium", title: "Deploy one additional ambulance to Zone 4", body: "Incident cluster detected: 3 medical calls in 12 min. Nearest unit ETA 9 min — below SLA.", confidence: 81, tone: "secondary" as const },
  { priority: "Advisory", title: "Reroute traffic away from NH-24 corridor", body: "Debris + waterlogging on 1.4 km segment. Suggested detour via Sector 18 saves 11 min avg.", confidence: 76, tone: "outline" as const },
];

const features = [
  { icon: Brain, title: "AI Assistant", desc: "Natural-language copilot for briefings, ICS forms, and situational reports." },
  { icon: Camera, title: "Image Analysis", desc: "Vision models triage citizen photos — damage class, severity, and geolocation." },
  { icon: FileWarning, title: "Incident Reporting", desc: "Structured, multi-channel intake from citizens, field teams, and IoT feeds." },
  { icon: RouteIcon, title: "Safe Route Planning", desc: "Real-time evacuation routing that avoids hazards, closures, and impact zones." },
  { icon: TrendingUp, title: "Predictive Analytics", desc: "Forecast impact spread, resource shortfall, and cascading risk 30–180 min ahead." },
  { icon: Boxes, title: "Resource Allocation", desc: "Optimize placement of shelters, medics, and supplies against live demand." },
];

const steps = [
  { icon: FileWarning, title: "Report", desc: "Ingest signals from citizens, sensors, and satellites." },
  { icon: Brain, title: "Analyze", desc: "Multi-modal AI fuses data and detects anomalies." },
  { icon: Sparkles, title: "Recommend", desc: "Ranked actions with confidence and rationale." },
  { icon: Zap, title: "Respond", desc: "Dispatch, coordinate, and audit every decision." },
];

const gcpStack = [
  { name: "Gemini", desc: "Multi-modal reasoning across imagery, text, and telemetry for the AI copilot.", icon: Sparkles },
  { name: "Vertex AI", desc: "Trains and serves impact-prediction and damage-classification models.", icon: Brain },
  { name: "BigQuery", desc: "Petabyte-scale analytics over historical incidents and live signals.", icon: BarChart3 },
  { name: "Firestore", desc: "Low-latency sync for field teams and citizen apps, offline-capable.", icon: Radio },
  { name: "Cloud Run", desc: "Autoscaling microservices for ingestion, scoring, and notifications.", icon: Activity },
  { name: "Google Maps", desc: "Geospatial layer for routing, geocoding, and the common operating picture.", icon: MapPinned },
];

function Landing() {
  return (
    <div className="min-h-screen bg-background">
      {/* Alert banner */}
      <div className="border-b border-destructive/30 bg-destructive/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-2.5 text-xs sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 font-semibold text-destructive">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-destructive opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-destructive" />
            </span>
            LEVEL 3 · ELEVATED
          </div>
          <div className="flex items-center gap-1.5 text-foreground/80"><AlertTriangle className="h-3.5 w-3.5" /> 47 active incidents</div>
          <div className="flex items-center gap-1.5 text-foreground/80"><Shield className="h-3.5 w-3.5" /> EOC status: <span className="font-medium text-foreground">Operational</span></div>
          <div className="ml-auto flex items-center gap-1.5 text-muted-foreground"><Clock className="h-3.5 w-3.5" /> Updated 12s ago</div>
        </div>
      </div>

      {/* Nav */}
      <header className="sticky top-0 z-30 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground">
              <Radio className="h-4 w-4" />
            </div>
            <div className="font-display text-lg font-bold">ResQAI</div>
          </Link>
          <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
            <a href="#dashboard" className="hover:text-foreground">Live Ops</a>
            <a href="#features" className="hover:text-foreground">Platform</a>
            <a href="#workflow" className="hover:text-foreground">How it works</a>
            <a href="#stack" className="hover:text-foreground">Cloud AI</a>
          </nav>
          <div className="flex items-center gap-2">
            <Button variant="ghost" asChild><Link to="/login">Sign in</Link></Button>
            <Button asChild><Link to="/dashboard/authority">Open Console <ArrowRight className="ml-1 h-4 w-4" /></Link></Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_0%,color-mix(in_oklab,var(--primary)_18%,transparent),transparent_70%)]" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-8 lg:py-24">
          <div className="animate-fade-in">
            <Badge variant="secondary" className="mb-6 rounded-full border border-border/60 px-3 py-1">
              <span className="mr-2 h-2 w-2 rounded-full bg-success" /> System operational · v2.4
            </Badge>
            <h1 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              AI Decision Intelligence for <span className="text-primary">Disaster Response</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              One command surface for citizens, responders, NGOs, and governments. Fuse live signals, predict impact,
              and coordinate action — before, during, and after every crisis.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button size="lg" asChild><Link to="/chat"><Sparkles className="mr-2 h-4 w-4" /> Launch AI Assistant</Link></Button>
              <Button size="lg" variant="outline" asChild><Link to="/report"><AlertTriangle className="mr-2 h-4 w-4" /> Report an Emergency</Link></Button>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-6 text-xs text-muted-foreground">
              <div className="flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-success" /> SOC 2 Type II</div>
              <div className="flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-success" /> ISO 27001</div>
              <div className="flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-success" /> Gov-grade audit</div>
            </div>
          </div>

          {/* Dashboard preview */}
          <div className="relative animate-scale-in">
            <div className="absolute -inset-4 rounded-2xl bg-gradient-to-br from-primary/20 via-transparent to-transparent blur-2xl" />
            <div className="relative card-elevated overflow-hidden rounded-2xl border border-border/80 bg-card p-4 shadow-2xl">
              <div className="flex items-center justify-between border-b border-border/60 pb-3">
                <div className="flex items-center gap-2">
                  <div className="h-2.5 w-2.5 rounded-full bg-destructive/70" />
                  <div className="h-2.5 w-2.5 rounded-full bg-warning/70" />
                  <div className="h-2.5 w-2.5 rounded-full bg-success/70" />
                  <span className="ml-3 text-xs font-medium text-muted-foreground">resqai.eoc/live</span>
                </div>
                <Badge variant="secondary" className="text-[10px]">LIVE</Badge>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-3">
                {[
                  { l: "Incidents", v: "47", c: "text-destructive" },
                  { l: "Teams", v: "312", c: "text-primary" },
                  { l: "Shelters", v: "128", c: "text-success" },
                ].map((s) => (
                  <div key={s.l} className="rounded-lg border border-border/60 bg-muted/30 p-3">
                    <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{s.l}</div>
                    <div className={`mt-1 font-display text-xl font-bold ${s.c}`}>{s.v}</div>
                  </div>
                ))}
              </div>
              <div className="mt-3 rounded-lg border border-border/60 bg-muted/20 p-3">
                <div className="mb-2 flex items-center justify-between text-[11px]">
                  <span className="font-medium text-foreground">Incident volume · 24h</span>
                  <span className="text-muted-foreground">+18%</span>
                </div>
                <div className="flex h-20 items-end gap-1">
                  {[30, 45, 38, 52, 41, 60, 48, 72, 65, 80, 74, 90, 82, 68, 55, 62, 70, 85, 92, 78, 66, 74, 88, 95].map((h, i) => (
                    <div key={i} className="flex-1 rounded-sm bg-gradient-to-t from-primary/40 to-primary" style={{ height: `${h}%` }} />
                  ))}
                </div>
              </div>
              <div className="mt-3 space-y-2">
                {[
                  { c: "bg-destructive", t: "Flood alert · Ward 7", s: "2m ago" },
                  { c: "bg-warning", t: "Structural damage · Sector 12", s: "6m ago" },
                  { c: "bg-primary", t: "Team Alpha dispatched", s: "8m ago" },
                ].map((r) => (
                  <div key={r.t} className="flex items-center gap-3 rounded-md border border-border/60 bg-background/50 px-3 py-2 text-xs">
                    <span className={`h-1.5 w-1.5 rounded-full ${r.c}`} />
                    <span className="flex-1 font-medium text-foreground">{r.t}</span>
                    <span className="text-muted-foreground">{r.s}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Situation Dashboard */}
      <section id="dashboard" className="border-b border-border py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <div className="text-xs font-medium uppercase tracking-wider text-primary">Live Situation</div>
              <h2 className="mt-1 font-display text-3xl font-bold">Operational picture, right now</h2>
            </div>
            <div className="hidden items-center gap-1.5 text-xs text-muted-foreground sm:flex">
              <Dot className="h-4 w-4 animate-pulse text-success" /> Streaming from 340 agencies
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {kpis.map((k) => (
              <div key={k.label} className="card-elevated group relative overflow-hidden p-5 transition-transform hover:-translate-y-0.5">
                <div className="flex items-start justify-between">
                  <div className="text-sm text-muted-foreground">{k.label}</div>
                  <k.icon className={`h-4 w-4 ${k.tone}`} />
                </div>
                <div className="mt-3 font-display text-3xl font-bold text-foreground">{k.value}</div>
                <div className="mt-1 text-xs text-muted-foreground">{k.delta}</div>
                <div className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map preview */}
      <section className="border-b border-border py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="text-xs font-medium uppercase tracking-wider text-primary">Common Operating Picture</div>
              <h2 className="mt-1 font-display text-3xl font-bold">Live geospatial intelligence</h2>
              <p className="mt-2 max-w-xl text-sm text-muted-foreground">Incidents, shelters, hospitals, and predicted impact zones layered on a single interactive map.</p>
            </div>
            <Button variant="outline" asChild><Link to="/map">Open full map <ArrowRight className="ml-1 h-4 w-4" /></Link></Button>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-border shadow-xl">
            {/* Map placeholder */}
            <div className="relative h-[420px] w-full bg-[linear-gradient(135deg,color-mix(in_oklab,var(--primary)_10%,var(--muted))_0%,var(--muted)_50%,color-mix(in_oklab,var(--primary)_6%,var(--muted))_100%)]">
              {/* grid lines */}
              <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(to_right,color-mix(in_oklab,var(--foreground)_8%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklab,var(--foreground)_8%,transparent)_1px,transparent_1px)] [background-size:48px_48px]" />
              {/* flood zone */}
              <div className="absolute left-[10%] top-[45%] h-40 w-56 rounded-[40%] bg-primary/20 blur-md" />
              <div className="absolute left-[55%] top-[20%] h-32 w-40 rounded-[45%] bg-destructive/20 blur-md" />

              {/* markers */}
              {[
                { l: "20%", t: "30%", icon: AlertTriangle, c: "bg-destructive", label: "Fire · Sector 3" },
                { l: "62%", t: "28%", icon: Waves, c: "bg-primary", label: "Flood · Ward 7" },
                { l: "38%", t: "58%", icon: Hospital, c: "bg-success", label: "City Hospital" },
                { l: "72%", t: "62%", icon: Building2, c: "bg-warning", label: "Shelter B" },
                { l: "48%", t: "40%", icon: Ambulance, c: "bg-primary", label: "Team Alpha" },
                { l: "82%", t: "40%", icon: MapPin, c: "bg-destructive", label: "Collapse · Blk 12" },
              ].map((m, i) => (
                <div key={i} className="group absolute -translate-x-1/2 -translate-y-1/2" style={{ left: m.l, top: m.t }}>
                  <div className={`grid h-8 w-8 place-items-center rounded-full ${m.c} text-white shadow-lg ring-4 ring-background`}>
                    <m.icon className="h-4 w-4" />
                  </div>
                  <div className="pointer-events-none absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap rounded-md border border-border bg-background px-2 py-1 text-[10px] font-medium opacity-0 shadow transition-opacity group-hover:opacity-100">
                    {m.label}
                  </div>
                </div>
              ))}

              {/* Legend */}
              <div className="absolute bottom-4 left-4 rounded-xl border border-border bg-background/90 p-3 text-xs shadow-lg backdrop-blur">
                <div className="mb-2 font-semibold text-foreground">Legend</div>
                <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-muted-foreground">
                  <div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-destructive" /> Incidents</div>
                  <div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-warning" /> Shelters</div>
                  <div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-success" /> Hospitals</div>
                  <div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-primary" /> Flood zones</div>
                </div>
              </div>

              {/* Corner control */}
              <div className="absolute right-4 top-4 rounded-lg border border-border bg-background/90 px-3 py-1.5 text-[11px] font-medium shadow backdrop-blur">
                28.6139° N, 77.2090° E
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Recommendations */}
      <section className="border-b border-border bg-muted/30 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="text-xs font-medium uppercase tracking-wider text-primary">AI Recommendations</div>
              <h2 className="mt-1 font-display text-3xl font-bold">Live insights from the ResQAI Copilot</h2>
              <p className="mt-2 max-w-xl text-sm text-muted-foreground">Ranked, explainable actions generated from the current operational picture — updated in real time.</p>
            </div>
            <Badge variant="secondary" className="gap-1.5"><Sparkles className="h-3 w-3" /> Generated 4s ago</Badge>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {recommendations.map((r) => (
              <div key={r.title} className="card-elevated group relative overflow-hidden p-5">
                <div className="mb-3 flex items-center justify-between">
                  <Badge variant={r.tone}>{r.priority}</Badge>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Brain className="h-3.5 w-3.5 text-primary" /> Confidence {r.confidence}%
                  </div>
                </div>
                <h3 className="font-display text-base font-semibold text-foreground">{r.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{r.body}</p>
                <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-3">
                  <div className="h-1.5 w-40 overflow-hidden rounded-full bg-muted">
                    <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${r.confidence}%` }} />
                  </div>
                  <button className="flex items-center gap-1 text-xs font-medium text-primary hover:underline">
                    Review action <ChevronRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="border-b border-border py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <div className="text-xs font-medium uppercase tracking-wider text-primary">Platform</div>
            <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">Built for the Operations Center</h2>
            <p className="mt-3 text-muted-foreground">Every module is designed with the rigor field teams demand — and the clarity commanders need.</p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div key={f.title} className="card-elevated group p-6 transition-transform hover:-translate-y-1">
                <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-base font-semibold">{f.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section id="workflow" className="border-b border-border py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <div className="text-xs font-medium uppercase tracking-wider text-primary">Workflow</div>
            <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">How ResQAI works</h2>
            <p className="mt-3 text-muted-foreground">A closed loop from signal to action, with every decision logged.</p>
          </div>
          <div className="relative mt-14 grid gap-8 md:grid-cols-4">
            <div className="pointer-events-none absolute left-8 right-8 top-6 hidden h-px bg-gradient-to-r from-transparent via-border to-transparent md:block" />
            {steps.map((s, i) => (
              <div key={s.title} className="relative text-center">
                <div className="relative mx-auto grid h-12 w-12 place-items-center rounded-2xl border border-border bg-background shadow-sm">
                  <s.icon className="h-5 w-5 text-primary" />
                  <div className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">{i + 1}</div>
                </div>
                <h3 className="mt-4 font-display text-base font-semibold">{s.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Google Cloud AI */}
      <section id="stack" className="border-b border-border bg-muted/30 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="secondary" className="mb-3">Powered by Google Cloud AI</Badge>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">Enterprise-grade AI stack</h2>
            <p className="mt-3 text-muted-foreground">ResQAI runs on a hardened Google Cloud foundation — from foundation models to geospatial services.</p>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {gcpStack.map((g) => (
              <div key={g.name} className="card-elevated flex items-start gap-4 p-5">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-border bg-background">
                  <g.icon className="h-5 w-5 text-primary" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-display text-sm font-semibold">{g.name}</h3>
                    <Badge variant="outline" className="text-[10px]">GCP</Badge>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{g.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold">Ready when the moment is</h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">Deploy ResQAI across your agency in days. SOC 2, ISO 27001, and government-grade audit trails included.</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button size="lg" asChild><Link to="/login">Request Access</Link></Button>
            <Button size="lg" variant="ghost" asChild><Link to="/chat"><MessageSquare className="mr-2 h-4 w-4" /> Try the AI Copilot</Link></Button>
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 text-sm text-muted-foreground sm:flex-row sm:px-6 lg:px-8">
          <div>© {new Date().getFullYear()} ResQAI — Response Intelligence.</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-foreground">Privacy</a>
            <a href="#" className="hover:text-foreground">Terms</a>
            <a href="#" className="hover:text-foreground">Status</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
