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
  rollLootDrops,
} from "@/lib/battleEngine";
import { SKILLS, LOOT_ITEMS } from "@/lib/gameData";
import { addXp, saveSlot } from "@/lib/storage";
import { playSkillSfx, playChopFinisherSfx, playCritSfx, playPlayerHurtSfx, playThraggTauntSfx } from "@/lib/sfx";
import { EnemySprite, PlayerAvatar, ChopOverlay, ChestPunchOverlay, BloodyFistOverlay } from "@/components/EnemySprite";
import { StatBar } from "@/components/StatBar";
import type { SaveSlot, Enemy, BattleLogEntry, SkillId } from "@/types/game";

type Phase = "intro" | "player_turn" | "enemy_turn" | "finisher" | "victory" | "defeat";

interface BattleProps {
  slot: SaveSlot;
  onSlotUpdate: (slot: SaveSlot) => void;
  onExit: () => void;
}

export function Battle({ slot, onSlotUpdate, onExit }: BattleProps) {
  const [enemy, setEnemy] = useState<Enemy>(() => spawnEnemy(slot.level, slot.currentPlanet));
  const [lootDrops, setLootDrops] = useState<string[]>([]);
  const [playerHp, setPlayerHp] = useState(() => getPlayerHp(slot));
  const [maxPlayerHp] = useState(() => getPlayerHp(slot));
  const [phase, setPhase] = useState<Phase>("intro");
  const [log, setLog] = useState<BattleLogEntry[]>([]);
  const [shake, setShake] = useState(false);
  const [playerShake, setPlayerShake] = useState(false);
  const [showChop, setShowChop] = useState(false);
  const [wasChopped, setWasChopped] = useState(false);
  const [showPlayerChop, setShowPlayerChop] = useState(false);
  const [finisherUsed, setFinisherUsed] = useState(false);
  const [chopRollMade, setChopRollMade] = useState(false);
  const [chopAvailable, setChopAvailable] = useState(false);
  const [dmgFloat, setDmgFloat] = useState<{ val: number; x: number; y: number; color: string; crit: boolean } | null>(null);
  const [playerDmgFloat, setPlayerDmgFloat] = useState<{ val: number; crit: boolean } | null>(null);
  const [skillCooldowns, setSkillCooldowns] = useState<Record<string, number>>({});
  const [strBoostTurns, setStrBoostTurns] = useState(0);
  const [critFlash, setCritFlash] = useState(false);
  const [thraggTaunted, setThraggTaunted] = useState(false);
  const [thraggBulge, setThraggBulge] = useState(false);
  const [playerBattered, setPlayerBattered] = useState(false);
  const [chestPunchVictim, setChestPunchVictim] = useState<"enemy" | "player" | null>(null);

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

  const showDmgFloat = (val: number, color: string, crit = false) => {
    setDmgFloat({ val, x: 30 + Math.random() * 40, y: 20 + Math.random() * 20, color, crit });
    setTimeout(() => setDmgFloat(null), 1100);
  };

  const showPlayerDmgFloat = (val: number, crit = false) => {
    setPlayerDmgFloat({ val, crit });
    setTimeout(() => setPlayerDmgFloat(null), 1100);
  };

  const handleSkill = useCallback((skillId: SkillId) => {
    if (phase !== "player_turn") return;
    const skillData = SKILLS.find((s) => s.id === skillId);
    if (!skillData) return;
    if (skillCooldowns[skillId] > 0) return;

    // Decrement all cooldowns by 1 (a turn has passed)
    const newCooldowns = Object.fromEntries(
      Object.entries(skillCooldowns).map(([k, v]) => [k, Math.max(0, v - 1)])
    );
    // Set this skill's cooldown
    if (skillData.cooldown) newCooldowns[skillId] = skillData.cooldown;
    setSkillCooldowns(newCooldowns);

    // Apply str boost if active
    const boostedSlot = strBoostTurns > 0
      ? { ...slot, trainedStats: { ...slot.trainedStats, strength: Math.floor(slot.trainedStats.strength * 1.75) } }
      : slot;
    // Decrement strBoostTurns
    if (strBoostTurns > 0) setStrBoostTurns((t) => t - 1);

    // Handle indomitable_will: set str boost
    if (skillData.effect === "str_boost") {
      setStrBoostTurns(2);
      addLog({ actor: "player", text: `${slot.name} channels Indomitable Will! STR boosted for 2 turns.`, type: "effect" });
    }

    const { damage, crit } = calcPlayerDamage(boostedSlot, skillData, enemy, playerHp / maxPlayerHp);
    const newEnemyHp = Math.max(0, enemy.hp - damage);
    let newEnemy = { ...enemy, hp: newEnemyHp };

    if (skillData.effect === "weaken") {
      newEnemy.weakened = Math.min(newEnemy.weakened + 3, newEnemy.atk - 1);
      addLog({ actor: "player", text: `${slot.name} uses Chop! ${enemy.name}'s attack drops by 3.`, type: "effect" });
    } else if (skillData.effect !== "str_boost") {
      addLog({ actor: "player", text: `${slot.name} hits ${skillData.name} for ${damage}${crit ? " ★CRIT!" : ""}`, type: crit ? "finisher" : "attack" });
    }

    triggerShake();
    if (crit) {
      playCritSfx();
      setCritFlash(true);
      setTimeout(() => setCritFlash(false), 350);
    } else {
      playSkillSfx(skillId);
    }
    showDmgFloat(damage, crit ? "#f1c40f" : "#f39c12", crit);
    setEnemy(newEnemy);

    const chopBlocked = ["Skrawler", "Critter", "Rognarr"].includes(enemy.type);
    if (newEnemyHp <= 0) {
      setPhase("finisher");
      setChestPunchVictim("enemy");
      addLog({ actor: "player", text: `${slot.name} punches through ${enemy.name}'s chest!`, type: "finisher" });
      setTimeout(() => {
        setChestPunchVictim(null);
        handleVictory(newEnemy);
      }, 1500);
    } else {
      if (!chopRollMade && !chopBlocked && newEnemyHp <= Math.floor(newEnemy.maxHp * 0.20)) {
        setChopRollMade(true);
        if (Math.random() < 0.12) {
          setChopAvailable(true);
          addLog({ actor: "player", text: `${enemy.name} is staggered — CHOP opening!`, type: "info" });
        }
      }
      setPhase("enemy_turn");
      setTimeout(() => doEnemyTurn(newEnemy, playerHp), 800);
    }
  }, [phase, enemy, slot, playerHp, finisherUsed, chopRollMade, skillCooldowns, strBoostTurns]);

  const handleFinisher = useCallback(() => {
    if (phase !== "player_turn" || !chopAvailable) return;
    setPhase("finisher");
    setFinisherUsed(true);
    playChopFinisherSfx();
    setShowChop(true);
    setWasChopped(true);
    setTimeout(() => {
      setShowChop(false);
      triggerShake();
      const finalDmg = enemy.hp;
      setEnemy({ ...enemy, hp: 0 });
      addLog({ actor: "player", text: `CHOP! ${slot.name} delivers the finishing blow!`, type: "finisher" });
      showDmgFloat(finalDmg, "#e74c3c");
      setTimeout(() => handleVictory({ ...enemy, hp: 0 }), 500);
    }, 2000);
  }, [phase, enemy, slot, chopAvailable]);

  const CHOP_KILLERS = ["Battle-Hardened Viltrumite", "Nolan's Elite"];

  const doEnemyTurn = (currentEnemy: Enemy, currentPlayerHp: number) => {
    const { damage: dmg, crit: enemyCrit } = calcEnemyDamage(currentEnemy, slot);
    const newHp = Math.max(0, currentPlayerHp - dmg);
    addLog({ actor: "enemy", text: `${currentEnemy.name} strikes for ${dmg}${enemyCrit ? " ★CRIT!" : ""}`, type: enemyCrit ? "finisher" : "attack" });
    triggerPlayerShake();
    playPlayerHurtSfx();
    showPlayerDmgFloat(dmg, enemyCrit);
    setPlayerHp(newHp);
    if (!thraggTaunted && currentEnemy.type === "Thragg" && newHp > 0 && newHp <= maxPlayerHp * 0.5 && currentPlayerHp > maxPlayerHp * 0.5) {
      setThraggTaunted(true);
      setPlayerBattered(true);
      playThraggTauntSfx();
      addLog({ actor: "enemy", text: `Thragg: "YOU'RE FUCKING HOPELESS!"`, type: "finisher" });
      setThraggBulge(true);
      setTimeout(() => setThraggBulge(false), 600);
      setTimeout(() => setPhase("player_turn"), 1200);
      return;
    }
    if (newHp <= 0) {
      const defeatedSlot: SaveSlot = { ...slot, winStreak: 0 };
      saveSlot(defeatedSlot);
      onSlotUpdate(defeatedSlot);
      if (CHOP_KILLERS.includes(currentEnemy.type)) {
        setShowPlayerChop(true);
        addLog({ actor: "enemy", text: `${currentEnemy.name} delivers the final CHOP!`, type: "finisher" });
        setTimeout(() => { setShowPlayerChop(false); setPhase("defeat"); }, 2000);
      } else {
        setChestPunchVictim("player");
        addLog({ actor: "enemy", text: `${currentEnemy.name} punches through ${slot.name}'s chest!`, type: "finisher" });
        setTimeout(() => { setChestPunchVictim(null); setPhase("defeat"); }, 1500);
      }
    } else {
      setPhase("player_turn");
    }
  };

  const handleVictory = (deadEnemy: Enemy) => {
    const newStreak = (slot.winStreak ?? 0) + 1;
    const streakBonus = Math.min(newStreak, 10) * 0.05;
    const baseXp = getEnemyXpReward(deadEnemy.id, slot.level);
    const xp = Math.floor(baseXp * (1 + streakBonus));
    const gold = getEnemyGoldReward(deadEnemy.id, slot.level);
    const drops = rollLootDrops(deadEnemy.id, slot);
    let updated = addXp(slot, xp);
    updated = {
      ...updated,
      gold: updated.gold + gold,
      kills: updated.kills + 1,
      winStreak: newStreak,
      inventory: [...(updated.inventory ?? []), ...drops],
    };
    saveSlot(updated);
    onSlotUpdate(updated);
    setLootDrops(drops);
    const streakText = newStreak > 1 ? ` 🔥×${newStreak}` : "";
    addLog({ actor: "player", text: `Victory!${streakText} +${xp} XP, +${gold}g`, type: "info" });
    if (drops.length > 0) {
      const itemNames = drops.map((id) => LOOT_ITEMS.find((i) => i.id === id)?.name ?? id).join(", ");
      addLog({ actor: "player", text: `Loot dropped: ${itemNames}!`, type: "info" });
    }
    setPhase("victory");
  };

  const handleFight = () => {
    const newEnemy = spawnEnemy(slot.level, slot.currentPlanet);
    setEnemy(newEnemy);
    setPlayerHp(maxPlayerHp);
    setLog([]);
    setFinisherUsed(false);
    setChopRollMade(false);
    setChopAvailable(false);
    setShowChop(false);
    setWasChopped(false);
    setThraggTaunted(false);
    setThraggBulge(false);
    setPlayerBattered(false);
    setChestPunchVictim(null);
    setPhase("intro");
    addLog({ actor: "player", text: `A wild ${newEnemy.name} appears!`, type: "info" });
    setTimeout(() => setPhase("player_turn"), 400);
  };

  const availableSkills = getAvailableSkills(slot);
  const canFinish = chopAvailable && !finisherUsed && phase === "player_turn" && enemy.hp > 0 && !["Skrawler", "Critter", "Rognarr"].includes(enemy.type);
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
          <div className={`flex flex-col items-center gap-2 relative ${playerShake ? "battle-shake" : ""}`}>
            {playerDmgFloat && (
              <div className="damage-float" style={{ left: "30%", top: "10%", color: playerDmgFloat.crit ? "#e74c3c" : "#e74c3c", fontSize: playerDmgFloat.crit ? 22 : 16, fontWeight: 900 }}>
                -{playerDmgFloat.val}{playerDmgFloat.crit ? " CRIT!" : ""}
              </div>
            )}
            <div style={{ position: "relative", filter: `drop-shadow(0 0 10px ${race === "Viltrumite" ? "#c0392b" : race === "Thraxan" ? "#8e44ad" : "#2980b9"}88)` }}>
              <PlayerAvatar size={100} race={race ?? undefined}
                hairStyle={slot.appearance?.hairStyle}
                hairSides={slot.appearance?.hairSides}
                hairColor={slot.appearance?.hairColor}
                eyeColor={slot.appearance?.eyeColor}
                bodyType={slot.appearance?.bodyType}
                skinColor={slot.appearance?.skinColor}
                damaged={playerHp < maxPlayerHp * 0.5}
                chopped={showPlayerChop}
                equippedItems={slot.equippedItems}
              />
              {playerBattered && (
                <svg width={100} height={100} viewBox="0 0 32 32" style={{ position: "absolute", top: 0, left: 0, imageRendering: "pixelated", pointerEvents: "none" }}>
                  <rect x="8" y="9" width="3" height="5" fill="#8b0000" opacity="0.55" />
                  <rect x="20" y="7" width="2" height="4" fill="#c0392b" opacity="0.6" />
                  <rect x="11" y="17" width="4" height="2" fill="#8b0000" opacity="0.45" />
                  <rect x="18" y="20" width="3" height="3" fill="#c0392b" opacity="0.4" />
                  <rect x="13" y="5" width="6" height="1" fill="#8b0000" opacity="0.5" />
                  <rect x="9" y="13" width="2" height="2" fill="#555" opacity="0.5" />
                  <rect x="21" y="15" width="2" height="2" fill="#555" opacity="0.4" />
                  <rect x="15" y="9" width="1" height="3" fill="#c0392b" opacity="0.5" />
                </svg>
              )}
              {showPlayerChop && (
                <ChopOverlay
                  skinColor={slot.appearance?.skinColor ?? "#e8d5b7"}
                  hairColor={slot.appearance?.hairColor ?? "#1a1a2e"}
                  flipped
                />
              )}
              {chestPunchVictim === "player" && <ChestPunchOverlay />}
              {chestPunchVictim === "enemy" && <BloodyFistOverlay size={100} />}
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
                style={{ left: `${dmgFloat.x}%`, top: `${dmgFloat.y}%`, color: dmgFloat.color, fontSize: dmgFloat.crit ? 22 : 16, fontWeight: 900 }}
              >
                -{dmgFloat.val}{dmgFloat.crit ? " CRIT!" : ""}
              </div>
            )}
            <div style={{ position: "relative", transition: "transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)", transform: thraggBulge ? "scale(1.35)" : "scale(1)" }}>
              {critFlash && (
                <div style={{ position: "absolute", inset: -8, borderRadius: 8, backgroundColor: "#fff", opacity: 0.7, zIndex: 20, pointerEvents: "none", animation: "critFlashAnim 350ms ease-out forwards" }} />
              )}
              <EnemySprite type={enemy.type} size={100} shake={shake} dead={enemy.hp <= 0}
                damaged={enemy.hp > 0 && enemy.hp < enemy.maxHp * 0.5}
                chopped={showChop || wasChopped}
                skinTone={enemy.skinTone} hairTone={enemy.hairTone} />
              {showChop && (
                <ChopOverlay
                  skinColor={enemy.skinTone ?? "#e8d5b7"}
                  hairColor={enemy.hairTone ?? "#1a1a2e"}
                  enemyType={enemy.type}
                />
              )}
              {chestPunchVictim === "enemy" && <ChestPunchOverlay />}
              {chestPunchVictim === "player" && <BloodyFistOverlay size={100} flipped />}
            </div>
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

        {/* ── Action buttons — above the log ── */}
        <div className="border-t border-border px-4 py-3 space-y-2 bg-card">
          {phase === "player_turn" && (
            <>
              {strBoostTurns > 0 && (
                <div className="text-center text-xs font-bold text-yellow-400 bg-yellow-400/10 border border-yellow-400/30 rounded px-2 py-1">
                  ⚡ Indomitable Will active — STR +75% ({strBoostTurns} turn{strBoostTurns !== 1 ? "s" : ""} left)
                </div>
              )}
              {canFinish && (
                <button onClick={handleFinisher}
                  className="w-full py-3 rounded-lg font-black text-base tracking-wide border-2 transition-all"
                  style={{ background: "linear-gradient(135deg, #c0392b, #e74c3c)", borderColor: "#922b21", color: "#fff", boxShadow: "0 0 20px rgba(231,76,60,0.5)" }}>
                  ✦ CHOP FINISHER ✦
                </button>
              )}
              <div className="grid grid-cols-2 gap-2">
                {availableSkills.map((skill) => {
                  const cd = skillCooldowns[skill.id] ?? 0;
                  const onCd = cd > 0;
                  return (
                    <button key={skill.id} onClick={() => handleSkill(skill.id as SkillId)}
                      disabled={onCd}
                      className={`py-2 text-sm font-semibold text-left px-3 flex flex-col rounded-lg border transition-all ${onCd ? "opacity-50 cursor-not-allowed border-border bg-muted/20" : "btn-secondary"}`}>
                      <span className="font-bold text-foreground text-xs">{skill.name}</span>
                      {onCd
                        ? <span className="text-[10px] text-orange-400 font-bold">Cooldown: {cd} turn{cd !== 1 ? "s" : ""}</span>
                        : <span className="text-[10px] text-muted-foreground">{skill.description.slice(0, 32)}</span>
                      }
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {phase === "enemy_turn" && (
            <div className="text-center py-2">
              <div className="inline-flex items-center gap-2 text-muted-foreground">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                <span className="text-sm">{enemy.name} is acting...</span>
              </div>
            </div>
          )}

          {phase === "victory" && (
            <div className="space-y-2">
              <p className="text-center text-lg font-black text-accent">Victory!</p>
              {lootDrops.length > 0 && (
                <div className="bg-yellow-500/10 border border-yellow-400/40 rounded-lg px-3 py-2">
                  <p className="text-xs font-bold text-yellow-300 text-center mb-1">Item Dropped!</p>
                  {lootDrops.map((id) => {
                    const item = LOOT_ITEMS.find((i) => i.id === id);
                    if (!item) return null;
                    return (
                      <div key={id} className="text-center">
                        <p className="text-sm font-black text-yellow-200">{item.name}</p>
                        <p className="text-xs text-muted-foreground">{item.description}</p>
                      </div>
                    );
                  })}
                </div>
              )}
              <div className="grid grid-cols-2 gap-2">
                <button onClick={handleFight} className="btn-primary py-2.5 font-black text-sm">Fight Again</button>
                <button onClick={onExit} className="btn-secondary py-2.5 text-sm">Return</button>
              </div>
            </div>
          )}

          {phase === "defeat" && (
            <div className="space-y-2 text-center">
              <p className="text-lg font-black text-destructive">Defeated</p>
              <p className="text-xs text-muted-foreground">Train harder and come back.</p>
              <button onClick={onExit} className="w-full btn-secondary py-2.5 text-sm">Return to Hub</button>
            </div>
          )}

          {phase === "intro" && (
            <div className="text-center py-2 text-muted-foreground text-sm">Preparing for battle...</div>
          )}
        </div>

        {/* ── Battle log — scrollable below ── */}
        <div className="flex-1 overflow-y-auto px-4 py-2">
          <div className="space-y-1">
            {log.map((entry, i) => (
              <p key={i}
                className={`text-xs leading-relaxed ${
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
      </div>
    </div>
  );
}
