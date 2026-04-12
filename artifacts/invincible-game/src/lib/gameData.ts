import type { RaceData, TraitData, StyleData, SkillData, EnemyTemplate, StoryChapter } from "@/types/game";

export const RACES: RaceData[] = [
  {
    name: "Viltrumite",
    description: "Pure-blooded warriors of the Viltrum Empire. Unmatched in raw strength.",
    bonuses: { strength: 4, speed: 2 },
    color: "#c0392b",
    lore: "The Viltrumites conquer planets and crush anything in their path.",
  },
  {
    name: "Thraxan",
    description: "Hardy survivors from the planet Thraxa. Built to endure.",
    bonuses: { defense: 3, strength: 2 },
    color: "#8e44ad",
    lore: "Thraxans age rapidly but are born with thick hides and iron will.",
  },
  {
    name: "Half-Viltrumite",
    description: "Born of two worlds. Balanced power between Viltrumite might and human heart.",
    bonuses: { strength: 3, defense: 2, speed: 2 },
    color: "#2980b9",
    lore: "Half-Viltrumites carry the strength of their heritage without the full burden of empire.",
  },
];

export const TRAITS: TraitData[] = [
  {
    id: "Agile",
    name: "Agile",
    description: "Moves like lightning — strikes before others can react.",
    bonuses: { speed: 4 },
    rarity: "Common",
    rarityColor: "#95a5a6",
    weight: 45,
  },
  {
    id: "Valor",
    name: "Valor",
    description: "Fights with unwavering courage, each strike heavier than the last.",
    bonuses: { strength: 5 },
    rarity: "Rare",
    rarityColor: "#2980b9",
    weight: 25,
  },
  {
    id: "Durable",
    name: "Durable",
    description: "Takes hits that would shatter others and keeps going.",
    bonuses: { defense: 5 },
    rarity: "Rare",
    rarityColor: "#2980b9",
    weight: 25,
  },
  {
    id: "Invincible",
    name: "Invincible",
    description: "A fortress in battle — strength and fortitude beyond measure.",
    bonuses: { strength: 7, defense: 8 },
    rarity: "Legendary",
    rarityColor: "#f39c12",
    weight: 5,
  },
];

export const STYLES: StyleData[] = [
  {
    id: "Basic",
    name: "Basic",
    description: "No special modifiers. Clean, simple fighting form.",
    bonuses: {},
  },
  {
    id: "Berserker",
    name: "Berserker",
    description: "Wild, devastating strikes — at the cost of taking more hits.",
    bonuses: { strength: 4, defense: -2 },
  },
  {
    id: "Balanced",
    name: "Balanced",
    description: "A measured approach with small advantages all around.",
    bonuses: { strength: 1, speed: 2 },
  },
];

export const SKILLS: SkillData[] = [
  {
    id: "basic_strike",
    name: "Basic Strike",
    description: "A straightforward punch. Gets the job done.",
    spCost: 0,
    levelReq: 1,
    damage: 1.0,
    unlockable: false,
  },
  {
    id: "chop",
    name: "Chop",
    description: "A precise blow that weakens the target, reducing their attack.",
    spCost: 5,
    levelReq: 3,
    damage: 0.6,
    effect: "weaken",
    unlockable: true,
  },
  {
    id: "viltrumite_strike",
    name: "Viltrumite Strike",
    description: "A devastating blow drawn from Viltrum combat doctrine.",
    spCost: 10,
    levelReq: 10,
    damage: 1.8,
    unlockable: true,
  },
  {
    id: "backbreaker",
    name: "Backbreaker",
    description: "A bone-shattering move that leaves enemies broken.",
    spCost: 15,
    levelReq: 15,
    damage: 2.5,
    effect: "heavy",
    unlockable: true,
  },
];

