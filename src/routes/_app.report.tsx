import { useState } from "react";
import { submitIncident } from "@/lib/api";
import { createFileRoute } from "@tanstack/react-router";
import { Siren, MapPin, Camera, Upload, Loader2 } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export const Route = createFileRoute("/_app/report")({
  component: ReportIncident,
});

function ReportIncident() {
  // 1. The "Brain" of our form. This tracks everything the user types.
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [severity, setSeverity] = useState("moderate");
  const [description, setDescription] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // 2. The function that fires when you click "Submit"
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Package the data exactly how your Python FastAPI expects it
      const incidentData = {
        title: title || "Untitled Incident", // Fallback if empty
        description: description,
        category: category || "other",
        severity: severity,
        // Using default coordinates for the prototype 
        latitude: 10.8231, 
        longitude: 78.6912,
        image_url: ""
      };

      console.log("Sending to backend:", incidentData);
      
      // Fire the API request!
      const result = await submitIncident(incidentData);
      
      console.log("Success! Backend saved:", result);
      alert("Incident successfully reported and saved to database!");
      
      // Clear the form
      setTitle("");
      setCategory("");
      setSeverity("moderate");
      setDescription("");

    } catch (error) {
      console.error("Failed to submit incident:", error);
      alert("Error saving incident. Check if your backend is running!");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader
        eyebrow="Emergency"
        title="Report an incident"
        description="Every report is reviewed by AI within seconds and routed to the closest responder team."
      />

      {/* 3. Connect the form to our handleSubmit function */}
      <form onSubmit={handleSubmit} className="grid gap-6 lg:grid-cols-3">
        <div className="card-elevated space-y-5 p-6 lg:col-span-2">
          
          <div className="space-y-1.5">
            <Label>Incident Title</Label>
            <Input 
              placeholder="e.g. Severe flooding on Main Street" 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label>Incident type</Label>
              <Select value={category} onValueChange={setCategory} required>
                <SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="flood">Flood</SelectItem>
                  <SelectItem value="fire">Fire</SelectItem>
                  <SelectItem value="earthquake">Earthquake</SelectItem>
                  <SelectItem value="medical">Medical emergency</SelectItem>
                  <SelectItem value="hazmat">Hazardous material</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Location</Label>
              <div className="relative">
                <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input placeholder="Auto-detected coordinates" disabled className="pl-9" />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Severity</Label>
            <RadioGroup value={severity} onValueChange={setSeverity} className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {["Low", "Moderate", "High", "Critical"].map((s) => (
                <label
                  key={s}
                  className="flex cursor-pointer items-center gap-2 rounded-lg border border-border bg-card px-3 py-2.5 text-sm hover:bg-muted/40 has-[button[data-state=checked]]:border-primary has-[button[data-state=checked]]:bg-primary/5"
                >
                  <RadioGroupItem value={s.toLowerCase()} />
                  {s}
                </label>
              ))}
            </RadioGroup>
          </div>

          <div className="space-y-1.5">
            <Label>Description</Label>
            <Textarea 
              rows={5} 
              placeholder="Describe what you're seeing. Include hazards, people affected, and access notes." 
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label>Photos & media</Label>
            <div className="grid gap-2 sm:grid-cols-2">
              <Button variant="outline" type="button" className="h-24 flex-col gap-1.5">
                <Camera className="h-5 w-5" /> Take photo
              </Button>
              <Button variant="outline" type="button" className="h-24 flex-col gap-1.5">
                <Upload className="h-5 w-5" /> Upload files
              </Button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2 border-t border-border pt-5">
            <Button variant="ghost" type="button" disabled={isLoading}>Save draft</Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Siren className="mr-2 h-4 w-4" />}
              {isLoading ? "Submitting..." : "Submit report"}
            </Button>
          </div>
        </div>

        <aside className="card-elevated space-y-4 p-6">
          <h3 className="font-display text-base font-semibold">Reporter</h3>
          <div className="space-y-1.5">
            <Label>Full name</Label>
            <Input placeholder="Optional" />
          </div>
          <div className="space-y-1.5">
            <Label>Phone</Label>
            <Input placeholder="+1 (555) 000-0000" />
          </div>
          <div className="rounded-xl border border-border bg-muted/40 p-4 text-xs text-muted-foreground">
            Your identity is protected. Reports are anonymized before being shared publicly. For life-threatening emergencies, call your local emergency number immediately.
          </div>
        </aside>
      </form>
    </div>
  );
}