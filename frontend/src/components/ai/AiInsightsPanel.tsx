import { Sparkles } from "lucide-react";

const insights = [
  "Digester temperature below optimal.",
  "Methane production expected to increase tomorrow.",
  "Compressor efficiency reduced by 5%.",
  "H₂S concentration rising.",
  "Predictive maintenance recommended.",
  "Estimated energy generation today is 18.4 MWh.",
  "Plant operating normally.",
];

export function AiInsightsPanel() {
  return (
    <div className="rounded-lg border border-border/60 bg-background/70 p-4">
      <div className="mb-4 flex items-center gap-2">
        <Sparkles className="h-4 w-4 text-primary" />
        <h3 className="font-semibold text-foreground">AI Insights</h3>
      </div>
      <div className="space-y-2">
        {insights.map((insight) => (
          <div key={insight} className="rounded-lg border border-border/50 bg-muted/20 p-3 text-sm text-muted-foreground">
            {insight}
          </div>
        ))}
      </div>
    </div>
  );
}
