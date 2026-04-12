import type { RaceData, TraitData, StyleData, SkillData, EnemyTemplate, StoryChapter, LootItem, Planet } from "@/types/game";

export const RACES: RaceData[] = [
  {
    name: "Viltrumite",
    description: "Pure-blooded warriors of the Viltrum Empire. Unmatched in raw strength.",
    bonuses: { strength: 0.14, speed: 0.06 },
    color: "#c0392b",
    lore: "The Viltrumites conquer planets and crush anything in their path.",
  },
  {
    name: "Thraxan",
    description: "Hardy survivors from the planet Thraxa. Built to endure.",
    bonuses: { defense: 0.12, strength: 0.06 },
    color: "#8e44ad",
    lore: "Thraxans age rapidly but are born with thick hides and iron will.",
  },
  {
    name: "Half-Viltrumite",
    description: "Born of two worlds. Balanced power between Viltrumite might and human heart.",
    bonuses: { strength: 0.10, defense: 0.06, speed: 0.06 },
    color: "#2980b9",
    lore: "Half-Viltrumites carry the strength of their heritage without the full burden of empire.",
  },
];

export const TRAITS: TraitData[] = [
  {
    id: "Agile",
    name: "Agile",
    description: "Moves like lightning — strikes before others can react.",
    bonuses: { speed: 0.14 },
    rarity: "Common",
    rarityColor: "#95a5a6",
    weight: 45,
  },
  {
    id: "Valor",
    name: "Valor",
    description: "Fights with unwavering courage, each strike heavier than the last.",
    bonuses: { strength: 0.16 },
    rarity: "Rare",
    rarityColor: "#2980b9",
    weight: 25,
  },
  {
    id: "Durable",
    name: "Durable",
    description: "Takes hits that would shatter others and keeps going.",
    bonuses: { defense: 0.16 },
    rarity: "Rare",
    rarityColor: "#2980b9",
    weight: 25,
  },
  {
    id: "Invincible",
    name: "Invincible",
    description: "Unbreakable. Unstoppable. Born to fight until the last breath.",
    bonuses: { strength: 0.38, defense: 0.35 },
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
    bonuses: { strength: 0.14, defense: -0.06 },
  },
  {
    id: "Balanced",
    name: "Balanced",
    description: "A measured approach with small advantages all around.",
    bonuses: { strength: 0.05, speed: 0.08 },
  },
  {
    id: "WayOfHero",
    name: "Way of Hero",
    description: "The more punishment you take, the harder you hit back. Near-death unlocks hidden power.",
    bonuses: { strength: 0.10 },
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
    description: "A precise blow that weakens the target, reducing their attack. 3-turn cooldown.",
    spCost: 5,
    levelReq: 3,
    damage: 0.6,
    effect: "weaken",
    cooldown: 3,
    unlockable: true,
  },
  {
    id: "iron_fist",
    name: "Iron Fist",
    description: "An evolved strike — hardened punch that tears through defenses. 2-turn cooldown.",
    spCost: 8,
    levelReq: 5,
    damage: 1.4,
    cooldown: 2,
    unlockable: true,
  },
  {
    id: "indomitable_will",
    name: "Indomitable Will",
    description: "Summon your will to fight. Boosts your strength by 40% for 2 turns. 5-turn cooldown.",
    spCost: 8,
    levelReq: 7,
    damage: 0.6,
    effect: "str_boost",
    cooldown: 5,
    unlockable: true,
  },
  {
    id: "viltrumite_strike",
    name: "Viltrumite Strike",
    description: "The ultimate evolution of your fist — devastating Viltrum combat doctrine. 3-turn cooldown.",
    spCost: 10,
    levelReq: 10,
    damage: 1.8,
    cooldown: 3,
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
    baseHp: 220,
    hpPerLevel: 45,
    baseAtk: 58,
    atkPerLevel: 14,
    baseDef: 28,
    defPerLevel: 8,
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
    baseHp: 700,
    hpPerLevel: 90,
    baseAtk: 120,
    atkPerLevel: 25,
    baseDef: 75,
    defPerLevel: 16,
    xpReward: 380,
    goldReward: 75,
  },
  {
    id: "rognarr",
    name: "Rognarr",
    type: "Rognarr",
    spriteColor: "#e67e22",
    minLevel: 20,
    maxLevel: 27,
    baseHp: 950,
    hpPerLevel: 80,
    baseAtk: 95,
    atkPerLevel: 14,
    baseDef: 45,
    defPerLevel: 9,
    xpReward: 480,
    goldReward: 90,
  },
];

