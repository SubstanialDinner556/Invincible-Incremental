import { useState } from "react";
import { SKILLS } from "@/lib/gameData";
import { saveSlot } from "@/lib/storage";
import type { SaveSlot, SkillId } from "@/types/game";

interface SkillTreeProps {
  slot: SaveSlot;
  onSlotUpdate: (slot: SaveSlot) => void;
  onExit: () => void;
}

export function SkillTree({ slot, onSlotUpdate, onExit }: SkillTreeProps) {
  const [confirmSkill, setConfirmSkill] = useState<string | null>(null);

  const handleUnlock = (skillId: string) => {
    const skill = SKILLS.find((s) => s.id === skillId);
    if (!skill || slot.sp < skill.spCost) return;
    const updated = {
      ...slot,
      sp: slot.sp - skill.spCost,
      unlockedSkills: [...slot.unlockedSkills, skillId as SkillId],
    };
    saveSlot(updated);
    onSlotUpdate(updated);
    setConfirmSkill(null);
  };

  const unlockableSkills = SKILLS.filter((s) => s.unlockable);

  const canUnlock = (skillId: string) => {
    const skill = SKILLS.find((s) => s.id === skillId);
    if (!skill) return false;
    if (slot.unlockedSkills.includes(skillId as SkillId)) return false;
    if (slot.sp < skill.spCost) return false;
    if (slot.level < skill.levelReq) return false;
    if (!slot.raceUnlocked && skillId !== "chop") return false;
    return true;
  };

  const raceUnlockCost = 1;
  const canUnlockRaceTree = !slot.raceUnlocked && slot.sp >= raceUnlockCost && slot.level >= 2;

  const handleUnlockRaceTree = () => {
    const updated = { ...slot, sp: slot.sp - raceUnlockCost, raceUnlocked: true };
    saveSlot(updated);
    onSlotUpdate(updated);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-card border-b border-border px-4 py-2 flex items-center justify-between">
        <button onClick={onExit} className="text-sm text-muted-foreground hover:text-foreground">← Hub</button>
        <p className="font-bold">Skill Tree</p>
        <div className="flex items-center gap-1 text-sm">
          <span className="text-accent font-black">{slot.sp}</span>
          <span className="text-muted-foreground">SP</span>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 max-w-lg mx-auto w-full">
        <div className="card-base">
          <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">How It Works</p>
          <p className="text-sm text-foreground">Earn SP by leveling up (2 SP per level). Unlock your race tree first (1 SP, Lv.2) to access powerful race-specific moves.</p>
        </div>

        <div className="card-base">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="font-bold text-foreground">Basic Skills</h3>
              <p className="text-xs text-muted-foreground">Available to all fighters</p>
            </div>
          </div>

          <SkillRow
            skill={SKILLS.find((s) => s.id === "basic_strike")!}
            unlocked={true}
            canUnlock={false}
            locked={false}
          />

          <div className="border-t border-border mt-3 pt-3">
            <SkillRow
              skill={SKILLS.find((s) => s.id === "chop")!}
              unlocked={slot.unlockedSkills.includes("chop")}
              canUnlock={slot.sp >= 5 && slot.level >= 3 && !slot.unlockedSkills.includes("chop")}
              locked={slot.level < 3}
              onUnlock={() => setConfirmSkill("chop")}
            />
          </div>
        </div>

        <div className="card-base">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="font-bold text-foreground">Race Tree</h3>
              <p className="text-xs text-muted-foreground">Requires race tree unlock (Lv.2, 1 SP)</p>
            </div>
            {!slot.raceUnlocked && (
              <button
                onClick={handleUnlockRaceTree}
                disabled={!canUnlockRaceTree}
                className="text-xs btn-accent px-3 py-1.5 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Unlock (1 SP)
              </button>
            )}
            {slot.raceUnlocked && (
              <span className="text-xs text-accent font-semibold">✓ Unlocked</span>
            )}
          </div>

          {!slot.raceUnlocked && (
            <div className="py-4 text-center text-muted-foreground text-sm">
              <p>Race tree locked.</p>
              {slot.level < 2 && <p className="text-xs mt-1">Reach Level 2 to unlock.</p>}
              {slot.level >= 2 && slot.sp < 1 && <p className="text-xs mt-1">Need 1 SP.</p>}
            </div>
          )}

          {slot.raceUnlocked && (
            <div className="space-y-2">
              {unlockableSkills.filter((s) => s.id !== "chop").map((skill) => (
                <SkillRow
                  key={skill.id}
                  skill={skill}
                  unlocked={slot.unlockedSkills.includes(skill.id as SkillId)}
                  canUnlock={canUnlock(skill.id)}
                  locked={slot.level < skill.levelReq}
                  onUnlock={() => setConfirmSkill(skill.id)}
                />
              ))}
            </div>
          )}
        </div>

        <div className="card-base">
          <h3 className="font-bold text-foreground mb-3">Unlocked Skills</h3>
          {slot.unlockedSkills.length === 0 && (
            <p className="text-muted-foreground text-sm">None yet.</p>
          )}
          <div className="space-y-2">
            {slot.unlockedSkills.map((id) => {
              const skill = SKILLS.find((s) => s.id === id);
              if (!skill) return null;
              return (
                <div key={id} className="flex items-center gap-3 py-2 border-b border-border last:border-0">
                  <div className="w-2 h-2 rounded-full bg-accent flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-sm text-foreground">{skill.name}</p>
                    <p className="text-xs text-muted-foreground">{skill.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {confirmSkill && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
          <div className="card-base max-w-sm w-full mx-4 fade-in">
            {(() => {
              const skill = SKILLS.find((s) => s.id === confirmSkill);
              if (!skill) return null;
              return (
                <>
                  <h3 className="font-black text-lg text-foreground mb-2">Unlock {skill.name}?</h3>
                  <p className="text-sm text-muted-foreground mb-1">{skill.description}</p>
                  <p className="text-sm mb-5">
                    <span className="text-muted-foreground">Cost: </span>
                    <span className="text-accent font-bold">{skill.spCost} SP</span>
                    <span className="text-muted-foreground"> — You have </span>
                    <span className="font-bold text-foreground">{slot.sp} SP</span>
                  </p>
                  <div className="flex gap-3">
                    <button onClick={() => setConfirmSkill(null)} className="flex-1 btn-secondary">Cancel</button>
                    <button onClick={() => handleUnlock(confirmSkill)} className="flex-1 btn-accent">Unlock</button>
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      )}
    </div>
  );
}

function SkillRow({
  skill,
  unlocked,
  canUnlock,
  locked,
  onUnlock,
}: {
  skill: typeof SKILLS[0];
  unlocked: boolean;
  canUnlock: boolean;
  locked: boolean;
  onUnlock?: () => void;
}) {
  return (
    <div className={`flex items-center gap-3 p-3 rounded-lg border transition-all ${
      unlocked ? "border-accent/40 bg-accent/5" :
      locked ? "border-border/30 opacity-50" :
      "border-border hover:border-border/80"
    }`}>
      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-black ${
        unlocked ? "bg-accent text-accent-foreground" : locked ? "bg-muted text-muted-foreground" : "bg-muted text-muted-foreground"
      }`}>
        {unlocked ? "✓" : locked ? "🔒" : "?"}
      </div>
      <div className="flex-1 min-w-0">
        <p className={`font-bold text-sm ${unlocked ? "text-accent" : "text-foreground"}`}>{skill.name}</p>
        <p className="text-xs text-muted-foreground truncate">{skill.description}</p>
        <div className="flex gap-3 mt-0.5 text-xs text-muted-foreground flex-wrap">
          <span>Lv.{skill.levelReq}</span>
          {skill.spCost > 0 && <span>{skill.spCost} SP</span>}
          <span>×{skill.damage.toFixed(1)} dmg</span>
          {(skill as any).cooldown > 0 && (
            <span className="text-orange-400 font-semibold">{(skill as any).cooldown}T CD</span>
          )}
        </div>
      </div>
      {!unlocked && !locked && onUnlock && (
        <button
          onClick={onUnlock}
          disabled={!canUnlock}
          className="text-xs btn-accent px-3 py-1.5 flex-shrink-0 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Unlock
        </button>
      )}
    </div>
  );
}
