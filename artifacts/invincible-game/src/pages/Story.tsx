import { useState } from "react";
import { STORY_CHAPTERS } from "@/lib/gameData";
import { addXp, saveSlot } from "@/lib/storage";
import type { SaveSlot } from "@/types/game";
import { PlayerAvatar } from "@/components/EnemySprite";

interface StoryProps {
  slot: SaveSlot;
  onSlotUpdate: (slot: SaveSlot) => void;
  onExit: () => void;
}

export function Story({ slot, onSlotUpdate, onExit }: StoryProps) {
  const [activeChapter, setActiveChapter] = useState<string | null>(null);
  const [lineIndex, setLineIndex] = useState(0);
  const [completed, setCompleted] = useState<string[]>([]);

  const chapter = STORY_CHAPTERS.find((c) => c.id === activeChapter);

  const handleComplete = () => {
    if (!chapter) return;
    let updated = { ...slot };
    if (chapter.reward?.xp) updated = addXp(updated, chapter.reward.xp);
    if (chapter.reward?.gold) updated = { ...updated, gold: updated.gold + chapter.reward.gold };
    if (chapter.reward?.sp) updated = { ...updated, sp: updated.sp + chapter.reward.sp };
    saveSlot(updated);
    onSlotUpdate(updated);
    setCompleted((prev) => [...prev, chapter.id]);
    setActiveChapter(null);
    setLineIndex(0);
  };

  if (activeChapter && chapter) {
    const line = chapter.lines[lineIndex];
    const isLast = lineIndex >= chapter.lines.length - 1;

    return (
      <div className="min-h-screen flex flex-col bg-background">
        <div
          className="flex-1 flex flex-col"
          style={{
            background: "linear-gradient(180deg, hsl(220 20% 5%) 0%, hsl(220 25% 8%) 100%)",
          }}
        >
          <div className="flex-1 flex items-center justify-center p-6">
            <div className="max-w-md w-full space-y-8">
              <div className="text-center">
                <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">{chapter.title}</p>
              </div>

              <div className="flex items-end gap-4 justify-center">
                {line.speaker === "NOLAN" ? (
                  <div className="flex items-end gap-3">
                    <div style={{ filter: "drop-shadow(0 0 12px #c0392b88)" }}>
                      <PlayerAvatar size={80} race="Viltrumite" />
                    </div>
                    <div className="card-base flex-1 relative" style={{ borderColor: "#c0392b44" }}>
                      <div className="absolute left-0 top-1/2 -translate-x-2 -translate-y-1/2 w-3 h-3 bg-card border-l border-b border-border rotate-45" />
                      <p className="text-xs text-primary font-black uppercase tracking-wide mb-1">NOLAN</p>
                      <p className="text-foreground text-base leading-relaxed">"{line.text}"</p>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-end gap-3 flex-row-reverse">
                    <div style={{ filter: `drop-shadow(0 0 12px ${slot.race === "Viltrumite" ? "#c0392b" : "#2980b9"}88)` }}>
                      <PlayerAvatar size={80} race={slot.race ?? undefined} />
                    </div>
                    <div className="card-base flex-1 relative" style={{ borderColor: "#2980b944" }}>
                      <div className="absolute right-0 top-1/2 translate-x-2 -translate-y-1/2 w-3 h-3 bg-card border-r border-t border-border rotate-45" />
                      <p className="text-xs text-chart-3 font-black uppercase tracking-wide mb-1">{slot.name}</p>
                      <p className="text-foreground text-base leading-relaxed">"{line.text}"</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex justify-between items-center">
                <p className="text-xs text-muted-foreground">{lineIndex + 1} / {chapter.lines.length}</p>
                {!isLast ? (
                  <button onClick={() => setLineIndex((i) => i + 1)} className="btn-primary px-6">
                    Continue →
                  </button>
                ) : (
                  <button
                    onClick={handleComplete}
                    className="btn-accent px-6 font-black"
                  >
                    Finish Chapter ✦
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-card border-b border-border px-4 py-2 flex items-center justify-between">
        <button onClick={onExit} className="text-sm text-muted-foreground hover:text-foreground">← Hub</button>
        <p className="font-bold">Story Mode</p>
        <div />
      </header>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 max-w-lg mx-auto w-full">
        <div className="card-base">
          <p className="text-sm text-muted-foreground">
            Story unfolds as you grow stronger. Complete chapters to earn XP, gold, and skill points.
          </p>
        </div>

        {STORY_CHAPTERS.map((ch) => {
          const locked = slot.level < ch.levelReq;
          const done = completed.includes(ch.id);
          return (
            <div
              key={ch.id}
              className={`card-base ${locked ? "opacity-50" : ""}`}
              style={{ borderColor: done ? "#f39c12aa" : undefined }}
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-black text-foreground">{ch.title}</h3>
                {done && <span className="badge-legendary">Completed</span>}
                {locked && <span className="text-xs text-muted-foreground">Lv.{ch.levelReq} required</span>}
              </div>
              <p className="text-xs text-muted-foreground mb-3">
                {ch.lines.length} dialogue lines · {Object.entries(ch.reward ?? {}).map(([k, v]) => `+${v} ${k}`).join(", ")}
              </p>
              {!locked && (
                <button
                  onClick={() => { setActiveChapter(ch.id); setLineIndex(0); }}
                  className={done ? "btn-secondary w-full" : "btn-primary w-full"}
                >
                  {done ? "Replay" : "Begin Chapter"}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
