import type { SaveSlot, Enemy, EnemyTemplate, Stats, SkillData, Planet } from "@/types/game";
import { ENEMIES, RACES, TRAITS, STYLES, SKILLS, LOOT_ITEMS, PLANET_ENEMIES } from "./gameData";

const VILTRUM_SKINS = ["#f5cba7", "#e8beac", "#d4a574", "#c8956c", "#a0522d", "#f0d5b9", "#c4a882"];
const VILTRUM_HAIR = ["#1a1a2e", "#2c1810", "#6b3a2a", "#d4a017", "#c0392b", "#ecf0f1", "#4a3728"];

function randFrom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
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

  const levelScale = 1 + (slot.level - 1) * 0.04;
  const rebirthMult = 1 + rebirths * 0.12;

  function applyMult(raw: number, stat: "strength" | "defense" | "speed"): number {
    const totalMult =
      (raceBon[stat] ?? 0) + (traitBon[stat] ?? 0) + (styleBon[stat] ?? 0);
    const bonus = Math.floor(raw * totalMult * levelScale);
    return raw + bonus;
  }

  const str = applyMult(base.strength + trained.strength, "strength");
  const def = applyMult(base.defense + trained.defense, "defense");
  const spd = applyMult(base.speed + trained.speed, "speed");

  // Equipment bonus (flat stat additions)
  const equipped = slot.equippedItems ?? {};
  let equipStr = 0, equipDef = 0, equipSpd = 0;
  for (const itemId of Object.values(equipped)) {
    if (!itemId) continue;
    const item = LOOT_ITEMS.find((i) => i.id === itemId);
    if (!item) continue;
    equipStr += item.statBonus.strength ?? 0;
    equipDef += item.statBonus.defense ?? 0;
    equipSpd += item.statBonus.speed ?? 0;
  }

  return {
    strength: Math.max(1, Math.floor(str * rebirthMult) + equipStr),
    defense:  Math.max(1, Math.floor(def * rebirthMult) + equipDef),
    speed:    Math.max(1, Math.floor(spd * rebirthMult) + equipSpd),
  };
}

export function getPlayerHp(slot: SaveSlot): number {
  const stats = getEffectiveStats(slot);
  return Math.floor(50 + stats.defense * 5 + slot.level * 8);
}

const SCALED_IDS = ["rogue_viltrumite", "battle_hardened", "rognarr", "supreme_viltrumite"];

export function spawnEnemy(playerLevel: number, planet?: Planet): Enemy {
  let pool = ENEMIES.filter((e) => playerLevel >= e.minLevel);

  if (planet) {
    const planetIds = PLANET_ENEMIES[planet] ?? [];
    const planetPool = pool.filter((e) => planetIds.includes(e.id));
    if (planetPool.length > 0) pool = planetPool;
  } else {
    // Fallback: level-tiered progression
    if (playerLevel >= 30) {
      pool = pool.filter((e) => e.id === "supreme_viltrumite");
    } else if (playerLevel >= 20) {
      pool = pool.filter((e) => e.id === "rognarr");
    } else if (playerLevel >= 10) {
      pool = pool.filter((e) => !["skrawler", "critter"].includes(e.id));
    }
  }

  if (pool.length === 0) pool = [ENEMIES[0]];
  const template = randFrom(pool);
  return buildEnemy(template, playerLevel);
}

export function buildEnemy(template: EnemyTemplate, level: number): Enemy {
  const isScaled = SCALED_IDS.includes(template.id);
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

export function calcPlayerDamage(slot: SaveSlot, skill: SkillData, enemy: Enemy, playerHpPercent = 1.0): { damage: number; crit: boolean } {
  const stats = getEffectiveStats(slot);
  let strMult = 1.0;
  if (slot.style === "WayOfHero") {
    // The lower your HP, the more strength you get (min +10% at full HP, up to +85% near death)
    strMult = 1.0 + 0.10 + (1 - Math.max(0, Math.min(1, playerHpPercent))) * 0.75;
  }
  const raw = Math.floor(stats.strength * strMult * skill.damage * (1 + slot.level * 0.02));
  const reduced = Math.max(1, raw - Math.max(0, enemy.def - enemy.weakened));
  const crit = Math.random() < 0.12;
  const variance = 0.85 + Math.random() * 0.3;
  const damage = Math.max(1, Math.floor(reduced * variance * (crit ? 1.8 : 1)));
  return { damage, crit };
}

export function calcEnemyDamage(enemy: Enemy, slot: SaveSlot): { damage: number; crit: boolean } {
  const stats = getEffectiveStats(slot);
  const effectiveAtk = Math.max(1, enemy.atk - enemy.weakened);
  const raw = Math.max(1, effectiveAtk - Math.floor(stats.defense * 0.25));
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

export function rollLootDrops(enemyId: string, slot: SaveSlot): string[] {
  const drops: string[] = [];
  for (const item of LOOT_ITEMS) {
    if (!item.dropSource.includes(enemyId)) continue;
    if (item.raceReq && item.raceReq !== slot.race) continue;
    if ((slot.inventory ?? []).includes(item.id)) continue;
    if (Math.random() < item.dropChance) drops.push(item.id);
  }
  return drops;
}
