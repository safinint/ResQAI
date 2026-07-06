import { createFileRoute } from "@tanstack/react-router";
import { Download, TrendingUp, TrendingDown, Clock, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_app/analytics")({
  component: Analytics,
  head: () => ({ meta: [{ title: "Analytics · ResQAI" }] }),
});

const metrics = [
  { label: "Incidents (30d)", value: "1,284", delta: "+8.4%", up: true, icon: TrendingUp },
  { label: "Avg. resolution", value: "42 min", delta: "-6 min", up: false, icon: Clock },
  { label: "Lives assisted", value: "24,910", delta: "+12.1%", up: true, icon: ShieldCheck },
  { label: "False positives", value: "3.2%", delta: "-0.8%", up: false, icon: TrendingDown },
];

const bars = [42, 60, 38, 72, 55, 80, 66, 90, 58, 74, 62, 88, 70, 45];

function Analytics() {
  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        eyebrow="Insights"
        title="Analytics"
        description="Operational performance, model accuracy, and outcomes across your regions."
        actions={<Button variant="outline"><Download className="mr-2 h-4 w-4" />Export report</Button>}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((m) => (
          <div key={m.label} className="card-elevated p-5">
            <div className="flex items-center justify-between">
              <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{m.label}</div>
              <m.icon className="h-4 w-4 text-primary" />
            </div>
            <div className="mt-3 font-display text-3xl font-bold">{m.value}</div>
            <div className={`mt-1 text-xs font-medium ${m.up ? "text-success" : "text-success"}`}>{m.delta} vs prior 30d</div>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <section className="card-elevated p-5 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold">Incident volume</h2>
            <div className="text-xs text-muted-foreground">Last 14 days</div>
          </div>
          <div className="mt-6 flex h-56 items-end gap-2">
            {bars.map((v, i) => (
              <div key={i} className="flex-1">
                <div
                  className="rounded-t-md bg-gradient-to-t from-primary to-primary-glow transition-all hover:opacity-80"
                  style={{ height: `${v}%` }}
                />
              </div>
            ))}
          </div>
          <div className="mt-3 flex justify-between text-[10px] text-muted-foreground">
            {["W1", "", "", "", "", "", "W2", "", "", "", "", "", "W3", ""].map((l, i) => <span key={i}>{l}</span>)}
          </div>
        </section>

        <section className="card-elevated p-5">
          <h2 className="font-display text-lg font-semibold">By category</h2>
          <ul className="mt-5 space-y-4">
            {[
              { label: "Floods", pct: 34, tone: "bg-info" },
              { label: "Fires", pct: 22, tone: "bg-warning" },
              { label: "Earthquakes", pct: 14, tone: "bg-critical" },
              { label: "Medical", pct: 18, tone: "bg-primary" },
              { label: "Other", pct: 12, tone: "bg-muted-foreground" },
            ].map((c) => (
              <li key={c.label}>
                <div className="mb-1 flex justify-between text-xs">
                  <span className="font-medium">{c.label}</span>
                  <span className="text-muted-foreground">{c.pct}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-muted">
                  <div className={`h-full ${c.tone}`} style={{ width: `${c.pct}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="card-elevated mt-6 p-5">
        <h2 className="font-display text-lg font-semibold">Model performance</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {[
            { label: "Precision", value: "94.2%" },
            { label: "Recall", value: "91.8%" },
            { label: "Median latency", value: "1.8s" },
          ].map((s) => (
            <div key={s.label} className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs uppercase tracking-wider text-muted-foreground">{s.label}</div>
              <div className="mt-1 font-display text-2xl font-bold">{s.value}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
