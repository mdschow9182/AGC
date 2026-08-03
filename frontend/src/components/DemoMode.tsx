import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Play, Pause, Activity, Zap } from "lucide-react";

interface DemoModeProps {
  onEnabledChange?: (enabled: boolean) => void;
}

export function DemoMode({ onEnabledChange }: DemoModeProps) {
  const [enabled, setEnabled] = useState(false);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    // Check if demo mode was previously enabled
    const saved = localStorage.getItem("demoMode");
    if (saved === "true") {
      setEnabled(true);
      onEnabledChange?.(true);
    }
  }, [onEnabledChange]);

  const toggleDemoMode = (checked: boolean) => {
    setEnabled(checked);
    localStorage.setItem("demoMode", checked.toString());
    onEnabledChange?.(checked);
    
    if (checked) {
      setGenerating(true);
      setTimeout(() => setGenerating(false), 1000);
    }
  };

  return (
    <div className="flex items-center gap-3 rounded-lg border border-primary/30 bg-primary/10 p-3">
      <div className="flex items-center gap-2">
        {enabled ? (
          <Activity className="h-4 w-4 text-primary animate-pulse" />
        ) : (
          <Zap className="h-4 w-4 text-muted-foreground" />
        )}
        <span className="text-sm font-medium">Demo Mode</span>
      </div>
      <Switch
        checked={enabled}
        onCheckedChange={toggleDemoMode}
        disabled={generating}
      />
      {enabled && (
        <Badge className="bg-primary/15 text-primary">
          {generating ? "Generating..." : "Active"}
        </Badge>
      )}
    </div>
  );
}