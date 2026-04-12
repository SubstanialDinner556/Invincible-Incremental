import { useState, useCallback, useEffect, useRef } from "react";
import { STORY_CHAPTERS, PATROL_MISSIONS } from "@/lib/gameData";
import { addXp, saveSlot } from "@/lib/storage";
import {
  calcPlayerDamage,
  calcEnemyDamage,
  isFinishable,
  getAvailableSkills,
  getPlayerHp,
  getEffectiveStats,
} from "@/lib/battleEngine";
import { SKILLS } from "@/lib/gameData";
import { playSkillSfx, playChopFinisherSfx, playConquestVoiceLine, playFatherDefianceSfx, playCritSfx, playPlayerHurtSfx } from "@/lib/sfx";
import { EnemySprite, PlayerAvatar, ChopOverlay } from "@/components/EnemySprite";
import { StatBar } from "@/components/StatBar";
import type { SaveSlot, Enemy, BattleLogEntry, SkillId, StoryBoss, WaveConfig, StoryAlly } from "@/types/game";

type StoryPhase =
  | "list"
  | "dialogue"
  | "preBattle"
  | "battle"
  | "victory"
  | "defeat";

interface StoryProps {
  slot: SaveSlot;
  onSlotUpdate: (slot: SaveSlot) => void;
  onExit: () => void;
}

const VILTRUMITE_NAMES = [
  "Thragg", "Kregg", "Thaedus", "Bron", "Vidor", "Andar",
  "Rekt", "Kreig", "Voss", "Katan", "Valen", "Droth",
];

function nameSimilarity(a: string, b: string): number {
  const na = a.toLowerCase();
  const nb = b.toLowerCase();
  const setA = new Set(na.split(""));
  const setB = new Set(nb.split(""));
  let shared = 0;
  setA.forEach((ch) => { if (setB.has(ch)) shared++; });
  const firstBonus = na[0] === nb[0] ? 3 : 0;
  const lengthPenalty = Math.abs(na.length - nb.length) * 0.5;
  return shared * 2 + firstBonus - lengthPenalty;
}

function pickFatherNameFor(playerName: string): string {
  const candidates = VILTRUMITE_NAMES.filter(
    (n) => n.toLowerCase() !== playerName.toLowerCase()
  );
  if (candidates.length === 0) return VILTRUMITE_NAMES[0];
  let best = candidates[0];
  let bestScore = nameSimilarity(playerName, best);
  for (let i = 1; i < candidates.length; i++) {
    const score = nameSimilarity(playerName, candidates[i]);
    if (score > bestScore) { best = candidates[i]; bestScore = score; }
  }
  return best;
}

function scaleWaveEnemy(wave: WaveConfig, slot: SaveSlot): Enemy {
  const scaledHp  = Math.floor(wave.hp  + slot.level * 12);
  const scaledAtk = Math.floor(wave.atk + slot.level * 1.5);
  return {
    id: wave.name.toLowerCase().replace(/\s/g, "_"),
    name: wave.name,
    type: "Nolan's Elite",
    spriteColor: "#c0392b",
    skinTone: wave.skinTone,
    hairTone: wave.hairTone,
    maxHp: scaledHp,
    hp: scaledHp,
    atk: scaledAtk,
    def: wave.def,
    weakened: 0,
  };
}

function scaleStoryBoss(boss: StoryBoss, slot: SaveSlot, displayName: string): Enemy {
  const scaledAtk = Math.floor(boss.atk + slot.level * 3);
  const scaledHp  = Math.floor(boss.hp  + slot.level * 40);
  return {
    id: boss.spriteType.toLowerCase(),
    name: displayName,
    type: boss.spriteType as Enemy["type"],
    spriteColor: "#c0392b",
    skinTone: boss.skinTone,
    hairTone: boss.hairTone,
    maxHp: scaledHp,
    hp:    scaledHp,
    atk:   scaledAtk,
    def:   boss.def,
    weakened: 0,
  };
}

function interpolateText(text: string, slot: SaveSlot): string {
  if (!text.includes("{HEIR_INSULT}")) return text;
  const insult =
    slot.race === "Half-Viltrumite"
      ? "Raising a half-blood as your heir — the Empire won't stand for it."
      : slot.race === "Viltrumite"
      ? "Wasting a pure Viltrumite on this backwater rock — you dishonor the Empire."
      : "Raising this weakling as your heir — you shame everything we stand for.";
  return text.replace("{HEIR_INSULT}", insult);
}

function getSpeakerColor(speaker: string, slotName: string): string {
  if (speaker === "NOLAN") return "#c0392b";
  if (speaker === "LUCAN") return "#d4a017";
  if (speaker === "CONQUEST") return "#8b0000";
  if (speaker === "ALLEN") return "#27ae60";
  if (speaker === "TJ") return "#74b9ff";
  if (speaker === "THRAGG") return "#7b0000";
  if (speaker === "KREGG") return "#6c3483";
  if (speaker === "DARKER") return "#2c2c2c";
  if (speaker === "YOU" || speaker === slotName) return "#5dade2";
  return "#ecf0f1";
}

function DialogueLine({
  speaker,
  text,
  slotName,
  slot,
  fatherName,
}: {
  speaker: string;
  text: string;
  slotName: string;
  slot: SaveSlot;
  fatherName: string;
}) {
  const isPlayer = speaker === "YOU" || speaker === slotName;
  const isNolan = speaker === "NOLAN";
  const isLucan = speaker === "LUCAN";
  const isConquest = speaker === "CONQUEST";
  const isAllen = speaker === "ALLEN";
  const isTJ = speaker === "TJ";
  const isThragg = speaker === "THRAGG";
  const isKregg = speaker === "KREGG";
  const isDarker = speaker === "DARKER";
  const color = getSpeakerColor(speaker, slotName);

  const displayName = isPlayer
    ? slotName
    : isNolan
    ? fatherName.toUpperCase()
    : isLucan
    ? "LUCAN"
    : isConquest
    ? "CONQUEST"
    : isAllen
    ? "ALLEN"
    : isTJ
    ? "TECH JACKET"
    : isThragg
    ? "THRAGG"
    : isKregg
    ? "KREGG"
    : isDarker
    ? "THE ETERNAL VANGUARD"
    : speaker;

  return (
    <div className={`flex items-end gap-3 ${isPlayer ? "flex-row-reverse" : ""}`}>
      <div
        style={{
          filter: `drop-shadow(0 0 10px ${color}66)`,
          flexShrink: 0,
        }}
      >
        {isPlayer ? (
          <PlayerAvatar
            size={64}
            race={slot.race ?? undefined}
            hairStyle={slot.appearance?.hairStyle}
            hairSides={slot.appearance?.hairSides}
            hairColor={slot.appearance?.hairColor}
            eyeColor={slot.appearance?.eyeColor}
            bodyType={slot.appearance?.bodyType}
            skinColor={slot.appearance?.skinColor}
            beard={slot.hasBeard}
            isEmperor={slot.isEmperor}
          />
        ) : isNolan ? (
          <PlayerAvatar
            size={64}
            race="Viltrumite"
            hairStyle={slot.appearance?.hairStyle ?? "slickback"}
            hairSides={slot.appearance?.hairSides ?? "none"}
            hairColor={slot.appearance?.hairColor ?? "#1a1a2e"}
            eyeColor="#c0392b"
            beard
          />
        ) : isLucan ? (
          <EnemySprite type="Lucan" size={64} skinTone="#8B5E3C" />
        ) : isConquest ? (
          <EnemySprite type="Conquest" size={64} />
        ) : isAllen ? (
          <EnemySprite type="Allen" size={64} />
        ) : isTJ ? (
          <EnemySprite type="TechJacket" size={64} />
        ) : isThragg ? (
          <EnemySprite type="Thragg" size={64} />
        ) : isKregg ? (
          <EnemySprite type="Supreme Viltrumite" size={64} skinTone="#d4c0a0" hairTone="#1a1a2e" />
        ) : isDarker ? (
          <EnemySprite type="Supreme Viltrumite" size={64} skinTone="#0a0a14" hairTone="#1a1a2e" />
        ) : (
          <PlayerAvatar size={64} race="Viltrumite" />
        )}
      </div>
      <div
        className="card-base flex-1 relative"
        style={{ borderColor: `${color}44` }}
      >
        <div
          className={`absolute ${isPlayer ? "right-0 translate-x-2" : "left-0 -translate-x-2"} top-1/2 -translate-y-1/2 w-3 h-3 bg-card border border-border rotate-45`}
          style={isPlayer ? { borderLeft: "none", borderBottom: "none" } : { borderRight: "none", borderTop: "none" }}
        />
        <p className="text-xs font-black uppercase tracking-wide mb-1" style={{ color }}>
          {displayName}
        </p>
        <p className="text-foreground text-sm leading-relaxed">"{interpolateText(text, slot)}"</p>
      </div>
    </div>
  );
}

