import { useState, useEffect, useRef, useCallback } from "react";
import { saveSlot, addXp } from "@/lib/storage";
import { getAutoTrainCap } from "@/lib/battleEngine";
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
  defense:  ["#2980b9", "#1abc9c", "#16a085"],
  speed:    ["#f39c12", "#f1c40f", "#e67e22"],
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

  const canAutoTrain = slot.level >= 10;

  const spawnDot = useCallback(() => {
    if (!arenaRef.current || !selectedStat) return;
    const { width, height } = arenaRef.current.getBoundingClientRect();
    const margin = 36;
    // Bigger dots = easier clicking
    const size = 38 + Math.random() * 22;
    const colors = DOT_COLORS[selectedStat];
    const color = colors[Math.floor(Math.random() * colors.length)];
    const newDot: Dot = {
      id: dotIdRef.current++,
      x: margin + Math.random() * (width - margin * 2 - size),
      y: margin + Math.random() * (height - margin * 2 - size),
      size,
      color,
    };
    setDots((prev) => [...prev, newDot].slice(-12));
    // Dots live longer = easier
    setTimeout(() => {
      setDots((prev) => prev.filter((d) => d.id !== newDot.id));
    }, 1800 + Math.random() * 600);
  }, [selectedStat]);

  useEffect(() => {
    if (phase === "countdown") {
      if (countdown <= 0) { setPhase("active"); return; }
      const t = setTimeout(() => setCountdown((c) => c - 1), 1000);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [phase, countdown]);

  useEffect(() => {
    if (phase !== "active") return;
    // Spawn every 280ms (faster than before = more dots on screen)
    const spawnInterval = setInterval(spawnDot, 280);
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
    return () => { clearInterval(spawnInterval); clearInterval(timer); };
  }, [phase, spawnDot]);

  const handleDotClick = (id: number) => {
    if (phase !== "active") return;
    setDots((prev) => prev.filter((d) => d.id !== id));
    setScore((s) => s + 1);
  };

  const handleApplyGains = () => {
    if (!selectedStat) return;
    let updated: SaveSlot = {
      ...slot,
      trainedStats: {
        ...slot.trainedStats,
        [selectedStat]: slot.trainedStats[selectedStat] + score,
      },
    };
    // Award XP: 10 XP per stat point trained
    updated = addXp(updated, score * 10);
    saveSlot(updated);
    onSlotUpdate(updated);
    onExit();
  };

  const collectAutoPoints = (stat: StatKey) => {
    const pts = slot.autoTrainPending[stat];
    if (pts === 0) return;
    let updated: SaveSlot = {
      ...slot,
      trainedStats: { ...slot.trainedStats, [stat]: slot.trainedStats[stat] + pts },
      autoTrainPending: { ...slot.autoTrainPending, [stat]: 0 },
    };
    updated = addXp(updated, pts * 10);
    saveSlot(updated);
    onSlotUpdate(updated);
  };

  const toggleAutoTrain = () => {
    const updated: SaveSlot = { ...slot, autoTrain: !slot.autoTrain };
    saveSlot(updated);
    onSlotUpdate(updated);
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
    defense:  { label: "Defense",  emoji: "🛡",  desc: "Take less damage. Endure.", color: "#2980b9" },
    speed:    { label: "Speed",    emoji: "⚡",  desc: "Move faster. Act first.", color: "#f39c12" },
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-card border-b border-border px-4 py-2 flex items-center justify-between">
        <button onClick={onExit} className="text-sm text-muted-foreground hover:text-foreground">← Hub</button>
        <p className="font-bold">Training</p>
        <p className="text-xs text-muted-foreground">Lv.{slot.level}</p>
      </header>

      {phase === "select" && (
        <div className="flex-1 flex flex-col items-center p-4 gap-4 max-w-md mx-auto w-full">
          <div className="text-center pt-2">
            <h2 className="text-xl font-black text-foreground mb-1">Choose a Stat to Train</h2>
            <p className="text-muted-foreground text-xs">Each hit = 1 stat point + 10 XP</p>
          </div>

          <div className="w-full space-y-2">
            {(["strength", "defense", "speed"] as StatKey[]).map((stat) => {
              const c = statConfig[stat];
              const autoTrainCap = getAutoTrainCap(slot.level);
              const trained = slot.trainedStats[stat];
              const pending = slot.autoTrainPending[stat];
              const queueFull = canAutoTrain && pending >= autoTrainCap;
              return (
                <div key={stat} className="card-base" style={{ borderColor: c.color + "33" }}>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{c.emoji}</span>
                    <div className="flex-1">
                      <p className="font-bold text-foreground text-sm">{c.label}</p>
                      <p className="text-xs text-muted-foreground">{c.desc}</p>
                    </div>
                    <div className="text-right text-xs">
                      <p className="font-bold text-foreground text-base">{slot.baseStats[stat] + trained}</p>
                      <p className="text-muted-foreground">{trained} trained</p>
                      {canAutoTrain && pending > 0 && (
                        <p className={`font-bold text-[10px] ${queueFull ? "text-yellow-400" : "text-accent"}`}>
                          {pending}/{autoTrainCap} queued
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-2 mt-2">
                    <button onClick={() => startTraining(stat)}
                      className="flex-1 py-1.5 rounded text-xs font-bold transition-all"
                      style={{ background: c.color + "22", color: c.color, border: `1px solid ${c.color}44` }}>
                      Manual Train
                    </button>
                    {canAutoTrain && pending > 0 && (
                      <button onClick={() => collectAutoPoints(stat)}
                        className={`flex-1 py-1.5 rounded text-xs font-bold border transition-all ${queueFull ? "bg-yellow-400/20 text-yellow-300 border-yellow-400/40 animate-pulse" : "bg-accent/20 text-accent border-accent/40"}`}>
                        {queueFull ? "Queue Full! +" : "Collect +"}
                        {pending}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {canAutoTrain && (
            <div className="card-base w-full">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-sm text-foreground">Auto-Training</p>
                  <p className="text-xs text-muted-foreground">
                    +1/stat per 2s · queue holds up to {getAutoTrainCap(slot.level)} pts (Lv.{slot.level})
                  </p>
                </div>
                <button
                  onClick={toggleAutoTrain}
                  className={`px-3 py-1.5 rounded text-xs font-bold border transition-all ${slot.autoTrain
                    ? "bg-accent text-background border-accent"
                    : "border-border text-muted-foreground"}`}
                >
                  {slot.autoTrain ? "ON" : "OFF"}
                </button>
              </div>
            </div>
          )}

          {!canAutoTrain && (
            <p className="text-xs text-muted-foreground text-center">Auto-training unlocks at Level 10</p>
          )}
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

      {phase === "active" && selectedStat && (
        <div className="flex-1 flex flex-col">
          <div className="flex items-center justify-between px-4 py-2 bg-card border-b border-border">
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
            <div className="h-full transition-all duration-1000"
              style={{ width: `${(timeLeft / 20) * 100}%`, background: timeLeft <= 5 ? "#e74c3c" : statConfig[selectedStat].color }}/>
          </div>
          <div ref={arenaRef} className="flex-1 relative overflow-hidden select-none"
            style={{ background: "radial-gradient(circle at center, hsl(220 20% 9%) 0%, hsl(220 20% 6%) 100%)" }}>
            {dots.map((dot) => (
              <button key={dot.id} className="training-dot absolute focus:outline-none"
                style={{
                  left: dot.x, top: dot.y, width: dot.size, height: dot.size,
                  background: `radial-gradient(circle at 35% 35%, ${dot.color}ff, ${dot.color}88)`,
                  boxShadow: `0 0 ${dot.size / 2}px ${dot.color}88, 0 0 ${dot.size}px ${dot.color}44`,
                }}
                onClick={() => handleDotClick(dot.id)}/>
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
            <p className="text-muted-foreground mt-1">{statConfig[selectedStat].label} points + {score * 10} XP</p>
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
