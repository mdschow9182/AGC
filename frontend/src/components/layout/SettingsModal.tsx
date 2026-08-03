import { useEffect, useState } from "react";
import { Settings2, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

interface SettingsValues {
  refreshInterval: string;
  apiBaseUrl: string;
  mqttStatus: string;
  language: string;
  units: string;
  theme: string;
}

const defaultSettings: SettingsValues = {
  refreshInterval: "10s",
  apiBaseUrl: "http://localhost:4000",
  mqttStatus: "Connected",
  language: "English",
  units: "Metric",
  theme: "Dark",
};

export function SettingsModal() {
  const [settings, setSettings] = useState<SettingsValues>(defaultSettings);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem("agc-settings");
    if (stored) {
      setSettings(JSON.parse(stored));
    }
  }, []);

  const handleSave = () => {
    window.localStorage.setItem("agc-settings", JSON.stringify(settings));
    setOpen(false);
  };

  const handleReset = () => {
    setSettings(defaultSettings);
    window.localStorage.setItem("agc-settings", JSON.stringify(defaultSettings));
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Settings">
          <Settings2 className="h-5 w-5" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Application Settings</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-2">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm text-muted-foreground">Theme</label>
              <Select value={settings.theme} onValueChange={(value) => setSettings((current) => ({ ...current, theme: value }))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Dark">Dark</SelectItem>
                  <SelectItem value="Light">Light</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="mb-1 block text-sm text-muted-foreground">Refresh Interval</label>
              <Select value={settings.refreshInterval} onValueChange={(value) => setSettings((current) => ({ ...current, refreshInterval: value }))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="5s">5s</SelectItem>
                  <SelectItem value="10s">10s</SelectItem>
                  <SelectItem value="30s">30s</SelectItem>
                  <SelectItem value="60s">60s</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-sm text-muted-foreground">API Base URL</label>
            <Input value={settings.apiBaseUrl} onChange={(event) => setSettings((current) => ({ ...current, apiBaseUrl: event.target.value }))} />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm text-muted-foreground">MQTT Broker Status</label>
              <Input value={settings.mqttStatus} onChange={(event) => setSettings((current) => ({ ...current, mqttStatus: event.target.value }))} />
            </div>
            <div>
              <label className="mb-1 block text-sm text-muted-foreground">Language</label>
              <Select value={settings.language} onValueChange={(value) => setSettings((current) => ({ ...current, language: value }))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="English">English</SelectItem>
                  <SelectItem value="Spanish">Spanish</SelectItem>
                  <SelectItem value="French">French</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-sm text-muted-foreground">Units</label>
            <Select value={settings.units} onValueChange={(value) => setSettings((current) => ({ ...current, units: value }))}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Metric">Metric</SelectItem>
                <SelectItem value="Imperial">Imperial</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            <Button onClick={handleSave}>Save Settings</Button>
            <Button variant="outline" onClick={handleReset}>
              <RotateCcw className="mr-2 h-4 w-4" /> Reset to Default
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
