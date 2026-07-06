import { Bell, Moon, Search, Sun, User, LogOut, Settings as SettingsIcon, Shield, CircleUser } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useTheme } from "@/components/theme-provider";
import { Link } from "@tanstack/react-router";

const notifications = [
  { id: 1, title: "Flash flood alert — District 7", time: "2m", level: "critical" as const },
  { id: 2, title: "Field team Alpha checked in", time: "12m", level: "info" as const },
  { id: 3, title: "AI model predicts aftershock risk +18%", time: "1h", level: "warning" as const },
  { id: 4, title: "Weekly report ready for review", time: "3h", level: "info" as const },
];

const levelStyle = {
  critical: "bg-critical",
  warning: "bg-warning",
  info: "bg-info",
};

export function Topbar() {
  const { theme, toggle } = useTheme();

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-2 border-b border-border bg-background/80 px-3 backdrop-blur-md sm:px-4">
      <SidebarTrigger className="shrink-0" />
      <Separator orientation="vertical" className="mx-1 hidden h-6 sm:block" />

      <div className="relative min-w-0 flex-1 max-w-xl">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search incidents, teams, regions, reports…"
          className="h-9 rounded-lg pl-9 pr-16 bg-muted/50 border-transparent focus-visible:bg-card focus-visible:border-border"
        />
        <kbd className="pointer-events-none absolute right-2 top-1/2 hidden -translate-y-1/2 rounded border border-border bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground sm:inline-block">
          ⌘K
        </kbd>
      </div>

      <div className="ml-auto flex items-center gap-1">
        <Button variant="ghost" size="icon" aria-label="Toggle theme" onClick={toggle} className="rounded-lg">
          {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </Button>

        <Popover>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="icon" aria-label="Notifications" className="relative rounded-lg">
              <Bell className="h-4 w-4" />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-critical ring-2 ring-background" />
            </Button>
          </PopoverTrigger>
          <PopoverContent align="end" className="w-80 p-0">
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <div className="text-sm font-semibold">Notifications</div>
              <Badge variant="secondary" className="rounded-full">{notifications.length} new</Badge>
            </div>
            <ul className="max-h-80 overflow-auto">
              {notifications.map((n) => (
                <li key={n.id} className="flex items-start gap-3 border-b border-border/60 px-4 py-3 last:border-0 hover:bg-muted/40">
                  <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${levelStyle[n.level]}`} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm text-foreground">{n.title}</p>
                    <p className="text-xs text-muted-foreground">{n.time} ago</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t border-border p-2">
              <Button variant="ghost" size="sm" className="w-full justify-center">View all</Button>
            </div>
          </PopoverContent>
        </Popover>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-9 gap-2 rounded-lg px-2">
              <Avatar className="h-7 w-7">
                <AvatarFallback className="bg-primary text-primary-foreground text-xs font-semibold">AR</AvatarFallback>
              </Avatar>
              <div className="hidden text-left leading-tight sm:block">
                <div className="text-xs font-semibold">Ava Reyes</div>
                <div className="text-[10px] text-muted-foreground">Field Coordinator</div>
              </div>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>
              <div className="flex flex-col">
                <span className="text-sm">Ava Reyes</span>
                <span className="text-xs font-normal text-muted-foreground">ava.reyes@resqai.org</span>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem><CircleUser className="mr-2 h-4 w-4" />Profile</DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link to="/settings"><SettingsIcon className="mr-2 h-4 w-4" />Settings</Link>
            </DropdownMenuItem>
            <DropdownMenuItem><Shield className="mr-2 h-4 w-4" />Security</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link to="/login" className="text-destructive"><LogOut className="mr-2 h-4 w-4" />Sign out</Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}

// prevent unused import lint
void User;
