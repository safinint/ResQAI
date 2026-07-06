import { createFileRoute, Link } from "@tanstack/react-router";
import { Radio } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

export const Route = createFileRoute("/login")({
  component: Login,
  head: () => ({
    meta: [
      { title: "Sign in · ResQAI" },
      { name: "description", content: "Sign in to the ResQAI response intelligence console." },
      { name: "robots", content: "noindex" },
    ],
  }),
});

function Login() {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-sidebar text-sidebar-foreground lg:block">
        <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_30%_20%,color-mix(in_oklab,var(--sidebar-primary)_30%,transparent),transparent_70%)]" />
        <div className="relative flex h-full flex-col justify-between p-10">
          <Link to="/" className="flex items-center gap-2">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-sidebar-primary text-sidebar-primary-foreground">
              <Radio className="h-4 w-4" />
            </div>
            <div className="font-display text-lg font-bold">ResQAI</div>
          </Link>
          <div className="max-w-md">
            <div className="text-xs font-medium uppercase tracking-wider text-sidebar-primary">
              Response Intelligence
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold">
              One console. Every signal. Every responder. Every second matters.
            </h2>
            <p className="mt-4 text-sm text-sidebar-foreground/70">
              Trusted by 340+ agencies across 62 regions to coordinate disaster response in real time.
            </p>
          </div>
          <div className="text-xs text-sidebar-foreground/50">© {new Date().getFullYear()} ResQAI</div>
        </div>
      </div>

      <div className="flex items-center justify-center bg-background p-6 sm:p-10">
        <div className="w-full max-w-sm">
          <div className="mb-8 lg:hidden">
            <Link to="/" className="flex items-center gap-2">
              <div className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground">
                <Radio className="h-4 w-4" />
              </div>
              <div className="font-display text-lg font-bold">ResQAI</div>
            </Link>
          </div>
          <h1 className="font-display text-2xl font-bold">Sign in to your console</h1>
          <p className="mt-1 text-sm text-muted-foreground">Welcome back. Enter your credentials to continue.</p>

          <form className="mt-8 space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-1.5">
              <Label htmlFor="email">Work email</Label>
              <Input id="email" type="email" placeholder="you@agency.gov" autoComplete="email" />
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <a href="#" className="text-xs text-primary hover:underline">Forgot?</a>
              </div>
              <Input id="password" type="password" placeholder="••••••••" autoComplete="current-password" />
            </div>
            <Button className="w-full" type="submit" asChild>
              <Link to="/dashboard/citizen">Continue</Link>
            </Button>
          </form>

          <div className="my-6 flex items-center gap-3">
            <Separator className="flex-1" />
            <span className="text-xs text-muted-foreground">OR</span>
            <Separator className="flex-1" />
          </div>

          <div className="grid gap-2">
            <Button variant="outline" className="w-full">Continue with SSO</Button>
            <Button variant="outline" className="w-full">Continue with Google</Button>
          </div>

          <p className="mt-8 text-center text-xs text-muted-foreground">
            New to ResQAI? <a href="#" className="text-primary hover:underline">Request access</a>
          </p>
        </div>
      </div>
    </div>
  );
}