export const ENEMIES: EnemyTemplate[] = [
  {
    id: "skrawler",
    name: "Skrawler",
    type: "Skrawler",
    spriteColor: "#e67e22",
    minLevel: 1,
    maxLevel: 5,
    baseHp: 18,
    hpPerLevel: 6,
    baseAtk: 3,
    atkPerLevel: 1.2,
    baseDef: 1,
    defPerLevel: 0.5,
    xpReward: 25,
    goldReward: 5,
  },
  {
    id: "critter",
    name: "Critter",
    type: "Critter",
    spriteColor: "#27ae60",
    minLevel: 1,
    maxLevel: 5,
    baseHp: 12,
    hpPerLevel: 4,
    baseAtk: 4,
    atkPerLevel: 1.5,
    baseDef: 0,
    defPerLevel: 0.3,
    xpReward: 20,
    goldReward: 4,
  },
  {
    id: "rogue_viltrumite",
    name: "Rogue Viltrumite",
    type: "Rogue Viltrumite",
    spriteColor: "#c0392b",
    minLevel: 5,
    maxLevel: 10,
    baseHp: 110,
    hpPerLevel: 28,
    baseAtk: 20,
    atkPerLevel: 4.5,
    baseDef: 18,
    defPerLevel: 5,
    xpReward: 140,
    goldReward: 28,
  },
  {
    id: "battle_hardened",
    name: "Battle-Hardened Viltrumite",
    type: "Battle-Hardened Viltrumite",
    spriteColor: "#8e44ad",
    minLevel: 10,
    maxLevel: 20,
    baseHp: 400,
    hpPerLevel: 60,
    baseAtk: 55,
    atkPerLevel: 10,
    baseDef: 55,
    defPerLevel: 12,
    xpReward: 380,
    goldReward: 75,
  },
  {
    id: "nolans_elite",
    name: "Nolan's Elite",
    type: "Nolan's Elite",
    spriteColor: "#2c3e50",
    minLevel: 20,
    maxLevel: 999,
    baseHp: 2800,
    hpPerLevel: 180,
    baseAtk: 280,
    atkPerLevel: 22,
    baseDef: 90,
    defPerLevel: 14,
    xpReward: 1500,
    goldReward: 300,
  },
];

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: "ch1",
    title: "Chapter 1 — Fight Your Father",
    levelReq: 5,
    lines: [
      { speaker: "NOLAN", text: "You've grown stronger. I've noticed." },
      { speaker: "YOU", text: "I've been training. Every day." },
      { speaker: "NOLAN", text: "Good. But strength alone won't save you. Come. Show me what you've learned." },
      { speaker: "YOU", text: "Are you serious? You want to fight... me?" },
      { speaker: "NOLAN", text: "You're Viltrumite. Or close enough. This is how we train. This is how we grow." },
      { speaker: "YOU", text: "Fine. Don't hold back." },
      { speaker: "NOLAN", text: "I never do." },
    ],
    preBattleLines: [
      { speaker: "NOLAN", text: "Show me everything you've got. Don't disappoint me." },
      { speaker: "YOU", text: "...Let's do this." },
    ],
    boss: {
      name: "Nolan",
      spriteType: "Nolan",
      hp: 160,
      atk: 16,
      def: 10,
      isFather: true,
    },
    reward: { xp: 300, sp: 2, gold: 75 },
  },
  {
    id: "ch2",
    title: "Chapter 2 — Lucan",
    levelReq: 10,
    lines: [
      { speaker: "NOLAN", text: "Lucan. I didn't expect to see you here." },
      { speaker: "LUCAN", text: "Nolan. You went soft. Raising a half-blood as your heir — the Empire won't stand for it." },
      { speaker: "YOU", text: "Who is this guy?" },
      { speaker: "NOLAN", text: "A Viltrumite general. One of the Empire's enforcers. He's here to make a point." },
      { speaker: "LUCAN", text: "The point being — you're a disgrace. Both of you." },
      { speaker: "YOU", text: "Then let's see you back that up." },
      { speaker: "NOLAN", text: "Stay sharp. I'll cover your back." },
    ],
    preBattleLines: [
      { speaker: "LUCAN", text: "Two against one? Fine. I've crushed entire planets alone." },
      { speaker: "NOLAN", text: "Don't let him intimidate you. Move!" },
    ],
    boss: {
      name: "Lucan",
      spriteType: "Lucan",
      hp: 280,
      atk: 24,
      def: 12,
      skinTone: "#e0c9a6",
      hairTone: "#d4a017",
      allyName: "Nolan",
      allyDamagePerRound: 18,
    },
    reward: { xp: 700, sp: 3, gold: 150 },
  },
  {
    id: "ch3",
    title: "Chapter 3 — Conquest",
    levelReq: 15,
    lines: [
      { speaker: "CONQUEST", text: "So. You're the one they call Invincible." },
      { speaker: "YOU", text: "And you are?" },
      { speaker: "CONQUEST", text: "Conquest. I've toppled civilizations. I've broken Viltrumites stronger than Nolan himself." },
      { speaker: "YOU", text: "Where's my father?" },
      { speaker: "CONQUEST", text: "Busy. Dying, probably. You're on your own, child." },
      { speaker: "YOU", text: "Then I'll take you down alone." },
      { speaker: "CONQUEST", text: "Ha. I've been waiting centuries for a fight worth having. Don't bore me." },
    ],
    preBattleLines: [
      { speaker: "CONQUEST", text: "You remind me of every hero I've ever killed. Let's see if you break the same." },
      { speaker: "YOU", text: "I'm not like anyone you've faced. Come on." },
    ],
    boss: {
      name: "Conquest",
      spriteType: "Conquest",
      hp: 550,
      atk: 42,
      def: 22,
    },
    reward: { xp: 1500, sp: 5, gold: 400 },
  },
];

export function rollTrait(): TraitData {
  const total = TRAITS.reduce((s, t) => s + t.weight, 0);
  let roll = Math.random() * total;
  for (const t of TRAITS) {
    roll -= t.weight;
    if (roll <= 0) return t;
  }
  return TRAITS[0];
}

export function rollRace(): RaceData {
  return RACES[Math.floor(Math.random() * RACES.length)];
}

export function rollStyle(): StyleData {
  return STYLES[Math.floor(Math.random() * STYLES.length)];
}

export function xpToNextLevel(level: number): number {
  return Math.floor(100 * Math.pow(level, 1.5));
}
