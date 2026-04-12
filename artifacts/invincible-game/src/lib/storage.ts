import type { SaveSlot, Planet } from "@/types/game";
import { xpToNextLevel } from "./gameData";

const STORAGE_KEY = "invincible_saves";
const MAX_SLOTS = 3;

export const DEFAULT_APPEARANCE = {
  hairStyle: "mark" as const,
  hairSides: "none" as const,
  hairColor: "#1a1a2e",
  eyeColor: "#74b9ff",
  bodyType: "standard" as const,
  skinColor: "#e8d5b7",
};

const RACE_PLANET: Record<string, Planet> = {
  Viltrumite: "Viltrum",
  Thraxan: "Thraxa",
  "Half-Viltrumite": "Earth",
};

export function getDefaultSlot(id: number): SaveSlot {
  return {
    id,
    name: "",
    race: null,
    trait: null,
    style: "Basic",
    level: 1,
    xp: 0,
    xpToNext: xpToNextLevel(1),
    baseStats: { strength: 5, defense: 5, speed: 5 },
    trainedStats: { strength: 0, defense: 0, speed: 0 },
    sp: 0,
    unlockedSkills: ["basic_strike"],
    equippedMoves: ["basic_strike"],
    currentMission: "skrawlers",
    currentPlanet: "Earth",
    gold: 0,
    kills: 0,
    raceUnlocked: false,
    appearance: { ...DEFAULT_APPEARANCE },
    autoTrain: false,
    autoTrainPending: { strength: 0, defense: 0, speed: 0 },
    winStreak: 0,
    storyCompleted: [],
    inventory: [],
    equippedItems: {},
    rebirths: 0,
    createdAt: new Date().toISOString(),
    lastSaved: new Date().toISOString(),
  };
}

export function loadAllSlots(): (SaveSlot | null)[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [null, null, null];
    const data = JSON.parse(raw);
    return Array.from({ length: MAX_SLOTS }, (_, i) => {
      const slot = data[i] ?? null;
      if (slot && !slot.appearance) {
        slot.appearance = { ...DEFAULT_APPEARANCE };
      }
      if (slot?.appearance && !slot.appearance.eyeColor) {
        slot.appearance.eyeColor = DEFAULT_APPEARANCE.eyeColor;
      }
      if (slot?.appearance && !slot.appearance.hairSides) {
        slot.appearance.hairSides = DEFAULT_APPEARANCE.hairSides;
      }
      if (slot?.appearance && !slot.appearance.hairStyle) {
        slot.appearance.hairStyle = DEFAULT_APPEARANCE.hairStyle;
      }
      if (slot && !slot.equippedMoves) {
        slot.equippedMoves = slot.unlockedSkills?.slice(0, 1) ?? ["basic_strike"];
      }
      if (slot && slot.autoTrain === undefined) slot.autoTrain = false;
      if (slot && !slot.autoTrainPending) {
        slot.autoTrainPending = { strength: 0, defense: 0, speed: 0 };
      }
      if (slot && slot.winStreak === undefined) slot.winStreak = 0;
      if (slot && !slot.storyCompleted) slot.storyCompleted = [];
      if (slot && slot.rebirths === undefined) slot.rebirths = 0;
      // Migrate planet
      if (slot && !slot.currentPlanet) {
        slot.currentPlanet = slot.race ? (RACE_PLANET[slot.race] ?? "Earth") : "Earth";
      }
      // Migrate inventory / equipment
      if (slot && !slot.inventory) slot.inventory = [];
      if (slot && !slot.equippedItems) slot.equippedItems = {};
      if (slot && (slot.currentMission as string) === "nolans_elite") {
        slot.currentMission = "rognarrs";
      }
      if (slot && (slot.currentMission as string) === "supreme_viltrumites") {
        slot.currentMission = "rognarrs";
      }
      if (slot && (slot.currentPlanet as string) === "Space") {
        slot.currentPlanet = "Thraxa";
      }
      if (slot && slot.unlockedSkills) {
        const removed = ["backbreaker", "ground_pound", "supernova"];
        slot.unlockedSkills = slot.unlockedSkills.filter((s: string) => !removed.includes(s));
        if (slot.equippedMoves) {
          slot.equippedMoves = slot.equippedMoves.filter((s: string) => !removed.includes(s));
          if (slot.equippedMoves.length === 0) slot.equippedMoves = ["basic_strike"];
        }
      }
      if (slot && slot.inventory) {
        const removedItems = ["warlord_cape", "warlord_gauntlet", "hero_suit", "supreme_chestplate"];
        slot.inventory = slot.inventory.filter((id: string) => !removedItems.includes(id));
        if (slot.equippedItems) {
          for (const key of Object.keys(slot.equippedItems)) {
            if (removedItems.includes(slot.equippedItems[key])) {
              delete slot.equippedItems[key];
            }
          }
        }
      }
      if (slot && slot.storyCompleted) {
        const removedChapters = ["ch6", "ch7", "ch8"];
        slot.storyCompleted = slot.storyCompleted.filter((id: string) => !removedChapters.some(c => id.startsWith(c)));
      }
      return slot;
    });
  } catch {
    return [null, null, null];
  }
}

export function saveSlot(slot: SaveSlot): void {
  const slots = loadAllSlots();
  slots[slot.id] = { ...slot, lastSaved: new Date().toISOString() };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(slots));
}

export function wipeSlot(id: number): void {
  const slots = loadAllSlots();
  const existing = slots[id];
  if (existing) {
    const wiped = getDefaultSlot(id);
    wiped.race = existing.race;
    wiped.name = existing.name;
    wiped.appearance = existing.appearance ?? { ...DEFAULT_APPEARANCE };
    wiped.createdAt = existing.createdAt;
    slots[id] = wiped;
  } else {
    slots[id] = null;
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(slots));
}

export function deleteSlot(id: number): void {
  const slots = loadAllSlots();
  slots[id] = null;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(slots));
}

export function addXp(slot: SaveSlot, amount: number): SaveSlot {
  const multiplied = Math.floor(amount * (1 + (slot.rebirths ?? 0) * 0.1));
  let updated = { ...slot, xp: slot.xp + multiplied };
  while (updated.xp >= updated.xpToNext) {
    updated.xp -= updated.xpToNext;
    updated.level += 1;
    updated.xpToNext = xpToNextLevel(updated.level);
    updated.lastLevelAt = Date.now();
    updated.sp += 2;
    if (updated.level >= 20) updated.currentMission = "rognarrs";
    else if (updated.level >= 10) updated.currentMission = "battle_hardened";
    else if (updated.level >= 5)  updated.currentMission = "rogue_viltrumites";
    else                          updated.currentMission = "skrawlers";
  }
  return updated;
}

export function rebirth(slot: SaveSlot): SaveSlot {
  const rebirths = (slot.rebirths ?? 0) + 1;
  const reborn: SaveSlot = {
    ...getDefaultSlot(slot.id),
    name: slot.name,
    race: slot.race,
    trait: slot.trait,
    style: slot.style,
    raceUnlocked: slot.raceUnlocked,
    appearance: slot.appearance,
    currentPlanet: slot.currentPlanet,
    inventory: slot.inventory ?? [],
    equippedItems: slot.equippedItems ?? {},
    fatherName: slot.fatherName,
    hasBeard: slot.hasBeard,
    isEmperor: slot.isEmperor,
    rebirths,
    createdAt: slot.createdAt,
  };
  saveSlot(reborn);
  return reborn;
}
