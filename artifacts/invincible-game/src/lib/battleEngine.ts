import type { SaveSlot, Enemy, EnemyTemplate, Stats, SkillData } from "@/types/game";
import { ENEMIES, RACES, TRAITS, STYLES, SKILLS } from "./gameData";

const VILTRUM_SKINS = ["#f5cba7", "#e8beac", "#d4a574", "#c8956c", "#a0522d", "#f0d5b9", "#c4a882"];
const VILTRUM_HAIR = ["#1a1a2e", "#2c1810", "#6b3a2a", "#d4a017", "#c0392b", "#ecf0f1", "#4a3728"];

function randFrom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

// Max auto-train PENDING points per stat before the player must collect
export function getAutoTrainCap(level: number): number {
  return level * 5;
}

export function getEffectiveStats(slot: SaveSlot): Stats {
  const race = RACES.find((r) => r.name === slot.race);
  const trait = slot.trait ? TRAITS.find((t) => t.id === slot.trait) : null;
  const style = STYLES.find((s) => s.id === slot.style);

  const base = slot.baseStats;
  const trained = slot.trainedStats;
  const raceBon = race?.bonuses ?? {};
  const traitBon = trait?.bonuses ?? {};
  const styleBon = style?.bonuses ?? {};
  const rebirths = slot.rebirths ?? 0;

  // Multiplier scales with level: at level 1 → 1x base, each 5 levels adds another multiplier stack
  const levelScale = 1 + (slot.level - 1) * 0.04; // +4% per level
  // Each rebirth adds +5% all-stat multiplier
  const rebirthMult = 1 + rebirths * 0.05;

  function applyMult(raw: number, stat: "strength" | "defense" | "speed"): number {
    const totalMult =
      (raceBon[stat] ?? 0) + (traitBon[stat] ?? 0) + (styleBon[stat] ?? 0);
    // Negative mult (e.g. Berserker defense penalty) applied separately
    const bonus = Math.floor(raw * totalMult * levelScale);
    return raw + bonus;
  }

  const str = applyMult(base.strength + trained.strength, "strength");
  const def = applyMult(base.defense + trained.defense, "defense");
  const spd = applyMult(base.speed + trained.speed, "speed");

  return {
    strength: Math.max(1, Math.floor(str * rebirthMult)),
    defense:  Math.max(1, Math.floor(def * rebirthMult)),
    speed:    Math.max(1, Math.floor(spd * rebirthMult)),
  };
}

export function getPlayerHp(slot: SaveSlot): number {
  const stats = getEffectiveStats(slot);
  return Math.floor(50 + stats.defense * 5 + slot.level * 8);
}

const SCALED_IDS = ["rogue_viltrumite", "battle_hardened", "rognarr", "supreme_viltrumite"];

export function spawnEnemy(playerLevel: number): Enemy {
  let pool = ENEMIES.filter((e) => playerLevel >= e.minLevel);

  // Tiered progression — higher tiers replace lower enemies
  if (playerLevel >= 30) {
    pool = pool.filter((e) => e.id === "supreme_viltrumite");
  } else if (playerLevel >= 20) {
    pool = pool.filter((e) => e.id === "rognarr");
  } else if (playerLevel >= 10) {
    pool = pool.filter((e) => !["skrawler", "critter"].includes(e.id));
  }

  if (pool.length === 0) pool = [ENEMIES[0]];
  const template = randFrom(pool);
  return buildEnemy(template, playerLevel);
}

export function buildEnemy(template: EnemyTemplate, level: number): Enemy {
  const isScaled = SCALED_IDS.includes(template.id);
  // Scaled enemies scale freely with player level — no max cap
  const effectiveLevel = isScaled
    ? Math.max(template.minLevel, level)
    : Math.max(template.minLevel, Math.min(level, template.maxLevel));

  const lvlFactor = effectiveLevel - template.minLevel;
  const isViltru = ["rogue_viltrumite", "battle_hardened", "supreme_viltrumite"].includes(template.id);
  return {
    id: template.id,
    name: template.name,
    type: template.type,
    spriteColor: template.spriteColor,
    skinTone: isViltru ? randFrom(VILTRUM_SKINS) : undefined,
    hairTone: isViltru ? randFrom(VILTRUM_HAIR) : undefined,
    maxHp: Math.floor(template.baseHp + template.hpPerLevel * lvlFactor),
    hp: Math.floor(template.baseHp + template.hpPerLevel * lvlFactor),
    atk: Math.floor(template.baseAtk + template.atkPerLevel * lvlFactor),
    def: Math.floor(template.baseDef + template.defPerLevel * lvlFactor),
    weakened: 0,
  };
}

export function calcPlayerDamage(slot: SaveSlot, skill: SkillData, enemy: Enemy): { damage: number; crit: boolean } {
  const stats = getEffectiveStats(slot);
  const raw = Math.floor(stats.strength * skill.damage * (1 + slot.level * 0.05));
  const reduced = Math.max(1, raw - Math.max(0, enemy.def - enemy.weakened));
  const crit = Math.random() < 0.12;
  const variance = 0.85 + Math.random() * 0.3;
  const damage = Math.max(1, Math.floor(reduced * variance * (crit ? 1.8 : 1)));
  return { damage, crit };
}

export function calcEnemyDamage(enemy: Enemy, slot: SaveSlot): { damage: number; crit: boolean } {
  const stats = getEffectiveStats(slot);
  const effectiveAtk = Math.max(1, enemy.atk - enemy.weakened);
  const raw = Math.max(1, effectiveAtk - Math.floor(stats.defense * 0.4));
  const crit = Math.random() < 0.08;
  const variance = 0.8 + Math.random() * 0.4;
  const damage = Math.max(1, Math.floor(raw * variance * (crit ? 1.5 : 1)));
  return { damage, crit };
}

export function isFinishable(enemy: Enemy): boolean {
  return enemy.hp <= Math.floor(enemy.maxHp * 0.2);
}

export function getEnemyXpReward(enemyId: string, playerLevel: number): number {
  const template = ENEMIES.find((e) => e.id === enemyId);
  if (!template) return 20;
  return Math.floor(template.xpReward * (1 + playerLevel * 0.05));
}

export function getEnemyGoldReward(enemyId: string, playerLevel: number): number {
  const template = ENEMIES.find((e) => e.id === enemyId);
  if (!template) return 5;
  return Math.floor(template.goldReward * (1 + playerLevel * 0.03));
}

export function getSkillById(id: string): SkillData | undefined {
  return SKILLS.find((s) => s.id === id);
}

export function getAvailableSkills(slot: SaveSlot): SkillData[] {
  const moves = slot.equippedMoves ?? slot.unlockedSkills;
  const seen = new Set<string>();
  return moves
    .filter((id) => !!id && !seen.has(id) && !!seen.add(id))
    .map((id) => SKILLS.find((s) => s.id === id))
    .filter(Boolean) as SkillData[];
}

export function getMoveSlotCount(level: number): number {
  return Math.min(6, level);
}
