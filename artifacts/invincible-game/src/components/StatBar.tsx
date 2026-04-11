interface StatBarProps {
  label: string;
  current: number;
  max: number;
  color?: string;
  showNumbers?: boolean;
}

export function StatBar({ label, current, max, color = "primary", showNumbers = true }: StatBarProps) {
  const pct = max > 0 ? Math.max(0, Math.min(100, (current / max) * 100)) : 0;
  const barColor =
    color === "hp"
      ? "linear-gradient(90deg, hsl(0 75% 40%), hsl(14 90% 55%))"
      : color === "xp"
      ? "linear-gradient(90deg, hsl(200 80% 35%), hsl(200 80% 55%))"
      : color === "enemy"
      ? "linear-gradient(90deg, hsl(0 70% 35%), hsl(0 60% 50%))"
      : "linear-gradient(90deg, hsl(14 90% 40%), hsl(14 90% 60%))";

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-1">
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">{label}</span>
        {showNumbers && (
          <span className="text-xs font-mono text-foreground">
            {current} / {max}
          </span>
        )}
      </div>
      <div className="w-full h-3 bg-muted rounded-full overflow-hidden border border-border">
        <div
          className="h-full rounded-full transition-all duration-400 ease-out"
          style={{ width: `${pct}%`, background: barColor }}
        />
      </div>
    </div>
  );
}
