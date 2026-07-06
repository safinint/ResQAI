import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useTheme } from "@/components/theme-provider";

export const Route = createFileRoute("/_app/settings")({
  component: SettingsPage,
  head: () => ({ meta: [{ title: "Settings · ResQAI" }] }),
});

function SettingsPage() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader eyebrow="Account" title="Settings" description="Manage your profile, preferences, and platform behavior." />

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList>
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="appearance">Appearance</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <div className="card-elevated p-6">
            <div className="flex items-center gap-4">
              <Avatar className="h-16 w-16">
                <AvatarFallback className="bg-primary text-primary-foreground text-lg font-semibold">AR</AvatarFallback>
              </Avatar>
              <div className="min-w-0">
                <div className="font-display text-lg font-semibold">Ava Reyes</div>
                <div className="text-sm text-muted-foreground">Field Coordinator · Region West</div>
              </div>
              <Button variant="outline" className="ml-auto">Change photo</Button>
            </div>
            <Separator className="my-6" />
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5"><Label>Full name</Label><Input defaultValue="Ava Reyes" /></div>
              <div className="space-y-1.5"><Label>Email</Label><Input defaultValue="ava.reyes@resqai.org" /></div>
              <div className="space-y-1.5"><Label>Phone</Label><Input defaultValue="+1 (555) 214-9032" /></div>
              <div className="space-y-1.5"><Label>Role</Label><Input defaultValue="Field Coordinator" /></div>
            </div>
            <div className="mt-6 flex justify-end gap-2">
              <Button variant="ghost">Cancel</Button>
              <Button>Save changes</Button>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="notifications">
          <div className="card-elevated divide-y divide-border">
            {[
              { title: "Critical alerts", desc: "Push notifications for Level 1 incidents", on: true },
              { title: "Weekly briefings", desc: "Summary reports delivered every Monday", on: true },
              { title: "Model updates", desc: "Notify when a new AI model is deployed", on: false },
              { title: "Team activity", desc: "Check-ins, status changes, and shifts", on: true },
            ].map((n) => (
              <div key={n.title} className="flex items-center justify-between p-5">
                <div className="min-w-0 pr-4">
                  <div className="font-medium">{n.title}</div>
                  <div className="text-sm text-muted-foreground">{n.desc}</div>
                </div>
                <Switch defaultChecked={n.on} />
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="appearance">
          <div className="card-elevated p-6">
            <div className="font-display text-base font-semibold">Theme</div>
            <p className="mt-1 text-sm text-muted-foreground">Choose how ResQAI looks on this device.</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {(["light", "dark"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setTheme(t)}
                  className={`rounded-xl border p-4 text-left transition ${theme === t ? "border-primary ring-2 ring-primary/30" : "border-border hover:bg-muted/40"}`}
                >
                  <div className={`mb-3 h-20 rounded-lg ${t === "light" ? "bg-white" : "bg-neutral-900"} border border-border`} />
                  <div className="font-medium capitalize">{t}</div>
                  <div className="text-xs text-muted-foreground">{t === "light" ? "Bright, high-contrast" : "Low-glare, ops-friendly"}</div>
                </button>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="security">
          <div className="card-elevated space-y-5 p-6">
            <div>
              <div className="font-display text-base font-semibold">Password</div>
              <p className="mt-1 text-sm text-muted-foreground">Last changed 42 days ago.</p>
              <Button variant="outline" className="mt-3">Change password</Button>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Two-factor authentication</div>
                <div className="text-sm text-muted-foreground">Add an extra layer of security via authenticator app.</div>
              </div>
              <Switch defaultChecked />
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
