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
  const trained = slot.trainedStats; // No ceiling — all trained points count
  const raceBon = race?.bonuses ?? {};
  const traitBon = trait?.bonuses ?? {};
  const styleBon = style?.bonuses ?? {};

  return {
    strength:
      base.strength + trained.strength +
      (raceBon.strength ?? 0) + (traitBon.strength ?? 0) + (styleBon.strength ?? 0),
    defense:
      base.defense + trained.defense +
      (raceBon.defense ?? 0) + (traitBon.defense ?? 0) + (styleBon.defense ?? 0),
    speed:
      base.speed + trained.speed +
      (raceBon.speed ?? 0) + (traitBon.speed ?? 0) + (styleBon.speed ?? 0),
  };
}

export function getPlayerHp(slot: SaveSlot): number {
  const stats = getEffectiveStats(slot);
  return Math.floor(50 + stats.defense * 5 + slot.level * 8);
}

const VILTRUMITE_IDS = ["rogue_viltrumite", "battle_hardened", "nolans_elite"];

export function spawnEnemy(playerLevel: number): Enemy {
  let pool = ENEMIES.filter((e) => playerLevel >= e.minLevel);

  // Tiered progression — higher tiers replace lower enemies
  if (playerLevel >= 20) {
    // Nolan's Elite zone: remove Skrawler, Critter, Rogue Viltrumite
    pool = pool.filter((e) => !["skrawler", "critter", "rogue_viltrumite"].includes(e.id));
  } else if (playerLevel >= 10) {
    // Battle-Hardened zone: remove Skrawler and Critter
    pool = pool.filter((e) => !["skrawler", "critter"].includes(e.id));
  }

  if (pool.length === 0) pool = [ENEMIES[0]];
  const template = randFrom(pool);
  return buildEnemy(template, playerLevel);
}

export function buildEnemy(template: EnemyTemplate, level: number): Enemy {
  const isViltrumite = VILTRUMITE_IDS.includes(template.id);
  // Viltrumites scale freely with player level — no max cap
  const effectiveLevel = isViltrumite
    ? Math.max(template.minLevel, level)
    : Math.max(template.minLevel, Math.min(level, template.maxLevel));

  const lvlFactor = effectiveLevel - template.minLevel;
  return {
    id: template.id,
    name: template.name,
    type: template.type,
    spriteColor: template.spriteColor,
    skinTone: isViltrumite ? randFrom(VILTRUM_SKINS) : undefined,
    hairTone: isViltrumite ? randFrom(VILTRUM_HAIR) : undefined,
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