export function Story({ slot, onSlotUpdate, onExit }: StoryProps) {
  const [phase, setPhase] = useState<StoryPhase>("list");
  const [activeChapterId, setActiveChapterId] = useState<string | null>(null);
  const [lineIndex, setLineIndex] = useState(0);
  const [fatherName] = useState<string>(() =>
    slot.fatherName ?? pickFatherNameFor(slot.name)
  );

  // Persist the generated name on first visit (only runs once after mount)
  useEffect(() => {
    if (!slot.fatherName) {
      onSlotUpdate({ ...slot, fatherName });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Battle state
  const [enemy, setEnemy] = useState<Enemy | null>(null);
  const [playerHp, setPlayerHp] = useState(0);
  const [maxPlayerHp] = useState(() => getPlayerHp(slot));
  const [log, setLog] = useState<BattleLogEntry[]>([]);
  const [shake, setShake] = useState(false);
  const [playerShake, setPlayerShake] = useState(false);
  const [showChop, setShowChop] = useState(false);
  const [wasChopped, setWasChopped] = useState(false);
  const [showPlayerChop, setShowPlayerChop] = useState(false);
  const [finisherUsed, setFinisherUsed] = useState(false);
  const [dmgFloat, setDmgFloat] = useState<{ val: number; color: string; crit: boolean } | null>(null);
  const [playerDmgFloat, setPlayerDmgFloat] = useState<{ val: number; crit: boolean } | null>(null);
  const [skillCooldowns, setSkillCooldowns] = useState<Record<string, number>>({});
  const [strBoostTurns, setStrBoostTurns] = useState(0);
  const [critFlash, setCritFlash] = useState(false);
  const [allyDmgFloat, setAllyDmgFloat] = useState<{ val: number } | null>(null);
  const [allyHp, setAllyHp] = useState(0);
  const [allyMaxHp, setAllyMaxHp] = useState(0);
  const [allyShake, setAllyShake] = useState(false);
  const [allyHitFloat, setAllyHitFloat] = useState<{ val: number } | null>(null);
  const [allyDown, setAllyDown] = useState(false);
  const [battlePhase, setBattlePhase] = useState<"player_turn" | "enemy_turn" | "father_turn" | "allies_turn" | "finisher">("player_turn");

  // Standalone grunt mission state (null = not in a grunt mission)
  const [standaloneGruntIdx, setStandaloneGruntIdx] = useState<number | null>(null);
  const [gruntVictory, setGruntVictory] = useState<{ name: string; xp: number; gold: number } | null>(null);

  // Wave state
  const [waveIndex, setWaveIndex] = useState(0);
  const waveIndexRef = useRef(0);

  // Multi-ally state (Ch4)
  const [multiAllyHps, setMultiAllyHps] = useState<number[]>([]);
  const [multiAllyMaxHps, setMultiAllyMaxHps] = useState<number[]>([]);
  const [multiAllyDowns, setMultiAllyDowns] = useState<boolean[]>([]);
  const [multiAllyShake, setMultiAllyShake] = useState(false);

  // Chop finisher rarity
  const [chopRollMade, setChopRollMade] = useState(false);
  const [chopAvailable, setChopAvailable] = useState(false);

  const chapter = STORY_CHAPTERS.find((c) => c.id === activeChapterId) ?? PATROL_MISSIONS.find((c) => c.id === activeChapterId);
  const storyCompleted: string[] = slot.storyCompleted ?? [];

  const addLog = (entry: BattleLogEntry) => {
    setLog((prev) => [entry, ...prev].slice(0, 10));
  };

  const triggerShake = () => {
    setShake(true);
    setTimeout(() => setShake(false), 400);
  };

  const triggerPlayerShake = () => {
    setPlayerShake(true);
    setTimeout(() => setPlayerShake(false), 400);
  };

  const showDmgFloat = (val: number, color: string, crit = false) => {
    setDmgFloat({ val, color, crit });
    setTimeout(() => setDmgFloat(null), 1000);
  };

  const showPlayerDmgFloat = (val: number, crit = false) => {
    setPlayerDmgFloat({ val, crit });
    setTimeout(() => setPlayerDmgFloat(null), 1000);
  };

  const showAllyFloat = (val: number) => {
    setAllyDmgFloat({ val });
    setTimeout(() => setAllyDmgFloat(null), 1000);
  };

  const triggerAllyShake = () => {
    setAllyShake(true);
    setTimeout(() => setAllyShake(false), 400);
  };

  const showAllyHitFloat = (val: number) => {
    setAllyHitFloat({ val });
    setTimeout(() => setAllyHitFloat(null), 1000);
  };

  const startChapter = (chapterId: string) => {
    setActiveChapterId(chapterId);
    setLineIndex(0);
    setWaveIndex(0);
    waveIndexRef.current = 0;
    setStandaloneGruntIdx(null);
    setMultiAllyHps([]);
    setMultiAllyMaxHps([]);
    setMultiAllyDowns([]);
    setPhase("dialogue");
  };

  const startGruntMission = (chId: string, gruntIndex: number) => {
    const ch = STORY_CHAPTERS.find((c) => c.id === chId) ?? PATROL_MISSIONS.find((c) => c.id === chId);
    if (!ch?.grunts) return;
    const gruntData = ch.grunts[gruntIndex];
    const e: Enemy = {
      id: gruntData.name.toLowerCase().replace(/\s/g, "_"),
      name: gruntData.name,
      type: gruntData.spriteType as Enemy["type"],
      spriteColor: "#c0392b",
      skinTone: gruntData.skinTone,
      hairTone: gruntData.hairTone,
      maxHp: Math.floor(gruntData.hp + slot.level * 10),
      hp: Math.floor(gruntData.hp + slot.level * 10),
      atk: Math.floor(gruntData.atk + slot.level * 2),
      def: gruntData.def,
      weakened: 0,
    };
    setActiveChapterId(chId);
    setStandaloneGruntIdx(gruntIndex);
    setEnemy(e);
    setPlayerHp(getPlayerHp(slot));
    setLog([]);
    setFinisherUsed(false);
    setShowChop(false);
    setWasChopped(false);
    setChopRollMade(false);
    setChopAvailable(false);
    setBattlePhase("player_turn");
    setPhase("battle");
    setTimeout(() => {
      addLog({ actor: "player", text: `${e.name} steps forward to block your path!`, type: "info" });
    }, 300);
  };

  const advanceDialogue = () => {
    if (!chapter) return;
    const lines = chapter.lines ?? [];
    if (lineIndex < lines.length - 1) {
      setLineIndex((i) => i + 1);
    } else {
      if (chapter.preBattleLines && chapter.preBattleLines.length > 0) {
        setLineIndex(0);
        setPhase("preBattle");
      } else if (chapter.boss || (chapter.waves && chapter.waves.length > 0)) {
        beginBattle();
      } else {
        completeChapter();
      }
    }
  };

  useEffect(() => {
    if (phase === "dialogue" && chapter?.id === "ch3" && lineIndex === 0) {
      playConquestVoiceLine();
    }
    if (phase === "dialogue" && chapter?.id === "ch2" && lineIndex === 0) {
      playFatherDefianceSfx();
    }
  }, [phase, chapter?.id, lineIndex]);

  const advancePreBattle = () => {
    if (!chapter?.preBattleLines) return;
    if (lineIndex < chapter.preBattleLines.length - 1) {
      setLineIndex((i) => i + 1);
    } else {
      beginBattle();
    }
  };

  const beginBattle = () => {
    if (!chapter) return;

    // ── Wave chapter (Ch4) ────────────────────────────────────────────────────
    if (chapter.waves && chapter.waves.length > 0) {
      const currentWave = waveIndexRef.current;
      const waveData = chapter.waves[currentWave];
      const e = scaleWaveEnemy(waveData, slot);
      setEnemy(e);
      setLog([]);
      setFinisherUsed(false);
      setShowChop(false);
      setWasChopped(false);
      setChopRollMade(false);
      setChopAvailable(false);
      setBattlePhase("player_turn");
      setPhase("battle");
      if (currentWave === 0) {
        setPlayerHp(getPlayerHp(slot));
        if (chapter.allies && chapter.allies.length > 0) {
          const aMaxHp = Math.floor(200 + getEffectiveStats(slot).defense * 8);
          setMultiAllyHps(chapter.allies.map(() => aMaxHp));
          setMultiAllyMaxHps(chapter.allies.map(() => aMaxHp));
          setMultiAllyDowns(chapter.allies.map(() => false));
        }
      }
      setTimeout(() => {
        addLog({ actor: "player", text: `Wave ${currentWave + 1}/${chapter.waves!.length}: ${e.name} charges in!`, type: "info" });
      }, 300);
      return;
    }

    // ── Boss chapter ───────────────────────────────────────────────────────────
    if (!chapter.boss) return;
    const displayName = chapter.boss.isFather ? fatherName : chapter.boss.name;
    const e = scaleStoryBoss(chapter.boss, slot, displayName);
    setEnemy(e);
    setPlayerHp(getPlayerHp(slot));
    setLog([]);
    setFinisherUsed(false);
    setShowChop(false);
    setWasChopped(false);
    setChopRollMade(false);
    setChopAvailable(false);
    setAllyDown(false);
    setBattlePhase("player_turn");
    setPhase("battle");
    if (chapter.boss.allyName) {
      const aMaxHp = Math.floor(220 + getEffectiveStats(slot).defense * 10);
      setAllyMaxHp(aMaxHp);
      setAllyHp(aMaxHp);
    }
    setTimeout(() => {
      addLog({ actor: "player", text: `${displayName} steps forward — the fight begins!`, type: "info" });
    }, 300);
  };

  const handleVictory = useCallback(
    (deadEnemy: Enemy) => {
      if (!chapter) return;

      // ── Standalone grunt mission completion ──────────────────────────────────
      if (standaloneGruntIdx !== null) {
        const ch = STORY_CHAPTERS.find((c) => c.id === activeChapterId) ?? PATROL_MISSIONS.find((c) => c.id === activeChapterId);
        const gruntData = ch?.grunts?.[standaloneGruntIdx];
        const xpGain = gruntData?.gruntReward?.xp ?? 80;
        const goldGain = gruntData?.gruntReward?.gold ?? 12;
        const gruntKey = `${activeChapterId}_grunt_${standaloneGruntIdx}`;
        const newCompleted = storyCompleted.includes(gruntKey)
          ? storyCompleted
          : [...storyCompleted, gruntKey];
        let updated = { ...slot, gold: (slot.gold ?? 0) + goldGain, storyCompleted: newCompleted };
        updated = addXp(updated, xpGain);
        saveSlot(updated);
        onSlotUpdate(updated);
        addLog({ actor: "player", text: `${deadEnemy.name} defeated! +${xpGain} XP · +${goldGain}g`, type: "finisher" });
        setGruntVictory({ name: deadEnemy.name, xp: xpGain, gold: goldGain });
        setStandaloneGruntIdx(null);
        setTimeout(() => setPhase("victory"), 600);
        return;
      }

      // ── Wave chapter advancement ─────────────────────────────────────────────
      if (chapter.waves && chapter.waves.length > 0) {
        const currentWaveIdx = waveIndexRef.current;
        const nextWave = currentWaveIdx + 1;
        addLog({ actor: "player", text: `Wave ${currentWaveIdx + 1} cleared!`, type: "finisher" });

        if (nextWave < chapter.waves.length) {
          waveIndexRef.current = nextWave;
          setWaveIndex(nextWave);
          setFinisherUsed(false);
          setShowChop(false);
          setWasChopped(false);
          setChopRollMade(false);
          setChopAvailable(false);
          setTimeout(() => {
            const waveData = chapter.waves![nextWave];
            const e = scaleWaveEnemy(waveData, slot);
            setEnemy(e);
            setBattlePhase("player_turn");
            addLog({ actor: "player", text: `Wave ${nextWave + 1}/${chapter.waves!.length}: ${e.name} advances!`, type: "info" });
          }, 1200);
        } else {
          let updated = addXp(slot, chapter.reward?.xp ?? 0);
          if (chapter.reward?.gold) updated = { ...updated, gold: updated.gold + chapter.reward.gold };
          if (chapter.reward?.sp) updated = { ...updated, sp: updated.sp + chapter.reward.sp };
          const newCompleted = storyCompleted.includes(chapter.id) ? storyCompleted : [...storyCompleted, chapter.id];
          updated = { ...updated, storyCompleted: newCompleted };
          saveSlot(updated);
          onSlotUpdate(updated);
          addLog({ actor: "player", text: `All waves defeated! Victory!`, type: "finisher" });
          setTimeout(() => setPhase("victory"), 900);
        }
        return;
      }

      // ── Normal boss chapter ──────────────────────────────────────────────────
      let updated = addXp(slot, chapter.reward?.xp ?? 0);
      if (chapter.reward?.gold) updated = { ...updated, gold: updated.gold + chapter.reward.gold };
      if (chapter.reward?.sp) updated = { ...updated, sp: updated.sp + chapter.reward.sp };
      const newCompleted = storyCompleted.includes(chapter.id)
        ? storyCompleted
        : [...storyCompleted, chapter.id];
      updated = { ...updated, storyCompleted: newCompleted };
      saveSlot(updated);
      onSlotUpdate(updated);
      addLog({ actor: "player", text: `${deadEnemy.name} defeated! Chapter complete!`, type: "info" });
      setTimeout(() => setPhase("victory"), 600);
    },
    [chapter, slot, storyCompleted, onSlotUpdate, waveIndex, standaloneGruntIdx, activeChapterId]
  );

  const handleSkill = useCallback(
    (skillId: SkillId) => {
      if (battlePhase !== "player_turn" || !enemy || !chapter) return;
      const skillData = SKILLS.find((s) => s.id === skillId);
      if (!skillData) return;
      if ((skillCooldowns[skillId] ?? 0) > 0) return;

      // Decrement all cooldowns
      const newCooldowns = Object.fromEntries(
        Object.entries(skillCooldowns).map(([k, v]) => [k, Math.max(0, v - 1)])
      );
      if (skillData.cooldown) newCooldowns[skillId] = skillData.cooldown;
      setSkillCooldowns(newCooldowns);

      // Apply str boost if active
      const boostedSlot = strBoostTurns > 0
        ? { ...slot, trainedStats: { ...slot.trainedStats, strength: Math.floor(slot.trainedStats.strength * 1.75) } }
        : slot;
      if (strBoostTurns > 0) setStrBoostTurns((t) => t - 1);

      if (skillData.effect === "str_boost") {
        setStrBoostTurns(2);
        addLog({ actor: "player", text: `${slot.name} channels Indomitable Will! STR boosted for 2 turns.`, type: "effect" });
      }

      let { damage, crit } = calcPlayerDamage(boostedSlot, skillData, enemy, playerHp / maxPlayerHp);
      if (chapter?.boss?.name === "Conquest" && skillId === "backbreaker") {
        damage = Math.max(1, Math.floor(damage * 0.4));
      }
      if (chapter?.boss?.name === "Thragg") {
        damage = Math.max(1, Math.floor(damage * 0.55));
      }
      const newHp = Math.max(0, enemy.hp - damage);
      const newEnemy = { ...enemy, hp: newHp };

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

      if (newHp <= 0) {
        handleVictory(newEnemy);
      } else {
        // Roll for rare chop finisher when enemy first enters low HP
        if (!chopRollMade && newHp <= newEnemy.maxHp * 0.22) {
          setChopRollMade(true);
          if (Math.random() < 0.12) {
            setChopAvailable(true);
            addLog({ actor: "player", text: `${enemy.name} is staggering — CHOP opening!`, type: "info" });
          }
        }
        setBattlePhase("enemy_turn");
        setTimeout(() => doEnemyTurn(newEnemy, playerHp, allyHp, allyDown, [...multiAllyHps], [...multiAllyDowns]), 800);
      }
    },
    [battlePhase, enemy, chapter, slot, playerHp, allyHp, allyDown, finisherUsed, handleVictory, chopRollMade, multiAllyHps, multiAllyDowns, skillCooldowns, strBoostTurns]
  );

  const handleFinisher = useCallback(() => {
    if (battlePhase !== "player_turn" || !enemy || !isFinishable(enemy)) return;
    setFinisherUsed(true);
    playChopFinisherSfx();
    setShowChop(true);
    setWasChopped(true);
    setTimeout(() => {
      setShowChop(false);
      triggerShake();
      const finalDmg = enemy.hp;
      const deadEnemy = { ...enemy, hp: 0 };
      setEnemy(deadEnemy);
      addLog({ actor: "player", text: `CHOP! ${slot.name} delivers the finishing blow!`, type: "finisher" });
      showDmgFloat(finalDmg, "#e74c3c");
      setTimeout(() => handleVictory(deadEnemy), 500);
    }, 800);
  }, [battlePhase, enemy, slot, handleVictory]);

  const doFatherTurn = (currentEnemy: Enemy) => {
    if (!chapter?.boss?.allyDamagePerRound) { setBattlePhase("player_turn"); return; }
    setBattlePhase("father_turn");
    const allyDmg = Math.max(1, chapter.boss.allyDamagePerRound + Math.floor(Math.random() * 8) - 4);
    setTimeout(() => {
      setEnemy((prev) => {
        if (!prev) return prev;
        const updatedHp = Math.max(0, prev.hp - allyDmg);
        const updated = { ...prev, hp: updatedHp };
        addLog({ actor: "player", text: `${fatherName} slams ${prev.name} for ${allyDmg}!`, type: "effect" });
        showAllyFloat(allyDmg);
        if (updatedHp <= 0) {
          handleVictory(updated);
        } else {
          setBattlePhase("player_turn");
        }
        return updated;
      });
    }, 700);
  };

  const doMultiAllySequence = (
    currentEnemy: Enemy,
    allyIdx: number,
    currentHps: number[],
    currentDowns: boolean[],
    allies: StoryAlly[],
  ) => {
    if (allyIdx >= allies.length) {
      setBattlePhase("player_turn");
      return;
    }
    const ally = allies[allyIdx];
    if (currentDowns[allyIdx] || currentHps[allyIdx] <= 0) {
      doMultiAllySequence(currentEnemy, allyIdx + 1, currentHps, currentDowns, allies);
      return;
    }
    const dmg = Math.max(1, ally.damagePerRound + Math.floor(Math.random() * 8) - 4);
    setTimeout(() => {
      setEnemy((prev) => {
        if (!prev) return prev;
        const newHp = Math.max(0, prev.hp - dmg);
        const updated = { ...prev, hp: newHp };
        addLog({ actor: "player", text: `${ally.spriteType === "Nolan" ? fatherName : ally.name} strikes for ${dmg}!`, type: "effect" });
        showAllyFloat(dmg);
        if (newHp <= 0) {
          handleVictory(updated);
        } else {
          doMultiAllySequence(updated, allyIdx + 1, currentHps, currentDowns, allies);
        }
        return updated;
      });
    }, 500 + allyIdx * 150);
  };

  const doEnemyTurn = (
    currentEnemy: Enemy,
    currentPlayerHp: number,
    currentAllyHp: number,
    currentAllyDown: boolean,
    currentMultiAllyHps: number[] = [],
    currentMultiAllyDowns: boolean[] = [],
  ) => {
    // ── Multi-ally mode (Ch4) ──────────────────────────────────────────────────
    if (chapter?.allies && chapter.allies.length > 0 && currentMultiAllyHps.length > 0) {
      const liveIndices = chapter.allies.map((_, i) => i).filter(
        (i) => !currentMultiAllyDowns[i] && currentMultiAllyHps[i] > 0
      );
      const { damage: dmg, crit: enemyCrit } = calcEnemyDamage(currentEnemy, slot);
      const targetAllyIdx = liveIndices.length > 0 && Math.random() < 0.35
        ? liveIndices[Math.floor(Math.random() * liveIndices.length)]
        : -1;

      if (targetAllyIdx >= 0) {
        const allyName = chapter.allies[targetAllyIdx].spriteType === "Nolan" ? fatherName : chapter.allies[targetAllyIdx].name;
        const newAllyHp = Math.max(0, currentMultiAllyHps[targetAllyIdx] - dmg);
        const nowDown = newAllyHp <= 0;
        const newHps = currentMultiAllyHps.map((h, i) => i === targetAllyIdx ? newAllyHp : h);
        const newDowns = currentMultiAllyDowns.map((d, i) => i === targetAllyIdx ? (nowDown ? true : d) : d);
        setMultiAllyHps(newHps);
        setMultiAllyDowns(newDowns);
        setMultiAllyShake(true);
        setTimeout(() => setMultiAllyShake(false), 400);
        addLog({ actor: "enemy", text: `${currentEnemy.name} turns on ${allyName} for ${dmg}${enemyCrit ? " ★CRIT!" : ""}`, type: enemyCrit ? "finisher" : "attack" });
        if (nowDown) addLog({ actor: "enemy", text: `${allyName} is down!`, type: "death" });
        setTimeout(() => {
          setBattlePhase("allies_turn");
          doMultiAllySequence(currentEnemy, 0, newHps, newDowns, chapter.allies!);
        }, 800);
      } else {
        const newHp = Math.max(0, currentPlayerHp - dmg);
        addLog({ actor: "enemy", text: `${currentEnemy.name} strikes for ${dmg}${enemyCrit ? " ★CRIT!" : ""}`, type: enemyCrit ? "finisher" : "attack" });
        triggerPlayerShake();
        playPlayerHurtSfx();
        showPlayerDmgFloat(dmg, enemyCrit);
        setPlayerHp(newHp);
        if (newHp <= 0) {
          addLog({ actor: "enemy", text: `${slot.name} has been defeated!`, type: "death" });
          setTimeout(() => setPhase("defeat"), 600);
          return;
        }
        const anyLive = chapter.allies.some((_, i) => !currentMultiAllyDowns[i] && currentMultiAllyHps[i] > 0);
        if (anyLive) {
          setTimeout(() => {
            setBattlePhase("allies_turn");
            doMultiAllySequence(currentEnemy, 0, currentMultiAllyHps, currentMultiAllyDowns, chapter.allies!);
          }, 700);
        } else {
          setBattlePhase("player_turn");
        }
      }
      return;
    }

    // ── Single-ally mode (Ch2) ─────────────────────────────────────────────────
    if (!chapter?.boss) return;
    const hasAlly = !currentAllyDown && currentAllyHp > 0 && !!chapter.boss.allyName;
    const targetAlly = hasAlly && Math.random() < 0.4;
    const { damage: dmg, crit: enemyCrit } = calcEnemyDamage(currentEnemy, slot);

    if (targetAlly) {
      const newAllyHp = Math.max(0, currentAllyHp - dmg);
      addLog({ actor: "enemy", text: `${currentEnemy.name} turns on ${fatherName} for ${dmg}${enemyCrit ? " ★CRIT!" : ""}`, type: enemyCrit ? "finisher" : "attack" });
      triggerAllyShake();
      showAllyHitFloat(dmg);
      setAllyHp(newAllyHp);
      if (newAllyHp <= 0) {
        setAllyDown(true);
        addLog({ actor: "enemy", text: `${fatherName} is down! You're on your own!`, type: "death" });
        setTimeout(() => setBattlePhase("player_turn"), 800);
      } else {
        doFatherTurn(currentEnemy);
      }
    } else {
      const newHp = Math.max(0, currentPlayerHp - dmg);
      addLog({ actor: "enemy", text: `${currentEnemy.name} strikes for ${dmg}${enemyCrit ? " ★CRIT!" : ""}`, type: enemyCrit ? "finisher" : "attack" });
      triggerPlayerShake();
      playPlayerHurtSfx();
      showPlayerDmgFloat(dmg, enemyCrit);
      setPlayerHp(newHp);
      if (newHp <= 0) {
        addLog({ actor: "enemy", text: `${slot.name} has been defeated!`, type: "death" });
        setTimeout(() => setPhase("defeat"), 600);
        return;
      }
      if (hasAlly && chapter.boss.allyDamagePerRound) {
        doFatherTurn(currentEnemy);
      } else {
        setBattlePhase("player_turn");
      }
    }
  };

  const completeChapter = () => {
    if (!chapter) return;
    let updated = addXp(slot, chapter.reward?.xp ?? 0);
    if (chapter.reward?.gold) updated = { ...updated, gold: updated.gold + chapter.reward.gold };
    if (chapter.reward?.sp) updated = { ...updated, sp: updated.sp + chapter.reward.sp };
    const newCompleted = storyCompleted.includes(chapter.id)
      ? storyCompleted
      : [...storyCompleted, chapter.id];
    updated = { ...updated, storyCompleted: newCompleted };
    // Chapter completion rewards
    if (chapter.id === "ch4") updated = { ...updated, hasBeard: true };
    if (chapter.id === "ch5") updated = { ...updated, isEmperor: true, hasBeard: updated.hasBeard ?? true };
    saveSlot(updated);
    onSlotUpdate(updated);
    setPhase("victory");
  };

  const resetToList = () => {
    setPhase("list");
    setActiveChapterId(null);
    setEnemy(null);
    setLog([]);
    setWaveIndex(0);
    waveIndexRef.current = 0;
    setMultiAllyHps([]);
    setMultiAllyMaxHps([]);
    setMultiAllyDowns([]);
    setChopRollMade(false);
    setChopAvailable(false);
    setGruntVictory(null);
  };

  // ── BATTLE SCREEN ─────────────────────────────────────────────────────────
  if (phase === "battle" && enemy && chapter && (chapter.boss || (chapter.waves && chapter.waves.length > 0) || standaloneGruntIdx !== null)) {
    const availableSkills = getAvailableSkills(slot);
    const canFinish = chopAvailable && !finisherUsed && battlePhase === "player_turn" && enemy.hp > 0 && isFinishable(enemy);
    const boss = chapter.boss;
    const isWaveChapter = !!(chapter.waves && chapter.waves.length > 0);
    const totalWaves = chapter.waves?.length ?? 0;
    const hasMultiAlly = isWaveChapter && chapter.allies && chapter.allies.length > 0 && multiAllyHps.length > 0;

    return (
      <div className="min-h-screen flex flex-col">
        <header className="bg-card border-b border-border px-4 py-2 flex items-center justify-between">
          <p className="text-xs text-muted-foreground uppercase tracking-widest">{chapter.title}</p>
          {isWaveChapter && (
            <p className="text-xs font-black text-destructive uppercase tracking-wide">
              Wave {waveIndex + 1} / {totalWaves}
            </p>
          )}
          <p className="font-bold text-sm">{slot.name} · Lv.{slot.level}</p>
        </header>

        <div className="flex-1 overflow-hidden flex flex-col max-w-lg mx-auto w-full">
          {/* Combatants */}
          <div className="relative flex items-end justify-between px-4 py-3 gap-3" style={{ minHeight: 180 }}>
            {/* Player side — contains player + optional ally/allies */}
            <div className="flex items-end gap-1">

              {/* Multi-ally column (Ch4) */}
              {hasMultiAlly && chapter.allies && (
                <div className={`flex flex-col gap-1 ${multiAllyShake ? "battle-shake" : ""}`}>
                  {chapter.allies.map((ally, i) => {
                    const hp = multiAllyHps[i] ?? 0;
                    const maxHp = multiAllyMaxHps[i] ?? 1;
                    const down = multiAllyDowns[i] ?? false;
                    return (
                      <div key={ally.name} className="flex flex-col items-center gap-0.5" style={{ opacity: down ? 0.3 : 1 }}>
                        {ally.spriteType === "Nolan" ? (
                          <PlayerAvatar size={40} race="Viltrumite"
                            hairStyle={slot.appearance?.hairStyle ?? "slickback"}
                            hairSides={slot.appearance?.hairSides ?? "none"}
                            hairColor={slot.appearance?.hairColor ?? "#1a1a2e"}
                            eyeColor="#c0392b" beard
                            damaged={hp < maxHp * 0.5 && !down}
                          />
                        ) : (
                          <EnemySprite type={ally.spriteType} size={40} damaged={hp < maxHp * 0.5 && !down} />
                        )}
                        <div className="w-12">
                          <StatBar label={ally.spriteType === "Nolan" ? fatherName : ally.name} current={down ? 0 : hp} max={maxHp} color="hp" showNumbers={false} />
                          <p className="text-center text-[8px] text-muted-foreground">{down ? "KO" : `${hp}/${maxHp}`}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Single father ally column (Ch2) */}
              {!hasMultiAlly && boss?.allyName && (
                <div className={`flex flex-col items-center gap-1 relative ${allyShake ? "battle-shake" : ""}`}
                  style={{ opacity: allyDown ? 0.35 : 1 }}>
                  {allyHitFloat && (
                    <div className="damage-float" style={{ left: "20%", top: "5%", color: "#e74c3c", fontSize: 14, fontWeight: 900 }}>
                      -{allyHitFloat.val}
                    </div>
                  )}
                  {allyDmgFloat && (
                    <div className="damage-float" style={{ left: "60%", top: "5%", color: "#f39c12", fontSize: 14, fontWeight: 900 }}>
                      -{allyDmgFloat.val}
                    </div>
                  )}
                  <div style={{ filter: `drop-shadow(0 0 8px ${allyDown ? "#555" : "#c0392b"}88)` }}>
                    <PlayerAvatar size={72} race="Viltrumite"
                      hairStyle={slot.appearance?.hairStyle ?? "slickback"}
                      hairSides={slot.appearance?.hairSides ?? "none"}
                      hairColor={slot.appearance?.hairColor ?? "#1a1a2e"}
                      eyeColor="#c0392b" beard
                      damaged={allyHp < allyMaxHp * 0.5 && !allyDown}
                    />
                  </div>
                  <div className="w-20">
                    <StatBar label={allyDown ? "DOWN" : fatherName} current={allyDown ? 0 : allyHp} max={allyMaxHp} color="hp" showNumbers={false} />
                    <p className="text-center text-[10px] text-muted-foreground mt-0.5">
                      {allyDown ? "KO" : `${allyHp}/${allyMaxHp}`}
                    </p>
                  </div>
                </div>
              )}
              {/* Player column */}
              <div className={`flex flex-col items-center gap-2 relative ${playerShake ? "battle-shake" : ""}`}>
                {playerDmgFloat && (
                  <div className="damage-float" style={{ left: "30%", top: "10%", color: "#e74c3c", fontSize: playerDmgFloat.crit ? 22 : 16, fontWeight: 900 }}>
                    -{playerDmgFloat.val}{playerDmgFloat.crit ? " CRIT!" : ""}
                  </div>
                )}
                <div style={{ position: "relative", filter: `drop-shadow(0 0 10px #2980b988)` }}>
                  <PlayerAvatar
                    size={boss?.allyName || hasMultiAlly ? 84 : 100}
                    race={slot.race ?? undefined}
                    hairStyle={slot.appearance?.hairStyle}
                    hairSides={slot.appearance?.hairSides}
                    hairColor={slot.appearance?.hairColor}
                    eyeColor={slot.appearance?.eyeColor}
                    bodyType={slot.appearance?.bodyType}
                    skinColor={slot.appearance?.skinColor}
                    damaged={playerHp < maxPlayerHp * 0.5}
                    chopped={showPlayerChop}
                    beard={slot.hasBeard}
                    isEmperor={slot.isEmperor}
                  />
                  {showPlayerChop && (
                    <ChopOverlay
                      skinColor={slot.appearance?.skinColor ?? "#e8d5b7"}
                      hairColor={slot.appearance?.hairColor ?? "#1a1a2e"}
                      flipped
                    />
                  )}
                </div>
                <div className="w-24">
                  <StatBar label={slot.name} current={playerHp} max={maxPlayerHp} color="hp" showNumbers={false} />
                  <p className="text-center text-xs text-muted-foreground mt-0.5">{playerHp}/{maxPlayerHp}</p>
                </div>
              </div>
            </div>

            <div className="text-muted-foreground text-xl font-black">VS</div>

            {/* Boss side */}
            <div className={`flex flex-col items-center gap-2 relative ${shake ? "battle-shake" : ""}`}>
              {dmgFloat && (
                <div className="damage-float" style={{ left: "30%", top: "10%", color: dmgFloat.color, fontSize: dmgFloat.crit ? 22 : 16, fontWeight: 900 }}>
                  -{dmgFloat.val}{dmgFloat.crit ? " CRIT!" : ""}
                </div>
              )}
              <div style={{ position: "relative", filter: "drop-shadow(0 0 12px #c0392b88)" }}>
                {critFlash && (
                  <div style={{ position: "absolute", inset: -8, borderRadius: 8, backgroundColor: "#fff", opacity: 0.7, zIndex: 20, pointerEvents: "none", animation: "critFlashAnim 350ms ease-out forwards" }} />
                )}
                {boss?.isFather ? (
                  <PlayerAvatar
                    size={100}
                    race="Viltrumite"
                    hairStyle={slot.appearance?.hairStyle ?? "slickback"}
                    hairSides={slot.appearance?.hairSides ?? "none"}
                    hairColor={slot.appearance?.hairColor ?? "#1a1a2e"}
                    eyeColor="#c0392b"
                    beard
                    damaged={enemy.hp < enemy.maxHp * 0.5}
                    chopped={showChop || wasChopped}
                  />
                ) : (
                  <EnemySprite
                    type={boss?.spriteType ?? enemy.type}
                    size={100}
                    shake={shake}
                    dead={enemy.hp <= 0}
                    damaged={enemy.hp > 0 && enemy.hp < enemy.maxHp * 0.5}
                    chopped={showChop || wasChopped}
                    skinTone={boss?.skinTone ?? enemy.skinTone}
                    hairTone={boss?.hairTone ?? enemy.hairTone}
                  />
                )}
                {showChop && (
                  <ChopOverlay
                    skinColor={boss?.skinTone ?? enemy.skinTone ?? "#e8d5b7"}
                    hairColor={boss?.hairTone ?? enemy.hairTone ?? "#1a1a2e"}
                    enemyType={enemy.type}
                  />
                )}
              </div>
              <div className="w-28">
                <StatBar label={enemy.name} current={enemy.hp} max={enemy.maxHp} color="enemy" showNumbers={false} />
                <p className="text-center text-xs text-muted-foreground mt-0.5">{enemy.hp}/{enemy.maxHp}</p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="border-t border-border px-4 py-3 space-y-2 bg-card">
            {battlePhase === "player_turn" && enemy.hp > 0 && (
              <>
                {strBoostTurns > 0 && (
                  <div className="text-center text-xs font-bold text-yellow-400 bg-yellow-400/10 border border-yellow-400/30 rounded px-2 py-1">
                    ⚡ Indomitable Will active — STR +75% ({strBoostTurns} turn{strBoostTurns !== 1 ? "s" : ""} left)
                  </div>
                )}
                {canFinish && (
                  <button
                    onClick={handleFinisher}
                    className="w-full py-3 rounded-lg font-black text-base tracking-wide border-2 transition-all"
                    style={{ background: "linear-gradient(135deg, #c0392b, #e74c3c)", borderColor: "#922b21", color: "#fff", boxShadow: "0 0 20px rgba(231,76,60,0.5)" }}
                  >
                    ✦ CHOP FINISHER ✦
                  </button>
                )}
                <div className="grid grid-cols-2 gap-2">
                  {availableSkills.map((skill) => {
                    const cd = skillCooldowns[skill.id] ?? 0;
                    const onCd = cd > 0;
                    return (
                      <button
                        key={skill.id}
                        onClick={() => handleSkill(skill.id as SkillId)}
                        disabled={onCd}
                        className={`py-2 text-sm font-semibold text-left px-3 flex flex-col rounded-lg border transition-all ${onCd ? "opacity-50 cursor-not-allowed border-border bg-muted/20" : "btn-secondary"}`}
                      >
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
            {battlePhase === "enemy_turn" && (
              <div className="text-center py-2">
                <div className="inline-flex items-center gap-2 text-muted-foreground">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                  <span className="text-sm">{enemy.name} is acting...</span>
                </div>
              </div>
            )}
            {battlePhase === "father_turn" && (
              <div className="text-center py-2">
                <div className="inline-flex items-center gap-2" style={{ color: "#c0392b" }}>
                  <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: "#c0392b" }} />
                  <span className="text-sm font-bold">{fatherName} strikes!</span>
                </div>
              </div>
            )}
            {battlePhase === "allies_turn" && (
              <div className="text-center py-2">
                <div className="inline-flex items-center gap-2" style={{ color: "#27ae60" }}>
                  <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: "#27ae60" }} />
                  <span className="text-sm font-bold">Allies attacking...</span>
                </div>
              </div>
            )}
          </div>

          {/* Battle log */}
          <div className="flex-1 overflow-y-auto px-4 py-2">
            <div className="space-y-1">
              {log.map((entry, i) => (
                <p
                  key={i}
                  className={`text-xs leading-relaxed ${
                    entry.type === "finisher" ? "text-destructive font-bold" :
                    entry.type === "info" ? "text-accent font-semibold" :
                    entry.type === "effect" ? "text-yellow-400" :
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

  // ── VICTORY SCREEN ────────────────────────────────────────────────────────
  // ── GRUNT MISSION VICTORY ─────────────────────────────────────────────────
  if (phase === "victory" && gruntVictory) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background p-6">
        <div className="max-w-md w-full space-y-4" style={{ background: "linear-gradient(180deg, hsl(220 20% 5%) 0%, hsl(220 25% 8%) 100%)" }}>
          <div className="card-base text-center space-y-4" style={{ borderColor: "#c0392b66" }}>
            <p className="text-xs uppercase tracking-widest text-muted-foreground">Mission Complete</p>
            <p className="text-2xl font-black text-destructive">{gruntVictory.name}</p>
            <p className="text-sm text-muted-foreground">Defeated</p>
            <div className="flex justify-center gap-6 text-sm">
              <div className="text-center">
                <p className="font-black text-foreground text-lg">+{gruntVictory.xp}</p>
                <p className="text-xs text-muted-foreground">XP</p>
              </div>
              <div className="text-center">
                <p className="font-black text-accent text-lg">+{gruntVictory.gold}g</p>
                <p className="text-xs text-muted-foreground">Gold</p>
              </div>
            </div>
            <button onClick={resetToList} className="btn-primary w-full py-3 font-black">
              Continue →
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (phase === "victory" && chapter) {
    const isEmperorVictory = chapter.id === "ch5";

    // Handle "Shave Beard" toggle for emperor victory
    const handleShaveBeard = () => {
      const updated = { ...slot, hasBeard: false };
      saveSlot(updated);
      onSlotUpdate(updated);
    };
    const handleKeepBeard = () => {
      const updated = { ...slot, hasBeard: true };
      saveSlot(updated);
      onSlotUpdate(updated);
    };

    if (isEmperorVictory) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-background p-6">
          <div
            className="max-w-md w-full space-y-6"
            style={{ background: "linear-gradient(180deg, hsl(220 20% 3%) 0%, hsl(0 40% 6%) 100%)" }}
          >
            <div className="card-base text-center space-y-5" style={{ borderColor: "#c0392baa" }}>
              <p className="text-xs uppercase tracking-widest text-muted-foreground">{chapter.title}</p>
              <p className="text-3xl font-black" style={{ color: "#e74c3c" }}>Thragg Defeated.</p>
              <p className="text-base font-bold text-foreground">The Viltrum Empire falls.<br/>You are its Emperor now.</p>
              {/* Emperor avatar */}
              <div className="flex justify-center py-2">
                <div style={{ filter: "drop-shadow(0 0 20px #c0392b88)" }}>
                  <PlayerAvatar
                    size={120}
                    race={slot.race ?? undefined}
                    hairStyle={slot.appearance?.hairStyle}
                    hairSides={slot.appearance?.hairSides}
                    hairColor={slot.appearance?.hairColor}
                    eyeColor={slot.appearance?.eyeColor}
                    bodyType={slot.appearance?.bodyType}
                    skinColor={slot.appearance?.skinColor}
                    beard={slot.hasBeard}
                    isEmperor
                  />
                </div>
              </div>
              <div className="flex justify-center gap-6 text-sm">
                {chapter.reward?.xp && (
                  <div className="text-center">
                    <p className="font-black text-foreground text-lg">+{chapter.reward.xp}</p>
                    <p className="text-xs text-muted-foreground">XP</p>
                  </div>
                )}
                {chapter.reward?.gold && (
                  <div className="text-center">
                    <p className="font-black text-accent text-lg">+{chapter.reward.gold}g</p>
                    <p className="text-xs text-muted-foreground">Gold</p>
                  </div>
                )}
                {chapter.reward?.sp && (
                  <div className="text-center">
                    <p className="font-black text-chart-3 text-lg">+{chapter.reward.sp} SP</p>
                    <p className="text-xs text-muted-foreground">Skill Points</p>
                  </div>
                )}
              </div>
              {/* Beard toggle */}
              <div className="space-y-2">
                <p className="text-xs text-muted-foreground uppercase tracking-wide">Your Appearance</p>
                <div className="flex gap-3">
                  <button
                    onClick={handleKeepBeard}
                    className={slot.hasBeard ? "btn-primary flex-1 py-2 text-sm" : "btn-secondary flex-1 py-2 text-sm"}
                  >
                    Keep Beard
                  </button>
                  <button
                    onClick={handleShaveBeard}
                    className={!slot.hasBeard ? "btn-primary flex-1 py-2 text-sm" : "btn-secondary flex-1 py-2 text-sm"}
                  >
                    Shave Beard
                  </button>
                </div>
              </div>
              <button onClick={resetToList} className="btn-primary w-full py-3 font-black" style={{ background: "#c0392b" }}>
                Rule the Empire →
              </button>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background p-6">
        <div
          className="max-w-md w-full space-y-6"
          style={{ background: "linear-gradient(180deg, hsl(220 20% 5%) 0%, hsl(220 25% 8%) 100%)" }}
        >
          <div className="card-base text-center space-y-4" style={{ borderColor: chapter.id === "ch4" ? "#f39c12aa" : "#f39c1266" }}>
            <p className="text-xs uppercase tracking-widest text-muted-foreground">{chapter.title}</p>
            <p className="text-2xl font-black text-accent">Chapter Complete!</p>
            {chapter.id === "ch4" && (
              <div className="space-y-1">
                <p className="text-sm font-bold" style={{ color: "#f39c12" }}>The battle hardened you.</p>
                <p className="text-xs text-muted-foreground">You grew a beard from the fight.</p>
              </div>
            )}
            <div className="flex justify-center gap-6 text-sm">
              {chapter.reward?.xp && (
                <div className="text-center">
                  <p className="font-black text-foreground text-lg">+{chapter.reward.xp}</p>
                  <p className="text-xs text-muted-foreground">XP</p>
                </div>
              )}
              {chapter.reward?.gold && (
                <div className="text-center">
                  <p className="font-black text-accent text-lg">+{chapter.reward.gold}g</p>
                  <p className="text-xs text-muted-foreground">Gold</p>
                </div>
              )}
              {chapter.reward?.sp && (
                <div className="text-center">
                  <p className="font-black text-chart-3 text-lg">+{chapter.reward.sp} SP</p>
                  <p className="text-xs text-muted-foreground">Skill Points</p>
                </div>
              )}
            </div>
            <button onClick={resetToList} className="btn-primary w-full py-3 font-black">
              Continue →
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ── DEFEAT SCREEN ─────────────────────────────────────────────────────────
  if (phase === "defeat" && chapter) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background p-6">
        <div className="max-w-md w-full card-base text-center space-y-4" style={{ borderColor: "#c0392b44" }}>
          <p className="text-xs uppercase tracking-widest text-muted-foreground">{chapter.title}</p>
          <p className="text-2xl font-black text-destructive">Defeated</p>
          <p className="text-sm text-muted-foreground">You weren't strong enough. Train harder and try again.</p>
          <div className="flex gap-3">
            <button onClick={() => {
              if (chapter.waves && chapter.waves.length > 0) {
                setWaveIndex(0);
                waveIndexRef.current = 0;
                setPlayerHp(getPlayerHp(slot));
                if (chapter.allies) {
                  const aMaxHp = Math.floor(200 + getEffectiveStats(slot).defense * 8);
                  setMultiAllyHps(chapter.allies.map(() => aMaxHp));
                  setMultiAllyMaxHps(chapter.allies.map(() => aMaxHp));
                  setMultiAllyDowns(chapter.allies.map(() => false));
                }
              }
              beginBattle();
            }} className="btn-primary flex-1 py-3 font-black text-sm">
              Try Again
            </button>
            <button onClick={resetToList} className="btn-secondary flex-1 py-3 text-sm">
              Back to Chapters
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ── DIALOGUE SCREENS ──────────────────────────────────────────────────────
  if ((phase === "dialogue" || phase === "preBattle") && chapter) {
    const lines = phase === "dialogue" ? chapter.lines : (chapter.preBattleLines ?? []);
    const line = lines[lineIndex];
    const isLast = lineIndex >= lines.length - 1;
    const hasBoss = !!chapter.boss || (!!chapter.waves && chapter.waves.length > 0);

    return (
      <div className="min-h-screen flex flex-col bg-background">
        <div
          className="flex-1 flex flex-col"
          style={{ background: "linear-gradient(180deg, hsl(220 20% 5%) 0%, hsl(220 25% 8%) 100%)" }}
        >
          <div className="flex-1 flex items-center justify-center p-6">
            <div className="max-w-md w-full space-y-8">
              <div className="text-center">
                <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">{chapter.title}</p>
                {phase === "preBattle" && (
                  <p className="text-xs text-destructive font-bold uppercase tracking-wide animate-pulse">
                    ⚔ Fight Approaching
                  </p>
                )}
              </div>

              <DialogueLine
                speaker={line.speaker}
                text={line.text}
                slotName={slot.name}
                slot={slot}
                fatherName={fatherName}
              />

              <div className="flex justify-between items-center">
                <p className="text-xs text-muted-foreground">{lineIndex + 1} / {lines.length}</p>
                {!isLast ? (
                  <button
                    onClick={phase === "dialogue" ? advanceDialogue : advancePreBattle}
                    className="btn-primary px-6"
                  >
                    Continue →
                  </button>
                ) : hasBoss ? (
                  <button
                    onClick={phase === "dialogue" ? advanceDialogue : advancePreBattle}
                    className="px-6 py-2 rounded-lg font-black text-sm border-2 transition-all"
                    style={{ background: "linear-gradient(135deg, #c0392b, #e74c3c)", borderColor: "#922b21", color: "#fff" }}
                  >
                    ⚔ Begin Fight
                  </button>
                ) : (
                  <button onClick={completeChapter} className="btn-accent px-6 font-black">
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

  // ── CHAPTER LIST ──────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-card border-b border-border px-4 py-2 flex items-center justify-between">
        <button onClick={onExit} className="text-sm text-muted-foreground hover:text-foreground">
          ← Hub
        </button>
        <p className="font-bold">Story Mode</p>
        <button
          onClick={() => {
            const updated = { ...slot, storyCompleted: [], hasBeard: false, isEmperor: false };
            saveSlot(updated);
            onSlotUpdate(updated);
          }}
          className="text-xs text-muted-foreground hover:text-destructive transition-colors"
          title="Reset all story progress"
        >
          Clear Progress
        </button>
      </header>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 max-w-lg mx-auto w-full">
        <div className="card-base">
          <p className="text-sm text-muted-foreground">
            The Invincible story unfolds as you grow stronger. Complete chapters to earn XP, gold, and skill points.
          </p>
        </div>

        {STORY_CHAPTERS.map((ch, chIdx) => {
          const prevCh = chIdx > 0 ? STORY_CHAPTERS[chIdx - 1] : null;
          const prevDone = !prevCh || storyCompleted.includes(prevCh.id);
          const prevGruntsDone = !prevCh?.grunts || prevCh.grunts.every((_, gi) =>
            storyCompleted.includes(`${prevCh.id}_grunt_${gi}`)
          );
          const levelOk = slot.level >= ch.levelReq;
          const locked = !levelOk || !prevDone || !prevGruntsDone;
          const done = storyCompleted.includes(ch.id);
          const hasBoss = !!ch.boss;
          return (
            <div key={ch.id} className="space-y-2">
              {/* ── Chapter card ── */}
              <div
                className={`card-base ${locked ? "opacity-40" : ""}`}
                style={{ borderColor: done ? "#f39c12aa" : undefined }}
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-black text-foreground">{ch.title}</h3>
                  <div className="flex items-center gap-2">
                    {done && <span className="badge-legendary">Completed</span>}
                    {locked && !levelOk && (
                      <span className="text-xs text-muted-foreground">Lv.{ch.levelReq} req</span>
                    )}
                    {locked && levelOk && (
                      <span className="text-xs text-muted-foreground">Complete prior missions</span>
                    )}
                  </div>
                </div>
                {hasBoss && !ch.waves && (
                  <p className="text-xs text-destructive font-semibold mb-1">⚔ Boss: {ch.boss!.isFather ? fatherName : ch.boss!.name}</p>
                )}
                {ch.waves && ch.waves.length > 0 && (
                  <p className="text-xs font-semibold mb-1" style={{ color: "#e74c3c" }}>
                    ⚔ Survival: {ch.waves.length} Waves
                  </p>
                )}
                <p className="text-xs text-muted-foreground mb-3">
                  {Object.entries(ch.reward ?? {}).map(([k, v]) => `+${v} ${k}`).join("  ·  ")}
                </p>
                {!locked && (
                  <button
                    onClick={() => startChapter(ch.id)}
                    className={done ? "btn-secondary w-full" : "btn-primary w-full"}
                  >
                    {done ? "Replay" : "Begin Chapter"}
                  </button>
                )}
              </div>

              {/* ── Grunt sub-missions (shown after chapter is done) ── */}
              {done && ch.grunts && ch.grunts.map((grunt, gi) => {
                const gruntKey = `${ch.id}_grunt_${gi}`;
                const gruntDone = storyCompleted.includes(gruntKey);
                return (
                  <div
                    key={gruntKey}
                    className="card-base ml-4"
                    style={{
                      borderColor: gruntDone ? "#27ae6088" : "#c0392b44",
                      background: "hsl(220 15% 9%)",
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <div style={{ flexShrink: 0 }}>
                        <EnemySprite
                          type={grunt.spriteType as Enemy["type"]}
                          size={52}
                          skinTone={grunt.skinTone}
                          hairTone={grunt.hairTone}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <p className="text-sm font-black text-foreground">{grunt.name}</p>
                          {gruntDone && (
                            <span className="text-xs font-bold" style={{ color: "#27ae60" }}>✓ Done</span>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground">
                          HP {grunt.hp + slot.level * 10} · ATK {grunt.atk + slot.level * 2}
                        </p>
                        <p className="text-xs" style={{ color: "#f39c12" }}>
                          +{grunt.gruntReward?.xp ?? 80} XP · +{grunt.gruntReward?.gold ?? 12}g
                        </p>
                      </div>
                      <button
                        onClick={() => startGruntMission(ch.id, gi)}
                        className={gruntDone ? "btn-secondary text-xs px-3 py-2" : "btn-primary text-xs px-3 py-2"}
                        style={{ flexShrink: 0 }}
                      >
                        {gruntDone ? "Replay" : "Fight"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })}

        {/* ── Combat Missions (always available) ── */}
        <div className="mt-2 mb-1">
          <h2 className="font-black text-base uppercase tracking-widest px-1 mb-2" style={{ color: "#f39c12" }}>
            ⚔ Combat Missions
          </h2>
          <p className="text-xs text-muted-foreground px-1 mb-3">Standalone fights. Always available — no story progress required.</p>
          <div className="space-y-3">
            {PATROL_MISSIONS.map((pm) => {
              const levelOk = slot.level >= pm.levelReq;
              return (
                <div key={pm.id} className="card-base" style={{ borderColor: levelOk ? "#f39c1244" : "#33333388", opacity: levelOk ? 1 : 0.5 }}>
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <h3 className="font-black text-sm text-foreground">{pm.title}</h3>
                      <p className="text-xs text-muted-foreground">Lv.{pm.levelReq} required</p>
                    </div>
                    {!levelOk && <span className="text-xs text-muted-foreground font-semibold">Lv.{pm.levelReq}</span>}
                  </div>
                  {pm.grunts && pm.grunts.map((grunt, gi) => {
                    const gruntKey = `${pm.id}_grunt_${gi}`;
                    const gruntDone = storyCompleted.includes(gruntKey);
                    return (
                      <div key={gruntKey} className="flex items-center gap-3 py-2 border-t border-border/30">
                        <div style={{ flexShrink: 0 }}>
                          <EnemySprite
                            type={grunt.spriteType as Enemy["type"]}
                            size={44}
                            skinTone={grunt.skinTone}
                            hairTone={grunt.hairTone}
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-0.5">
                            <p className="text-sm font-black text-foreground">{grunt.name}</p>
                            {gruntDone && <span className="text-xs font-bold" style={{ color: "#27ae60" }}>✓</span>}
                          </div>
                          <p className="text-xs text-muted-foreground">HP {grunt.hp} · ATK {grunt.atk}</p>
                          <p className="text-xs" style={{ color: "#f39c12" }}>+{grunt.gruntReward?.xp ?? 0} XP · +{grunt.gruntReward?.gold ?? 0}g</p>
                        </div>
                        {levelOk && (
                          <button
                            onClick={() => startGruntMission(pm.id, gi)}
                            className={gruntDone ? "btn-secondary text-xs px-3 py-2" : "btn-primary text-xs px-3 py-2"}
                            style={{ flexShrink: 0 }}
                          >
                            {gruntDone ? "Replay" : "Fight"}
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
