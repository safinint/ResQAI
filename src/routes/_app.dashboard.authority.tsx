import { createFileRoute } from "@tanstack/react-router";
import { Activity, AlertOctagon, ArrowDownRight, ArrowUpRight, Radio, Users, Truck, Timer } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const Route = createFileRoute("/_app/dashboard/authority")({
  component: AuthorityDashboard,
  head: () => ({ meta: [{ title: "Authority Dashboard · ResQAI" }] }),
});

const kpis = [
  { label: "Active incidents", value: "37", delta: "+4", up: true, icon: AlertOctagon, tone: "text-critical" },
  { label: "Field responders", value: "218", delta: "+12", up: true, icon: Users, tone: "text-primary" },
  { label: "Assets deployed", value: "84", delta: "-2", up: false, icon: Truck, tone: "text-info" },
  { label: "Avg. response", value: "6.2m", delta: "-0.4m", up: false, icon: Timer, tone: "text-success" },
];

const incidents = [
  { id: "INC-2481", type: "Flood", region: "District 7", severity: "Critical", teams: 4, updated: "2m" },
  { id: "INC-2478", type: "Wildfire", region: "Ridgeline North", severity: "High", teams: 6, updated: "8m" },
  { id: "INC-2475", type: "Earthquake", region: "Bay Corridor", severity: "Moderate", teams: 3, updated: "22m" },
  { id: "INC-2470", type: "Landslide", region: "Hillcrest", severity: "High", teams: 2, updated: "41m" },
  { id: "INC-2466", type: "Chemical", region: "Port 12", severity: "Critical", teams: 5, updated: "1h" },
];

const sevMap: Record<string, string> = {
  Critical: "bg-critical text-critical-foreground",
  High: "bg-warning text-warning-foreground",
  Moderate: "bg-info text-info-foreground",
};

function AuthorityDashboard() {
  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        eyebrow="Emergency Operations Center"
        title="Command overview"
        description="Live operational picture across all active regions."
        actions={
          <>
            <Tabs defaultValue="24h">
              <TabsList>
                <TabsTrigger value="1h">1h</TabsTrigger>
                <TabsTrigger value="24h">24h</TabsTrigger>
                <TabsTrigger value="7d">7d</TabsTrigger>
              </TabsList>
            </Tabs>
            <Button>Broadcast alert</Button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((k) => (
          <div key={k.label} className="card-elevated p-5">
            <div className="flex items-center justify-between">
              <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{k.label}</div>
              <k.icon className={`h-4 w-4 ${k.tone}`} />
            </div>
            <div className="mt-3 flex items-end justify-between">
              <div className="font-display text-3xl font-bold">{k.value}</div>
              <div className={`flex items-center gap-1 text-xs font-medium ${k.up ? "text-critical" : "text-success"}`}>
                {k.up ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowDownRight className="h-3.5 w-3.5" />}
                {k.delta}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <section className="card-elevated lg:col-span-2">
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <h2 className="font-display text-lg font-semibold">Active incidents</h2>
            <Button variant="ghost" size="sm">Open queue <ArrowUpRight className="ml-1 h-3.5 w-3.5" /></Button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground">
                  <th className="px-5 py-3 font-medium">Incident</th>
                  <th className="px-5 py-3 font-medium">Region</th>
                  <th className="px-5 py-3 font-medium">Severity</th>
                  <th className="px-5 py-3 font-medium">Teams</th>
                  <th className="px-5 py-3 font-medium">Updated</th>
                </tr>
              </thead>
              <tbody>
                {incidents.map((i) => (
                  <tr key={i.id} className="border-t border-border hover:bg-muted/40">
                    <td className="px-5 py-3">
                      <div className="font-medium">{i.type}</div>
                      <div className="text-xs text-muted-foreground">{i.id}</div>
                    </td>
                    <td className="px-5 py-3 text-muted-foreground">{i.region}</td>
                    <td className="px-5 py-3">
                      <Badge className={`${sevMap[i.severity]} hover:${sevMap[i.severity]}`}>{i.severity}</Badge>
                    </td>
                    <td className="px-5 py-3 font-medium">{i.teams}</td>
                    <td className="px-5 py-3 text-muted-foreground">{i.updated}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="card-elevated p-5">
          <h2 className="mb-4 flex items-center gap-2 font-display text-lg font-semibold">
            <Activity className="h-4 w-4 text-primary" /> System signals
          </h2>
          <ul className="space-y-4 text-sm">
            {[
              { label: "Seismic network", value: "Nominal", tone: "text-success" },
              { label: "Weather ingest", value: "Nominal", tone: "text-success" },
              { label: "Social feeds", value: "Degraded", tone: "text-warning" },
              { label: "Satellite feed", value: "Nominal", tone: "text-success" },
              { label: "Comms (LMR)", value: "Nominal", tone: "text-success" },
            ].map((s) => (
              <li key={s.label} className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Radio className="h-3.5 w-3.5" /> {s.label}
                </div>
                <span className={`text-sm font-medium ${s.tone}`}>{s.value}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
