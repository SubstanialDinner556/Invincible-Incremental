import { useState, useEffect, useRef, useCallback } from "react";
import { saveSlot } from "@/lib/storage";
import type { SaveSlot, StatKey } from "@/types/game";

interface TrainingProps {
  slot: SaveSlot;
  onSlotUpdate: (slot: SaveSlot) => void;
  onExit: () => void;
}

interface Dot {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
}

const DOT_COLORS = {
  strength: ["#e74c3c", "#c0392b", "#e67e22"],
  defense: ["#2980b9", "#1abc9c", "#16a085"],
  speed: ["#f39c12", "#f1c40f", "#e67e22"],
};

export function Training({ slot, onSlotUpdate, onExit }: TrainingProps) {
  const [selectedStat, setSelectedStat] = useState<StatKey | null>(null);
  const [phase, setPhase] = useState<"select" | "countdown" | "active" | "result">("select");
  const [timeLeft, setTimeLeft] = useState(20);
  const [dots, setDots] = useState<Dot[]>([]);
  const [score, setScore] = useState(0);
  const [countdown, setCountdown] = useState(3);
  const arenaRef = useRef<HTMLDivElement>(null);
  const dotIdRef = useRef(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const spawnDot = useCallback(() => {
    if (!arenaRef.current || !selectedStat) return;
    const { width, height } = arenaRef.current.getBoundingClientRect();
    const margin = 40;
    const size = 28 + Math.random() * 20;
    const colors = DOT_COLORS[selectedStat];
    const color = colors[Math.floor(Math.random() * colors.length)];
    const newDot: Dot = {
      id: dotIdRef.current++,
      x: margin + Math.random() * (width - margin * 2 - size),
      y: margin + Math.random() * (height - margin * 2 - size),
      size,
      color,
    };
    setDots((prev) => {
      const next = [...prev, newDot];
      return next.slice(-10);
    });
    setTimeout(() => {
      setDots((prev) => prev.filter((d) => d.id !== newDot.id));
    }, 1200 + Math.random() * 600);
  }, [selectedStat]);

  useEffect(() => {
    if (phase === "countdown") {
      if (countdown <= 0) {
        setPhase("active");
        return;
      }
      const t = setTimeout(() => setCountdown((c) => c - 1), 1000);
      return () => clearTimeout(t);
    }
  }, [phase, countdown]);

  useEffect(() => {
    if (phase !== "active") return;
    const spawnInterval = setInterval(spawnDot, 400);
    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(spawnInterval);
          clearInterval(timer);
          setDots([]);
          setPhase("result");
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => {
      clearInterval(spawnInterval);
      clearInterval(timer);
    };
  }, [phase, spawnDot]);

  const handleDotClick = (id: number) => {
    if (phase !== "active") return;
    setDots((prev) => prev.filter((d) => d.id !== id));
    setScore((s) => s + 1);
  };

  const handleApplyGains = () => {
    if (!selectedStat) return;
    const updated = {
      ...slot,
      trainedStats: {
        ...slot.trainedStats,
        [selectedStat]: slot.trainedStats[selectedStat] + score,
      },
    };
    saveSlot(updated);
    onSlotUpdate(updated);
    onExit();
  };

  const startTraining = (stat: StatKey) => {
    setSelectedStat(stat);
    setScore(0);
    setTimeLeft(20);
    setCountdown(3);
    setDots([]);
    setPhase("countdown");
  };

  const statConfig = {
    strength: { label: "Strength", emoji: "💪", desc: "Hit harder. Raw power.", color: "#e74c3c" },
    defense: { label: "Defense", emoji: "🛡", desc: "Take less damage. Endure.", color: "#2980b9" },
    speed: { label: "Speed", emoji: "⚡", desc: "Move faster. Act first.", color: "#f39c12" },
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-card border-b border-border px-4 py-2 flex items-center justify-between">
        <button onClick={onExit} className="text-sm text-muted-foreground hover:text-foreground">← Hub</button>
        <p className="font-bold">Training</p>
        <div />
      </header>

      {phase === "select" && (
        <div className="flex-1 flex flex-col items-center justify-center p-6 gap-6 max-w-md mx-auto w-full">
          <div className="text-center">
            <h2 className="text-2xl font-black text-foreground mb-1">Choose a Stat to Train</h2>
            <p className="text-muted-foreground text-sm">Click the dots as fast as you can. Each hit = 1 stat point.</p>
          </div>

          <div className="w-full space-y-3">
            {(["strength", "defense", "speed"] as StatKey[]).map((stat) => {
              const c = statConfig[stat];
              return (
                <button
                  key={stat}
                  onClick={() => startTraining(stat)}
                  className="w-full card-base flex items-center gap-4 py-4 hover:brightness-110 transition-all text-left"
                  style={{ borderColor: c.color + "44" }}
                >
                  <span className="text-2xl">{c.emoji}</span>
                  <div className="flex-1">
                    <p className="font-bold text-foreground">{c.label}</p>
                    <p className="text-xs text-muted-foreground">{c.desc}</p>
                  </div>
                  <div className="text-right text-xs text-muted-foreground">
                    <p className="font-bold text-foreground">{slot.baseStats[stat] + slot.trainedStats[stat]}</p>
                    <p>current</p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="card-base w-full text-center text-sm text-muted-foreground">
            <p className="font-semibold text-foreground mb-1">How it Works</p>
            <p>Dots appear on screen for a limited time. Click them before they vanish. You have 20 seconds.</p>
          </div>
        </div>
      )}

      {phase === "countdown" && selectedStat && (
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <p className="text-muted-foreground mb-4 text-lg font-semibold uppercase tracking-widest">
              Training {statConfig[selectedStat].label}
            </p>
            <p className="text-9xl font-black" style={{ color: statConfig[selectedStat].color }}>
              {countdown === 0 ? "GO!" : countdown}
            </p>
          </div>
        </div>
      )}

      {(phase === "active") && selectedStat && (
        <div className="flex-1 flex flex-col">
          <div className="flex items-center justify-between px-4 py-3 bg-card border-b border-border">
            <div className="text-sm">
              <span className="text-muted-foreground">Score: </span>
              <span className="font-black text-accent text-lg">{score}</span>
            </div>
            <div className="text-sm font-semibold" style={{ color: timeLeft <= 5 ? "#e74c3c" : "hsl(var(--foreground))" }}>
              {timeLeft}s
            </div>
            <p className="text-sm text-muted-foreground capitalize">{statConfig[selectedStat].label}</p>
          </div>

          <div className="w-full h-1.5 bg-muted">
            <div
              className="h-full transition-all duration-1000"
              style={{
                width: `${(timeLeft / 20) * 100}%`,
                background: timeLeft <= 5 ? "#e74c3c" : statConfig[selectedStat].color,
              }}
            />
          </div>

          <div
            ref={arenaRef}
            className="flex-1 relative overflow-hidden select-none"
            style={{ background: "radial-gradient(circle at center, hsl(220 20% 9%) 0%, hsl(220 20% 6%) 100%)" }}
          >
            {dots.map((dot) => (
              <button
                key={dot.id}
                className="training-dot absolute focus:outline-none"
                style={{
                  left: dot.x,
                  top: dot.y,
                  width: dot.size,
                  height: dot.size,
                  background: `radial-gradient(circle at 35% 35%, ${dot.color}ff, ${dot.color}88)`,
                  boxShadow: `0 0 ${dot.size / 2}px ${dot.color}88, 0 0 ${dot.size}px ${dot.color}44`,
                }}
                onClick={() => handleDotClick(dot.id)}
              />
            ))}
            <p className="absolute bottom-4 left-0 right-0 text-center text-muted-foreground text-sm pointer-events-none">
              Click the dots!
            </p>
          </div>
        </div>
      )}

      {phase === "result" && selectedStat && (
        <div className="flex-1 flex flex-col items-center justify-center p-6 gap-5 max-w-md mx-auto w-full">
          <div className="text-center">
            <p className="text-muted-foreground uppercase tracking-widest text-sm mb-2">Training Complete</p>
            <p className="text-6xl font-black" style={{ color: statConfig[selectedStat].color }}>{score}</p>
            <p className="text-muted-foreground mt-1">{statConfig[selectedStat].label} points earned</p>
          </div>

          <div className="card-base w-full">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-muted-foreground">Before</span>
              <span className="font-bold">{slot.baseStats[selectedStat] + slot.trainedStats[selectedStat]}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-accent font-semibold">After</span>
              <span className="font-black text-accent">{slot.baseStats[selectedStat] + slot.trainedStats[selectedStat] + score}</span>
            </div>
          </div>

          <div className="w-full space-y-3">
            <button onClick={handleApplyGains} className="w-full btn-primary py-3 font-black text-base">
              Apply Gains
            </button>
            <button onClick={() => { setPhase("select"); setSelectedStat(null); }} className="w-full btn-secondary py-2.5">
              Train Again
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
