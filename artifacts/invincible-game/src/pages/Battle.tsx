import { useState, useEffect, useCallback } from "react";
import {
  spawnEnemy,
  calcPlayerDamage,
  calcEnemyDamage,
  isFinishable,
  getEnemyXpReward,
  getEnemyGoldReward,
  getAvailableSkills,
  getPlayerHp,
  getEffectiveStats,
} from "@/lib/battleEngine";
import { SKILLS } from "@/lib/gameData";
import { addXp, saveSlot } from "@/lib/storage";
import { EnemySprite, PlayerAvatar } from "@/components/EnemySprite";
import { StatBar } from "@/components/StatBar";
import type { SaveSlot, Enemy, BattleLogEntry, SkillId } from "@/types/game";

type Phase = "intro" | "player_turn" | "enemy_turn" | "finisher" | "victory" | "defeat";

interface BattleProps {
  slot: SaveSlot;
  onSlotUpdate: (slot: SaveSlot) => void;
  onExit: () => void;
}

export function Battle({ slot, onSlotUpdate, onExit }: BattleProps) {
  const [enemy, setEnemy] = useState<Enemy>(() => spawnEnemy(slot.level));
  const [playerHp, setPlayerHp] = useState(() => getPlayerHp(slot));
  const [maxPlayerHp] = useState(() => getPlayerHp(slot));
  const [phase, setPhase] = useState<Phase>("intro");
  const [log, setLog] = useState<BattleLogEntry[]>([]);
  const [shake, setShake] = useState(false);
  const [playerShake, setPlayerShake] = useState(false);
  const [showChop, setShowChop] = useState(false);
  const [finisherUsed, setFinisherUsed] = useState(false);
  const [dmgFloat, setDmgFloat] = useState<{ val: number; x: number; y: number; color: string } | null>(null);

  const addLog = (entry: BattleLogEntry) => {
    setLog((prev) => [entry, ...prev].slice(0, 12));
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      addLog({ actor: "player", text: `A wild ${enemy.name} appears!`, type: "info" });
      setPhase("player_turn");
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  const triggerShake = () => {
    setShake(true);
    setTimeout(() => setShake(false), 400);
  };

  const triggerPlayerShake = () => {
    setPlayerShake(true);
    setTimeout(() => setPlayerShake(false), 400);
  };

  const showDmgFloat = (val: number, color: string) => {
    setDmgFloat({ val, x: 30 + Math.random() * 40, y: 20 + Math.random() * 20, color });
    setTimeout(() => setDmgFloat(null), 1000);
  };

  const handleSkill = useCallback((skillId: SkillId) => {
    if (phase !== "player_turn") return;
    const skillData = SKILLS.find((s) => s.id === skillId);
    if (!skillData) return;

    const damage = calcPlayerDamage(slot, skillData, enemy);
    const newEnemyHp = Math.max(0, enemy.hp - damage);
    let newEnemy = { ...enemy, hp: newEnemyHp };

    if (skillData.effect === "weaken") {
      newEnemy.weakened = Math.min(newEnemy.weakened + 3, newEnemy.atk - 1);
      addLog({ actor: "player", text: `${slot.name} uses Chop! ${enemy.name}'s attack drops by 3.`, type: "effect" });
    } else {
      addLog({ actor: "player", text: `${slot.name} hits with ${skillData.name} for ${damage} damage!`, type: "attack" });
    }

    triggerShake();
    showDmgFloat(damage, "#f39c12");
    setEnemy(newEnemy);

    if (newEnemyHp <= 0) {
      handleVictory(newEnemy);
    } else if (isFinishable(newEnemy) && !finisherUsed) {
      setPhase("player_turn");
      addLog({ actor: "player", text: `${enemy.name} is on its last legs — go for the CHOP!`, type: "info" });
    } else {
      setPhase("enemy_turn");
      setTimeout(() => doEnemyTurn(newEnemy, playerHp), 800);
    }
  }, [phase, enemy, slot, playerHp, finisherUsed]);

  const handleFinisher = useCallback(() => {
    if (phase !== "player_turn" || !isFinishable(enemy)) return;
    setFinisherUsed(true);
    setShowChop(true);
    setTimeout(() => {
      setShowChop(false);
      triggerShake();
      const finalDmg = enemy.hp;
      setEnemy({ ...enemy, hp: 0 });
      addLog({ actor: "player", text: `CHOP! ${slot.name} delivers the finishing blow!`, type: "finisher" });
      showDmgFloat(finalDmg, "#e74c3c");
      setTimeout(() => handleVictory({ ...enemy, hp: 0 }), 500);
    }, 600);
  }, [phase, enemy, slot]);

  const doEnemyTurn = (currentEnemy: Enemy, currentPlayerHp: number) => {
    const dmg = calcEnemyDamage(currentEnemy, slot);
    const newHp = Math.max(0, currentPlayerHp - dmg);
    addLog({ actor: "enemy", text: `${currentEnemy.name} strikes for ${dmg} damage!`, type: "attack" });
    triggerPlayerShake();
    setPlayerHp(newHp);
    if (newHp <= 0) {
      addLog({ actor: "enemy", text: `${slot.name} has fallen!`, type: "death" });
      setPhase("defeat");
    } else {
      setPhase("player_turn");
    }
  };

  const handleVictory = (deadEnemy: Enemy) => {
    const xp = getEnemyXpReward(deadEnemy.id, slot.level);
    const gold = getEnemyGoldReward(deadEnemy.id, slot.level);
    let updated = addXp(slot, xp);
    updated = { ...updated, gold: updated.gold + gold, kills: updated.kills + 1 };
    saveSlot(updated);
    onSlotUpdate(updated);
    addLog({ actor: "player", text: `Victory! +${xp} XP, +${gold}g`, type: "info" });
    setPhase("victory");
  };

  const handleFight = () => {
    const newEnemy = spawnEnemy(slot.level);
    setEnemy(newEnemy);
    setPlayerHp(maxPlayerHp);
    setLog([]);
    setFinisherUsed(false);
    setShowChop(false);
    setPhase("intro");
    addLog({ actor: "player", text: `A wild ${newEnemy.name} appears!`, type: "info" });
    setTimeout(() => setPhase("player_turn"), 400);
  };

  const availableSkills = getAvailableSkills(slot);
  const canFinish = isFinishable(enemy) && !finisherUsed && phase === "player_turn" && enemy.hp > 0;
  const stats = getEffectiveStats(slot);
  const race = slot.race;

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-card border-b border-border px-4 py-2 flex items-center justify-between">
        <button onClick={onExit} className="text-sm text-muted-foreground hover:text-foreground">← Retreat</button>
        <p className="font-bold text-sm">{slot.name} · Lv.{slot.level}</p>
        <p className="text-xs text-muted-foreground">Str:{stats.strength} Def:{stats.defense} Spd:{stats.speed}</p>
      </header>

      <div className="flex-1 overflow-hidden flex flex-col max-w-lg mx-auto w-full">
        <div className="relative flex items-end justify-between px-6 py-4 gap-4" style={{ minHeight: 180 }}>
          <div className={`flex flex-col items-center gap-2 ${playerShake ? "battle-shake" : ""}`}>
            <div style={{ filter: `drop-shadow(0 0 10px ${race === "Viltrumite" ? "#c0392b" : race === "Thraxan" ? "#8e44ad" : "#2980b9"}88)` }}>
              <PlayerAvatar size={100} race={race ?? undefined}
                hairStyle={slot.appearance?.hairStyle}
                hairColor={slot.appearance?.hairColor}
                bodyType={slot.appearance?.bodyType}
                skinColor={slot.appearance?.skinColor}
              />
            </div>
            <div className="w-28">
              <StatBar label={slot.name} current={playerHp} max={maxPlayerHp} color="hp" showNumbers={false} />
              <p className="text-center text-xs text-muted-foreground mt-0.5">{playerHp}/{maxPlayerHp}</p>
            </div>
          </div>

          <div className="text-muted-foreground text-xl font-black">VS</div>

          <div className={`flex flex-col items-center gap-2 relative ${shake ? "battle-shake" : ""}`}>
            {dmgFloat && (
              <div
                className="damage-float"
                style={{ left: `${dmgFloat.x}%`, top: `${dmgFloat.y}%`, color: dmgFloat.color }}
              >
                -{dmgFloat.val}
              </div>
            )}
            {showChop && (
              <div className="absolute inset-0 flex items-center justify-center z-10">
                <span className="chop-text">CHOP!</span>
              </div>
            )}
            <EnemySprite type={enemy.type} size={100} shake={shake} dead={enemy.hp <= 0} skinTone={enemy.skinTone} hairTone={enemy.hairTone} />
            <div className="w-28">
              <StatBar label={enemy.name} current={enemy.hp} max={enemy.maxHp} color="enemy" showNumbers={false} />
              <p className="text-center text-xs text-muted-foreground mt-0.5">{enemy.hp}/{enemy.maxHp}</p>
            </div>
          </div>
        </div>

        {enemy.weakened > 0 && (
          <div className="mx-4 bg-purple-900/30 border border-purple-500/40 rounded px-3 py-1.5 text-xs text-purple-300 text-center">
            {enemy.name} is weakened (ATK -{enemy.weakened})
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-4 py-2">
          <div className="space-y-1 mb-3">
            {log.map((entry, i) => (
              <p
                key={i}
                className={`text-sm leading-relaxed ${
                  entry.type === "finisher" ? "text-destructive font-bold" :
                  entry.type === "info" ? "text-accent font-semibold" :
                  entry.actor === "enemy" ? "text-red-400" :
                  "text-foreground"
                }`}
              >
                {entry.text}
              </p>
            ))}
          </div>
        </div>

        <div className="border-t border-border p-4 space-y-3 bg-card">
          {phase === "player_turn" && (
            <>
              {canFinish && (
                <button
                  onClick={handleFinisher}
                  className="w-full py-3 rounded-lg font-black text-base tracking-wide border-2 transition-all"
                  style={{
                    background: "linear-gradient(135deg, #c0392b, #e74c3c)",
                    borderColor: "#922b21",
                    color: "#fff",
                    boxShadow: "0 0 20px rgba(231,76,60,0.5)",
                  }}
                >
                  ✦ CHOP FINISHER ✦
                </button>
              )}
              <div className="grid grid-cols-2 gap-2">
                {availableSkills.map((skill) => (
                  <button
                    key={skill.id}
                    onClick={() => handleSkill(skill.id as SkillId)}
                    className="btn-secondary py-2.5 text-sm font-semibold text-left px-3 flex flex-col"
                  >
                    <span className="font-bold text-foreground">{skill.name}</span>
                    <span className="text-xs text-muted-foreground">{skill.description.slice(0, 35)}...</span>
                  </button>
                ))}
              </div>
            </>
          )}

          {phase === "enemy_turn" && (
            <div className="text-center py-4">
              <div className="inline-flex items-center gap-2 text-muted-foreground">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                <span>{enemy.name} is acting...</span>
              </div>
            </div>
          )}

          {phase === "victory" && (
            <div className="space-y-3">
              <div className="text-center">
                <p className="text-xl font-black text-accent">Victory!</p>
                <p className="text-sm text-muted-foreground">{enemy.name} defeated.</p>
                {slot.level > (slot.level - 1) && <p className="text-xs text-chart-3 mt-1">Level up possible!</p>}
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button onClick={handleFight} className="btn-primary py-3 font-black">Fight Again</button>
                <button onClick={onExit} className="btn-secondary py-3">Return</button>
              </div>
            </div>
          )}

          {phase === "defeat" && (
            <div className="space-y-3">
              <div className="text-center">
                <p className="text-xl font-black text-destructive">Defeated</p>
                <p className="text-sm text-muted-foreground">You weren't strong enough. Train harder.</p>
              </div>
              <button onClick={onExit} className="w-full btn-secondary py-3">Return to Hub</button>
            </div>
          )}

          {phase === "intro" && (
            <div className="text-center py-4 text-muted-foreground text-sm">Preparing for battle...</div>
          )}
        </div>
      </div>
    </div>
  );
}
