export type Race = "Viltrumite" | "Thraxan" | "Half-Viltrumite";
export type TraitId = "Agile" | "Valor" | "Durable" | "Unbreakable" | "Invincible";
export type StyleId = "Basic" | "Berserker" | "Balanced";
export type SkillId =
  | "basic_strike"
  | "chop"
  | "viltrumite_strike"
  | "backbreaker"
  | "iron_fist"
  | "ground_pound"
  | "supernova"
  | "indomitable_will";
export type StatKey = "strength" | "defense" | "speed";
export type Planet = "Earth" | "Viltrum" | "Thraxa" | "Space";
export type EquipSlot = "armor" | "shoulders";

// Primary hair shapes (top of head)
export type HairStyle = "mark" | "slickback" | "buzz" | "spiky" | "swept" | "wavy" | "curly" | "mohawk" | "bald";
// Side/length layer (mixed on top of primary)
export type HairSides = "none" | "short" | "long" | "wavy" | "curly";
export type BodyType = "standard" | "lean" | "bulky";

export interface RaceData {
  name: Race;
  description: string;
  bonuses: Partial<Record<StatKey, number>>;
  color: string;
  lore: string;
}

export interface TraitData {
  id: TraitId;
  name: string;
  description: string;
  bonuses: Partial<Record<StatKey, number>>;
  rarity: "Common" | "Rare" | "Legendary";
  rarityColor: string;
  weight: number;
}

export interface StyleData {
  id: StyleId;
  name: string;
  description: string;
  bonuses: Partial<Record<StatKey, number>>;
}

export interface SkillData {
  id: SkillId;
  name: string;
  description: string;
  spCost: number;
  levelReq: number;
  raceReq?: Race;
  damage: number;
  effect?: "weaken" | "heavy" | "str_boost";
  cooldown?: number;
  unlockable: boolean;
}

export interface Stats {
  strength: number;
  defense: number;
  speed: number;
}

export interface CharacterAppearance {
  hairStyle: HairStyle;
  hairSides: HairSides;
  hairColor: string;
  eyeColor: string;
  bodyType: BodyType;
  skinColor: string;
}

export interface LootItem {
  id: string;
  name: string;
  description: string;
  statBonus: Partial<Stats>;
  equipSlot: EquipSlot;
  raceReq?: Race;
  dropSource: string[];
  dropChance: number;
}

export interface SaveSlot {
  id: number;
  name: string;
  race: Race | null;
  trait: TraitId | null;
  style: StyleId;
  level: number;
  xp: number;
  xpToNext: number;
  baseStats: Stats;
  trainedStats: Stats;
  sp: number;
  unlockedSkills: SkillId[];
  equippedMoves: SkillId[];
  currentMission: MissionTier;
  currentPlanet: Planet;
  gold: number;
  kills: number;
  raceUnlocked: boolean;
  appearance: CharacterAppearance;
  autoTrain: boolean;
  autoTrainPending: { strength: number; defense: number; speed: number };
  winStreak: number;
  storyCompleted: string[];
  inventory: string[];
  equippedItems: Partial<Record<EquipSlot, string>>;
  fatherName?: string;
  hasBeard?: boolean;
  isEmperor?: boolean;
  rebirths?: number;
  autoTrainBurnoutUntil?: number;
  autoTrainBurnoutTriggered?: boolean;
  lastLevelAt?: number;
  createdAt: string;
  lastSaved: string;
}

export type MissionTier = "skrawlers" | "rogue_viltrumites" | "battle_hardened" | "rognarrs" | "supreme_viltrumites";

export interface EnemyTemplate {
  id: string;
  name: string;
  type: "Skrawler" | "Critter" | "Rogue Viltrumite" | "Battle-Hardened Viltrumite" | "Rognarr" | "Supreme Viltrumite" | "Lucan" | "Conquest" | "Allen" | "TechJacket" | "Thragg" | "Viltrum Empire Elite" | "Nolan's Elite";
  spriteColor: string;
  minLevel: number;
  maxLevel: number;
  baseHp: number;
  hpPerLevel: number;
  baseAtk: number;
  atkPerLevel: number;
  baseDef: number;
  defPerLevel: number;
  xpReward: number;
  goldReward: number;
}

export interface Enemy {
  id: string;
  name: string;
  type: EnemyTemplate["type"];
  spriteColor: string;
  skinTone?: string;
  hairTone?: string;
  maxHp: number;
  hp: number;
  atk: number;
  def: number;
  weakened: number;
}

export interface BattleMove {
  skillId: SkillId;
  name: string;
  damage: number;
  effect?: "weaken" | "heavy";
}

export type BattleLogEntry = {
  actor: "player" | "enemy";
  text: string;
  type: "attack" | "effect" | "info" | "finisher" | "death";
};

export interface StoryBoss {
  name: string;
  spriteType: string;
  hp: number;
  atk: number;
  def: number;
  skinTone?: string;
  hairTone?: string;
  isFather?: boolean;
  allyName?: string;
  allyDamagePerRound?: number;
}

export interface StoryAlly {
  name: string;
  spriteType: "Nolan" | "Allen" | "TechJacket";
  damagePerRound: number;
}

export interface WaveConfig {
  name: string;
  spriteType: string;
  hp: number;
  atk: number;
  def: number;
  skinTone?: string;
  hairTone?: string;
  gruntReward?: { xp: number; gold: number };
}

export interface StoryChapter {
  id: string;
  title: string;
  levelReq: number;
  lines?: { speaker: string; text: string }[];
  grunts?: WaveConfig[];
  preBattleLines?: { speaker: string; text: string }[];
  boss?: StoryBoss;
  waves?: WaveConfig[];
  allies?: StoryAlly[];
  reward?: { xp?: number; gold?: number; sp?: number };
  completed?: boolean;
  isPatrol?: boolean;
}