export const LOOT_ITEMS: LootItem[] = [
  {
    id: "rognarr_hide",
    name: "Rognarr Hide",
    description: "Tanned Rognarr scales. Boosts speed significantly.",
    statBonus: { speed: 8 },
    equipSlot: "shoulders",
    dropSource: ["rognarr"],
    dropChance: 0.18,
  },
  {
    id: "viltrum_pauldron",
    name: "Viltrum War Pauldron",
    description: "Heavy shoulder armor stripped from a Viltrumite soldier. Adds solid defense.",
    statBonus: { defense: 7 },
    equipSlot: "shoulders",
    dropSource: ["rogue_viltrumite"],
    dropChance: 0.14,
  },
  {
    id: "battle_bracer",
    name: "Battle-Hardened Bracer",
    description: "Gauntlet from a Viltrumite veteran hardened by a thousand battles. Boosts striking power.",
    statBonus: { strength: 9 },
    equipSlot: "shoulders",
    dropSource: ["battle_hardened"],
    dropChance: 0.12,
  },
];

export const PLANET_ENEMIES: Record<Planet, string[]> = {
  Earth:  ["skrawler", "critter"],
  Viltrum: ["rogue_viltrumite", "battle_hardened"],
  Thraxa:  ["rognarr"],
};

export const PLANET_INFO: Record<Planet, { label: string; color: string; emoji: string; desc: string }> = {
  Earth:   { label: "Earth",   color: "#2980b9", emoji: "🌍", desc: "Home planet. Skrawlers and Critters roam here." },
  Viltrum: { label: "Viltrum", color: "#c0392b", emoji: "🔴", desc: "Viltrum Empire homeworld. Rogue soldiers patrol the ruins." },
  Thraxa:  { label: "Thraxa",  color: "#8e44ad", emoji: "🟣", desc: "Dense jungle world. Rognarrs hunt in packs." },
};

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
    grunts: [
      { name: "Viltrumite Recruit", spriteType: "Rogue Viltrumite", hp: 60, atk: 14, def: 6, skinTone: "#f5cba7", hairTone: "#1a1a2e", gruntReward: { xp: 90, gold: 12 } },
      { name: "Viltrumite Guard", spriteType: "Battle-Hardened Viltrumite", hp: 100, atk: 20, def: 10, skinTone: "#c8a882", hairTone: "#2c1810", gruntReward: { xp: 140, gold: 18 } },
    ],
    preBattleLines: [
      { speaker: "NOLAN", text: "Show me everything you've got. Don't disappoint me." },
      { speaker: "YOU", text: "...Let's do this." },
    ],
    boss: {
      name: "Nolan",
      spriteType: "Nolan",
      hp: 320,
      atk: 32,
      def: 18,
      isFather: true,
    },
    reward: { xp: 300, sp: 2, gold: 75 },
  },
  {
    id: "ch2",
    title: "Chapter 2 — Lucan",
    levelReq: 10,
    lines: [
      { speaker: "NOLAN", text: "You don't seem to understand.. Earth isn't yours to conquer." },
      { speaker: "LUCAN", text: "Nolan. You went soft. {HEIR_INSULT}" },
      { speaker: "YOU", text: "Who is this guy?" },
      { speaker: "NOLAN", text: "A Viltrumite general. One of the Empire's enforcers. He's here to make a point." },
      { speaker: "LUCAN", text: "The point being — you're a disgrace. Both of you." },
      { speaker: "YOU", text: "Then let's see you back that up." },
      { speaker: "NOLAN", text: "Stay sharp. I'll cover your back." },
    ],
    grunts: [
      { name: "Lucan's Vanguard", spriteType: "Battle-Hardened Viltrumite", hp: 240, atk: 42, def: 18, skinTone: "#8B5E3C", hairTone: "#1a1a2e", gruntReward: { xp: 220, gold: 35 } },
    ],
    preBattleLines: [
      { speaker: "LUCAN", text: "Two against one? Fine. I've crushed entire planets alone." },
      { speaker: "NOLAN", text: "Don't let him intimidate you. Move!" },
    ],
    boss: {
      name: "Lucan",
      spriteType: "Lucan",
      hp: 2800,
      atk: 110,
      def: 40,
      skinTone: "#8B5E3C",
      allyName: "Nolan",
      allyDamagePerRound: 45,
    },
    reward: { xp: 700, sp: 3, gold: 150 },
  },
  {
    id: "ch3",
    title: "Chapter 3 — Conquest",
    levelReq: 15,
    lines: [
      { speaker: "CONQUEST", text: "Stand ready for my arrival, worm." },
      { speaker: "YOU", text: "Who are you?" },
      { speaker: "CONQUEST", text: "I am Conquest. Sent by the Viltrumite Empire to correct your father's mistakes." },
      { speaker: "YOU", text: "Where is he?" },
      { speaker: "CONQUEST", text: "Occupied. You'll see him when I'm finished here — if there's anything left of you." },
      { speaker: "YOU", text: "I'm not afraid of you." },
      { speaker: "CONQUEST", text: "Good. Fear makes them dull. I've been waiting a very long time for a fight worth having." },
      { speaker: "YOU", text: "Then stop talking." },
      { speaker: "CONQUEST", text: "Ha. There it is." },
    ],
    grunts: [
      { name: "Conquest's Herald", spriteType: "Battle-Hardened Viltrumite", hp: 450, atk: 68, def: 28, skinTone: "#d4a574", hairTone: "#c0392b", gruntReward: { xp: 420, gold: 55 } },
    ],
    preBattleLines: [
      { speaker: "CONQUEST", text: "I've broken planets. Crushed generals. You will be nothing but another name I forget." },
      { speaker: "YOU", text: "I'm Invincible. Let's prove it." },
    ],
    boss: {
      name: "Conquest",
      spriteType: "Conquest",
      hp: 8000,
      atk: 160,
      def: 55,
    },
    reward: { xp: 1500, sp: 5, gold: 400 },
  },
  {
    id: "ch4",
    title: "Chapter 4 — Thragg's Forces",
    levelReq: 20,
    lines: [
      { speaker: "NOLAN", text: "They're here. Thragg's forces. Every last one." },
      { speaker: "YOU", text: "There are too many of them..." },
      { speaker: "ALLEN", text: "Relax. You've got backup this time." },
      { speaker: "TJ", text: "Systems online. All weapons hot." },
      { speaker: "NOLAN", text: "Stay tight. Don't give them a single opening." },
      { speaker: "YOU", text: "Seven of them. We take them one at a time." },
      { speaker: "ALLEN", text: "Been waiting years for a fight like this. Let's go." },
    ],
    preBattleLines: [
      { speaker: "ALLEN", text: "First wave incoming — stay on your feet." },
      { speaker: "YOU", text: "We hold this line. No matter what." },
    ],
    allies: [
      { name: "Allen", spriteType: "Allen", damagePerRound: 35 },
      { name: "Tech Jacket", spriteType: "TechJacket", damagePerRound: 28 },
      { name: "Nolan", spriteType: "Nolan", damagePerRound: 48 },
    ],
    waves: [
      { name: "Thragg's Vanguard",   spriteType: "Nolan's Elite", hp: 260, atk: 55, def: 20, skinTone: "#e8d5c0", hairTone: "#1a1a1a" },
      { name: "Thragg's Soldier",    spriteType: "Nolan's Elite", hp: 300, atk: 62, def: 24, skinTone: "#c8a882", hairTone: "#2c1810" },
      { name: "Thragg's Enforcer",   spriteType: "Nolan's Elite", hp: 350, atk: 70, def: 28, skinTone: "#d4a574", hairTone: "#1a1a2e" },
      { name: "Thragg's Guard",      spriteType: "Nolan's Elite", hp: 400, atk: 78, def: 32, skinTone: "#e0c8a0", hairTone: "#4a3728" },
      { name: "Thragg's Champion",   spriteType: "Nolan's Elite", hp: 460, atk: 86, def: 36, skinTone: "#c09070", hairTone: "#1a1a2e" },
      { name: "Thragg's Elite",      spriteType: "Nolan's Elite", hp: 540, atk: 96, def: 42, skinTone: "#b07850", hairTone: "#2c1810" },
      { name: "Thragg's Warlord",    spriteType: "Nolan's Elite", hp: 650, atk: 110, def: 50, skinTone: "#d4c4b0", hairTone: "#c0392b" },
    ],
    reward: { xp: 2500, sp: 8, gold: 600 },
  },
  {
    id: "ch5",
    title: "Chapter 5 — Thragg",
    levelReq: 25,
    lines: [
      { speaker: "THRAGG", text: "You..", sfx: "you-thor-gow" },
      { speaker: "YOU", text: "I won't let you hurt any of my family EVER AGAIN!" },
      { speaker: "THRAGG", text: "ONE OF US DIES TODAY!", sfx: "one-of-us-dies-today" },
      { speaker: "YOU", text: "I WILL DESTROY YOU." },
    ],
    preBattleLines: [
      { speaker: "THRAGG", text: "You carry his pride. His defiance. Today, both end." },
      { speaker: "YOU", text: "This is over, Thragg. For everyone." },
    ],
    boss: {
      name: "Thragg",
      spriteType: "Thragg",
      hp: 16000,
      atk: 200,
      def: 85,
      skinTone: "#d4c4a0",
      hairTone: "#1a1a1a",
    },
    grunts: [
      { name: "Thragg's Guard", spriteType: "Battle-Hardened Viltrumite", hp: 1600, atk: 155, def: 85, skinTone: "#c8a882", hairTone: "#1a1a2e", gruntReward: { xp: 900, gold: 150 } },
      { name: "Thragg's Elite", spriteType: "Battle-Hardened Viltrumite", hp: 1900, atk: 170, def: 95, skinTone: "#e0c8a0", hairTone: "#2c1810", gruntReward: { xp: 1100, gold: 180 } },
      { name: "Thragg's Warlord", spriteType: "Battle-Hardened Viltrumite", hp: 2200, atk: 188, def: 108, skinTone: "#b07850", hairTone: "#1a1a1a", gruntReward: { xp: 1400, gold: 220 } },
    ],
    reward: { xp: 4000, sp: 12, gold: 1000 },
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
