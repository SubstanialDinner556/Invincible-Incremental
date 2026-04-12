import { useState } from "react";
import { saveSlot, rebirth } from "@/lib/storage";
import { getEffectiveStats, getPlayerHp, getMoveSlotCount } from "@/lib/battleEngine";
import { RACES, TRAITS, STYLES, SKILLS, LOOT_ITEMS, PLANET_INFO, rollTrait, rollRace, rollStyle } from "@/lib/gameData";
import { PlayerAvatar } from "@/components/EnemySprite";
import { StatBar } from "@/components/StatBar";
import type { SaveSlot, HairStyle, HairSides, BodyType, CharacterAppearance, SkillId, Planet, EquipSlot } from "@/types/game";

function GearIcon({ itemId }: { itemId: string }) {
  const icons: Record<string, JSX.Element> = {
    rognarr_hide: (
      /* Scale-hide texture — overlapping scale rows */
      <svg width="22" height="22" viewBox="0 0 16 16" style={{ imageRendering: "pixelated" }}>
        <rect x="0" y="0" width="16" height="16" fill="#5c2000"/>
        <rect x="2" y="1" width="5" height="4" rx="1" fill="#8c3810"/>
        <rect x="9" y="1" width="5" height="4" rx="1" fill="#8c3810"/>
        <rect x="0" y="4" width="4" height="4" rx="1" fill="#7a2a08"/>
        <rect x="6" y="4" width="5" height="4" rx="1" fill="#7a2a08"/>
        <rect x="12" y="4" width="4" height="4" rx="1" fill="#7a2a08"/>
        <rect x="2" y="8" width="5" height="4" rx="1" fill="#8c3810"/>
        <rect x="9" y="8" width="5" height="4" rx="1" fill="#8c3810"/>
        <rect x="0" y="12" width="4" height="4" rx="1" fill="#7a2a08"/>
        <rect x="6" y="12" width="5" height="4" rx="1" fill="#7a2a08"/>
        <rect x="12" y="12" width="4" height="4" rx="1" fill="#7a2a08"/>
        <rect x="4" y="1" width="2" height="3" fill="#ff7700" opacity="0.4"/>
        <rect x="11" y="1" width="2" height="3" fill="#ff7700" opacity="0.4"/>
      </svg>
    ),
    hero_suit: (
      /* Blue/green Invincible suit with yellow "I" bolt */
      <svg width="22" height="22" viewBox="0 0 16 16" style={{ imageRendering: "pixelated" }}>
        <rect x="3" y="2" width="10" height="13" fill="#1a6b3a"/>
        <rect x="3" y="2" width="10" height="2"  fill="#2ecc71"/>
        <rect x="3" y="2" width="2"  height="13" fill="#1a5a30"/>
        <rect x="11" y="2" width="2"  height="13" fill="#1a5a30"/>
        {/* Yellow "I" bolt mark */}
        <rect x="6" y="5" width="4"  height="1"  fill="#f1c40f"/>
        <rect x="7" y="6" width="2"  height="4"  fill="#f1c40f"/>
        <rect x="6" y="10" width="4" height="1"  fill="#f1c40f"/>
        <rect x="5" y="14" width="6" height="1"  fill="#2ecc71"/>
      </svg>
    ),
    viltrum_pauldron: (
      /* Red shoulder armor with gold spike and Viltrum crest */
      <svg width="22" height="22" viewBox="0 0 16 16" style={{ imageRendering: "pixelated" }}>
        <rect x="1" y="5" width="6" height="9" fill="#8b0000"/>
        <rect x="9" y="5" width="6" height="9" fill="#8b0000"/>
        <rect x="1" y="5" width="6" height="2" fill="#c0392b"/>
        <rect x="9" y="5" width="6" height="2" fill="#c0392b"/>
        <rect x="6" y="6" width="4" height="7" fill="#6a0000"/>
        <rect x="3" y="2" width="3" height="4" fill="#c0392b"/>
        <rect x="10" y="2" width="3" height="4" fill="#c0392b"/>
        <rect x="4" y="0" width="1" height="3" fill="#d4af37"/>
        <rect x="11" y="0" width="1" height="3" fill="#d4af37"/>
        <rect x="7" y="8" width="2" height="3" fill="#d4af37"/>
      </svg>
    ),
    battle_bracer: (
      /* Armored forearm bracer with knuckle spikes */
      <svg width="22" height="22" viewBox="0 0 16 16" style={{ imageRendering: "pixelated" }}>
        <rect x="3" y="4" width="10" height="10" fill="#4a0070"/>
        <rect x="3" y="4" width="10" height="2"  fill="#9b59b6"/>
        <rect x="3" y="12" width="10" height="2" fill="#9b59b6"/>
        <rect x="3" y="6" width="1"  height="6"  fill="#6c3483"/>
        <rect x="12" y="6" width="1" height="6"  fill="#6c3483"/>
        {/* Knuckle spikes */}
        <rect x="4" y="1" width="2"  height="4"  fill="#d4af37"/>
        <rect x="7" y="0" width="2"  height="5"  fill="#d4af37"/>
        <rect x="10" y="1" width="2" height="4"  fill="#d4af37"/>
        <rect x="5" y="8" width="6"  height="2"  fill="#c8a0e0"/>
      </svg>
    ),
    warlord_cape: (
      /* Dark crimson military cape with gold clasp and rank stripe */
      <svg width="22" height="22" viewBox="0 0 16 16" style={{ imageRendering: "pixelated" }}>
        <rect x="4" y="0" width="8" height="3" fill="#7b0000"/>
        <rect x="3" y="3" width="10" height="12" fill="#a00000"/>
        <rect x="3" y="3" width="10" height="2"  fill="#c0392b"/>
        {/* Left shadow panel */}
        <rect x="3" y="5" width="3" height="10" fill="#6a0000"/>
        <rect x="10" y="5" width="3" height="10" fill="#6a0000"/>
        {/* Gold shoulder clasp */}
        <rect x="5" y="1" width="6" height="2"  fill="#d4af37"/>
        <rect x="6" y="0" width="4" height="1"  fill="#d4af37"/>
        {/* Gold vertical stripe */}
        <rect x="7" y="5" width="2" height="10" fill="#d4af37" opacity="0.7"/>
      </svg>
    ),
    warlord_gauntlet: (
      /* Spiked metal combat gauntlet — finger segments + spikes on knuckles */
      <svg width="22" height="22" viewBox="0 0 16 16" style={{ imageRendering: "pixelated" }}>
        {/* Gauntlet back plate */}
        <rect x="3" y="5" width="10" height="9" fill="#8c4500"/>
        <rect x="3" y="5" width="10" height="2" fill="#c06000"/>
        <rect x="3" y="12" width="10" height="2" fill="#5a2800"/>
        {/* Fingers */}
        <rect x="3"  y="2" width="2" height="4" fill="#a05010"/>
        <rect x="6"  y="1" width="2" height="5" fill="#a05010"/>
        <rect x="9"  y="2" width="2" height="4" fill="#a05010"/>
        <rect x="12" y="3" width="2" height="3" fill="#a05010"/>
        {/* Knuckle spikes */}
        <rect x="4"  y="4" width="1" height="3" fill="#d4af37"/>
        <rect x="7"  y="3" width="1" height="4" fill="#d4af37"/>
        <rect x="10" y="4" width="1" height="3" fill="#d4af37"/>
        {/* Wrist plate */}
        <rect x="2" y="12" width="12" height="3" fill="#6a3000"/>
        <rect x="4" y="12" width="8"  height="1" fill="#d4af37"/>
      </svg>
    ),
    supreme_chestplate: (
      /* Deep-space black chestplate with gold Viltrum circle emblem */
      <svg width="22" height="22" viewBox="0 0 16 16" style={{ imageRendering: "pixelated" }}>
        <rect x="2" y="2" width="12" height="13" fill="#0b0b18"/>
        <rect x="2" y="2" width="12" height="2"  fill="#18183a"/>
        <rect x="2" y="2" width="1"  height="13" fill="#18183a"/>
        <rect x="13" y="2" width="1" height="13" fill="#18183a"/>
        {/* Pauldron clips */}
        <rect x="1" y="3" width="2"  height="5"  fill="#0b0b18"/>
        <rect x="13" y="3" width="2" height="5"  fill="#0b0b18"/>
        <rect x="1" y="3" width="2"  height="1"  fill="#d4af37"/>
        <rect x="13" y="3" width="2" height="1"  fill="#d4af37"/>
        {/* Gold Viltrum circle */}
        <rect x="6"  y="4"  width="4" height="1" fill="#d4af37"/>
        <rect x="5"  y="5"  width="6" height="1" fill="#d4af37"/>
        <rect x="4"  y="6"  width="8" height="1" fill="#d4af37"/>
        <rect x="4"  y="7"  width="8" height="1" fill="#a07c1a"/>
        <rect x="4"  y="8"  width="8" height="1" fill="#d4af37"/>
        <rect x="5"  y="9"  width="6" height="1" fill="#d4af37"/>
        <rect x="6"  y="10" width="4" height="1" fill="#d4af37"/>
        {/* Center vertical seam */}
        <rect x="7"  y="4"  width="2" height="7" fill="#0b0b18"/>
        {/* Bottom trim */}
        <rect x="3"  y="14" width="10" height="1" fill="#d4af37"/>
      </svg>
    ),
  };
  const icon = icons[itemId];
  if (!icon) {
    return (
      <svg width="22" height="22" viewBox="0 0 16 16" style={{ imageRendering: "pixelated" }}>
        <rect x="2" y="2" width="12" height="12" rx="2" fill="#374151"/>
        <rect x="6" y="5" width="4" height="4" fill="#6b7280"/>
      </svg>
    );
  }
  return icon;
}

const HAIR_TOPS: { id: HairStyle; label: string }[] = [
  { id: "mark",      label: "Mark" },
  { id: "slickback", label: "Slick Back" },
  { id: "buzz",      label: "Buzz" },
  { id: "spiky",     label: "Spiky" },
  { id: "swept",     label: "Swept" },
  { id: "wavy",      label: "Wavy" },
  { id: "curly",     label: "Curly" },
  { id: "mohawk",    label: "Mohawk" },
  { id: "bald",      label: "Bald" },
];

const HAIR_SIDES_OPT: { id: HairSides; label: string }[] = [
  { id: "none",  label: "None" },
  { id: "short", label: "Short" },
  { id: "long",  label: "Long" },
  { id: "wavy",  label: "Wavy" },
  { id: "curly", label: "Curly" },
];

const HAIR_COLORS = [
  { hex: "#1a1a2e", label: "Black" },
  { hex: "#4a3728", label: "Dark Brown" },
  { hex: "#6b3a2a", label: "Brown" },
  { hex: "#8b4513", label: "Auburn" },
  { hex: "#d4a017", label: "Blonde" },
  { hex: "#c0392b", label: "Red" },
  { hex: "#ecf0f1", label: "White" },
  { hex: "#7f8c8d", label: "Grey" },
  { hex: "#1e5799", label: "Blue" },
  { hex: "#2e8b57", label: "Green" },
  { hex: "#6a0572", label: "Purple" },
];

const EYE_COLORS = [
  { hex: "#74b9ff", label: "Blue" },
  { hex: "#2ecc71", label: "Green" },
  { hex: "#8e7046", label: "Hazel" },
  { hex: "#6b4226", label: "Brown" },
  { hex: "#7f8c8d", label: "Grey" },
  { hex: "#e74c3c", label: "Red" },
  { hex: "#9b59b6", label: "Purple" },
  { hex: "#f39c12", label: "Amber" },
];

const SKIN_TONES = [
  { hex: "#f5cba7", label: "Fair" },
  { hex: "#e8d5b7", label: "Light" },
  { hex: "#d4a574", label: "Medium" },
  { hex: "#c8956c", label: "Tan" },
  { hex: "#a0522d", label: "Brown" },
  { hex: "#7b3f00", label: "Dark" },
];

const BODY_TYPES: { id: BodyType; label: string }[] = [
  { id: "standard", label: "Standard" },
  { id: "lean", label: "Lean" },
  { id: "bulky", label: "Bulky" },
];

interface HubProps {
  slot: SaveSlot;
  onSlotUpdate: (slot: SaveSlot) => void;
  onBattle: () => void;
  onTrain: () => void;
  onSkillTree: () => void;
  onStory: () => void;
  onBack: () => void;
}

export function Hub({ slot, onSlotUpdate, onBattle, onTrain, onSkillTree, onStory, onBack }: HubProps) {
  const [showRaceSpin, setShowRaceSpin] = useState(false);
  const [showTraitRoll, setShowTraitRoll] = useState(false);
  const [showStyleRoll, setShowStyleRoll] = useState(false);
  const [showCustomize, setShowCustomize] = useState(false);
  const [activeTab, setActiveTab] = useState<"overview" | "character" | "moves" | "world" | "gear">("overview");
  const [pickerSlot, setPickerSlot] = useState<number | null>(null);
  const [showRebirthConfirm, setShowRebirthConfirm] = useState(false);

  const stats = getEffectiveStats(slot);
  const maxHp = getPlayerHp(slot);
  const race = RACES.find((r) => r.name === slot.race);
  const trait = TRAITS.find((t) => t.id === slot.trait);
  const style = STYLES.find((s) => s.id === slot.style);

  const missionLabel: Record<string, string> = {
    skrawlers: "Hunt Skrawlers & Critters",
    rogue_viltrumites: "Defeat Rogue Viltrumites",
    battle_hardened: "Take Down Battle-Hardened Viltrumites",
    rognarrs: "Fight Rognarrs",
    supreme_viltrumites: "Engage Supreme Viltrumites",
  };

  const missionColor: Record<string, string> = {
    skrawlers: "#e67e22",
    rogue_viltrumites: "#c0392b",
    battle_hardened: "#8e44ad",
    rognarrs: "#d35400",
    supreme_viltrumites: "#d4af37",
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-card border-b border-border px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="text-muted-foreground hover:text-foreground text-sm">← Slots</button>
          <div className="w-px h-4 bg-border" />
          <div className="flex items-center gap-2">
            <div style={{ filter: `drop-shadow(0 0 6px ${race?.color ?? "#888"}88)` }}>
              <PlayerAvatar size={32} race={slot.race ?? undefined}
                hairStyle={slot.appearance?.hairStyle}
                hairSides={slot.appearance?.hairSides}
                hairColor={slot.appearance?.hairColor}
                eyeColor={slot.appearance?.eyeColor}
                bodyType={slot.appearance?.bodyType}
                skinColor={slot.appearance?.skinColor}
                beard={slot.hasBeard}
                isEmperor={slot.isEmperor}
                equippedItems={slot.equippedItems}
              />
            </div>
            <div>
              <p className="font-bold text-sm leading-none flex items-center gap-1">
                {slot.name}
                {slot.isEmperor && <span title="Emperor" style={{ color: "#d4af37", fontSize: "10px" }}>♛</span>}
                {(slot.rebirths ?? 0) > 0 && <span title={`${slot.rebirths} Rebirths`} style={{ color: "#9b59b6", fontSize: "10px" }}>✦×{slot.rebirths}</span>}
              </p>
              <p className="text-xs leading-none mt-0.5" style={{ color: race?.color ?? "#888" }}>
                {slot.race ?? "No Race"} · Lv.{slot.level}
              </p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4 text-sm">
          <span className="text-accent font-bold">{slot.gold}g</span>
          <span className="text-muted-foreground">{slot.sp} SP</span>
          <span className="text-muted-foreground text-xs">{slot.kills} kills</span>
          {(slot.winStreak ?? 0) > 1 && (
            <span className="text-xs font-bold text-orange-400">🔥×{slot.winStreak}</span>
          )}
        </div>
      </header>

      <div className="flex border-b border-border overflow-x-auto">
        {([
          { key: "overview", label: "Home" },
          { key: "character", label: "Stats" },
          { key: "moves", label: "Moves" },
          { key: "world", label: "World" },
          { key: "gear", label: "Gear" + ((slot.inventory?.length ?? 0) > 0 ? ` (${slot.inventory.length})` : "") },
        ] as const).map((tab) => (
          <button key={tab.key} onClick={() => setActiveTab(tab.key as typeof activeTab)}
            className={`flex-1 py-2.5 text-xs font-semibold whitespace-nowrap px-2 transition-colors ${
              activeTab === tab.key ? "border-b-2 border-primary text-primary" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 max-w-lg mx-auto w-full">
        {activeTab === "overview" && (
          <>
            <div className="card-base space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-foreground">Status</h3>
                <span className="text-xs text-muted-foreground">{slot.xp} / {slot.xpToNext} XP</span>
              </div>
              <StatBar label="Health" current={maxHp} max={maxHp} color="hp" />
              <StatBar label="Experience" current={slot.xp} max={slot.xpToNext} color="xp" />
            </div>

            <div className="card-base">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: missionColor[slot.currentMission] ?? "#888" }} />
                  <h3 className="font-bold text-foreground text-sm">Current Location</h3>
                </div>
                <span className="text-xs font-bold" style={{ color: PLANET_INFO[slot.currentPlanet ?? "Earth"].color }}>
                  {PLANET_INFO[slot.currentPlanet ?? "Earth"].emoji} {PLANET_INFO[slot.currentPlanet ?? "Earth"].label}
                </span>
              </div>
              <p className="font-semibold text-base" style={{ color: missionColor[slot.currentMission] }}>{missionLabel[slot.currentMission] ?? slot.currentMission}</p>
              <p className="text-xs text-muted-foreground mt-1">
                {slot.currentMission === "skrawlers" && "Level 1–5 zone"}
                {slot.currentMission === "rogue_viltrumites" && "Level 5–10 zone"}
                {slot.currentMission === "battle_hardened" && "Level 10–20 zone"}
                {slot.currentMission === "rognarrs" && "Level 20–30 zone"}
                {slot.currentMission === "supreme_viltrumites" && "Level 30+ zone"}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <StatBlock label="Strength" value={stats.strength} />
              <StatBlock label="Defense" value={stats.defense} />
              <StatBlock label="Speed" value={stats.speed} />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button onClick={onBattle} className="btn-primary py-4 text-base font-black glow-primary">
                ⚔ FIGHT
              </button>
              <button onClick={onTrain} className="btn-accent py-4 text-base font-black">
                ◈ TRAIN
              </button>
              {slot.level >= 3 && (
                <button onClick={onSkillTree} className="btn-secondary py-3 text-sm font-semibold col-span-2">
                  Skill Tree {slot.sp > 0 && <span className="ml-1 text-accent">({slot.sp} SP)</span>}
                </button>
              )}
              {slot.level >= 5 && (
                <button onClick={onStory} className="btn-secondary py-3 text-sm font-semibold col-span-2">
                  Story Mode
                </button>
              )}
            </div>

            {/* Rebirth Section */}
            {slot.level >= 30 && (
              <div className="card-base border" style={{ borderColor: "#9b59b688", background: "#9b59b608" }}>
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="font-bold text-sm" style={{ color: "#9b59b6" }}>✦ Rebirth</p>
                    <p className="text-xs text-muted-foreground">Reset progress · keep your identity · grow stronger</p>
                  </div>
                  <span className="text-xs font-bold px-2 py-1 rounded" style={{ background: "#9b59b622", color: "#9b59b6" }}>
                    ×{(slot.rebirths ?? 0) + 1}
                  </span>
                </div>
                <div className="text-xs text-muted-foreground space-y-1 mb-3">
                  <p>• +20% XP gain per rebirth (currently {(slot.rebirths ?? 0) * 20}% bonus)</p>
                  <p>• +12% all stats per rebirth (currently {(slot.rebirths ?? 0) * 12}% bonus)</p>
                  <p>• Keeps race, trait, style, appearance, and name</p>
                  <p className="text-destructive">• Resets level, stats, gold, skills to level 1</p>
                </div>
                {!showRebirthConfirm ? (
                  <button onClick={() => setShowRebirthConfirm(true)}
                    className="w-full py-2 text-sm font-bold rounded-lg border transition-colors"
                    style={{ borderColor: "#9b59b6", color: "#9b59b6", background: "transparent" }}>
                    Begin Rebirth
                  </button>
                ) : (
                  <div className="space-y-2">
                    <p className="text-xs text-destructive font-semibold text-center">Are you sure? This cannot be undone.</p>
                    <div className="flex gap-2">
                      <button onClick={() => {
                        const reborn = rebirth(slot);
                        onSlotUpdate(reborn);
                        setShowRebirthConfirm(false);
                      }}
                        className="flex-1 py-2 text-sm font-bold rounded-lg"
                        style={{ background: "#9b59b6", color: "#fff" }}>
                        Confirm Rebirth
                      </button>
                      <button onClick={() => setShowRebirthConfirm(false)}
                        className="flex-1 py-2 text-sm rounded-lg btn-secondary">
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </>
        )}

        {activeTab === "character" && (
          <>
            <div className="card-base flex items-center gap-4">
              <div style={{ filter: `drop-shadow(0 0 12px ${race?.color ?? "#888"}66)` }}>
                <PlayerAvatar size={80} race={slot.race ?? undefined}
                  hairStyle={slot.appearance?.hairStyle}
                  hairSides={slot.appearance?.hairSides}
                  hairColor={slot.appearance?.hairColor}
                  eyeColor={slot.appearance?.eyeColor}
                  bodyType={slot.appearance?.bodyType}
                  skinColor={slot.appearance?.skinColor}
                  beard={slot.hasBeard}
                  isEmperor={slot.isEmperor}
                  equippedItems={slot.equippedItems}
                />
              </div>
              <div className="flex-1">
                <p className="text-xl font-black text-foreground">{slot.name}</p>
                <p className="font-semibold" style={{ color: race?.color ?? "#888" }}>{slot.race ?? "No Race"}</p>
                <p className="text-sm text-muted-foreground mt-0.5">Level {slot.level} Fighter</p>
                <p className="text-xs text-muted-foreground capitalize">
                  {slot.appearance?.hairStyle ?? "mark"} · {slot.appearance?.bodyType ?? "standard"}
                </p>
              </div>
              <button onClick={() => setShowCustomize(true)} className="text-xs border border-border px-2 py-1 rounded text-muted-foreground hover:text-foreground whitespace-nowrap">
                ✏ Look
              </button>
            </div>

            <div className="card-base space-y-2">
              <h3 className="font-bold text-sm uppercase tracking-wide text-muted-foreground mb-3">Effective Stats</h3>
              {(["strength", "defense", "speed"] as const).map((key) => {
                const label = key.charAt(0).toUpperCase() + key.slice(1);
                const multPct = Math.round(((race?.bonuses?.[key] ?? 0) + (trait?.bonuses?.[key] ?? 0) + (style?.bonuses?.[key] ?? 0)) * 100);
                const rebirthPct = (slot.rebirths ?? 0) * 5;
                return (
                  <div key={key} className="flex items-center justify-between text-sm py-1.5 border-b border-border last:border-0">
                    <span className="text-foreground font-semibold">{label}</span>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span>{slot.baseStats[key]} base</span>
                      {slot.trainedStats[key] > 0 && <span className="text-accent">+{slot.trainedStats[key]} trained</span>}
                      {multPct !== 0 && <span className={multPct < 0 ? "text-destructive" : "text-chart-3"}>{multPct > 0 ? "+" : ""}{multPct}% mult</span>}
                      {rebirthPct > 0 && <span style={{ color: "#9b59b6" }}>+{rebirthPct}% rebirth</span>}
                      <span className="font-bold text-foreground">{stats[key]}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="card-base space-y-3">
              <h3 className="font-bold text-sm uppercase tracking-wide text-muted-foreground">Attributes</h3>

              {trait && (
                <div className="py-2 border-b border-border">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-bold text-foreground">{trait.name}</p>
                      <p className="text-xs text-muted-foreground">Trait · {trait.description}</p>
                    </div>
                    <div className="flex items-center gap-2 ml-2 flex-shrink-0">
                      <span className={trait.rarity === "Legendary" ? "badge-legendary" : trait.rarity === "Rare" ? "badge-rare" : "badge-common"}>
                        {trait.rarity}
                      </span>
                      <button onClick={() => setShowTraitRoll(true)} className="text-xs text-muted-foreground hover:text-foreground border border-border px-2 py-1 rounded">
                        Re-Roll
                      </button>
                    </div>
                  </div>
                  {Object.keys(trait.bonuses).length > 0 && (
                    <div className="flex gap-3 mt-1.5">
                      {Object.entries(trait.bonuses).map(([stat, val]) => {
                        const pct = Math.round((val as number) * 100);
                        return (
                          <span key={stat} className={`text-xs font-semibold capitalize ${pct < 0 ? "text-destructive" : "text-accent"}`}>
                            {stat} {pct > 0 ? "+" : ""}{pct}%
                          </span>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {style && (
                <div className="py-2 border-b border-border">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-bold text-foreground">{style.name}</p>
                      <p className="text-xs text-muted-foreground">Style · {style.description}</p>
                    </div>
                    <button onClick={() => setShowStyleRoll(true)} className="text-xs text-muted-foreground hover:text-foreground border border-border px-2 py-1 rounded ml-2 flex-shrink-0">
                      Re-Roll
                    </button>
                  </div>
                  {Object.keys(style.bonuses).length > 0 && (
                    <div className="flex gap-3 mt-1.5">
                      {Object.entries(style.bonuses).map(([stat, val]) => {
                        const pct = Math.round((val as number) * 100);
                        return (
                          <span key={stat} className={`text-xs font-semibold capitalize ${pct < 0 ? "text-destructive" : "text-accent"}`}>
                            {stat} {pct > 0 ? "+" : ""}{pct}%
                          </span>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              <div className="py-2">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-bold" style={{ color: race?.color }}>{slot.race ?? "No Race"}</p>
                    <p className="text-xs text-muted-foreground">Race · {race?.description}</p>
                  </div>
                  <button
                    onClick={() => setShowRaceSpin(true)}
                    className="text-xs border px-2 py-1 rounded transition-colors ml-2 flex-shrink-0"
                    style={{ borderColor: "#c0392b66", color: "#c0392b" }}
                  >
                    Spin ⚠
                  </button>
                </div>
                {race && Object.keys(race.bonuses).length > 0 && (
                  <div className="flex gap-3 mt-1.5">
                    {Object.entries(race.bonuses).map(([stat, val]) => {
                      const pct = Math.round((val as number) * 100);
                      return (
                        <span key={stat} className={`text-xs font-semibold capitalize ${pct < 0 ? "text-destructive" : "text-accent"}`}>
                          {stat} {pct > 0 ? "+" : ""}{pct}%
                        </span>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </>
        )}

        {activeTab === "moves" && (() => {
          const slotCount = getMoveSlotCount(slot.level);
          const equipped = [...(slot.equippedMoves ?? [])];
          while (equipped.length < slotCount) equipped.push("" as SkillId);

          const equipMove = (slotIdx: number, skillId: SkillId) => {
            const newMoves = [...(slot.equippedMoves ?? [])];
            while (newMoves.length < slotCount) newMoves.push("basic_strike" as SkillId);
            newMoves[slotIdx] = skillId;
            const updated = { ...slot, equippedMoves: newMoves };
            saveSlot(updated);
            onSlotUpdate(updated);
            setPickerSlot(null);
          };

          return (
            <div className="space-y-4">
              <div className="card-base">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-sm uppercase tracking-wide text-muted-foreground">Equipped Moves</h3>
                  <span className="text-xs text-muted-foreground">{slotCount}/6 slots</span>
                </div>
                <p className="text-xs text-muted-foreground mb-3">
                  {slot.level < 6 ? `Unlock more slots by leveling up (${6 - slot.level} more levels for max)` : "All 6 slots unlocked"}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {Array.from({ length: slotCount }).map((_, i) => {
                    const skillId = (slot.equippedMoves ?? [])[i];
                    const skill = SKILLS.find((s) => s.id === skillId);
                    return (
                      <button key={i} onClick={() => setPickerSlot(i)}
                        className={`p-2.5 rounded-lg border text-left transition-all ${
                          skill ? "border-primary/40 bg-primary/5" : "border-dashed border-border bg-muted/20"
                        }`}>
                        {skill ? (
                          <>
                            <p className="font-bold text-xs text-foreground">{skill.name}</p>
                            <p className="text-[10px] text-muted-foreground mt-0.5">{skill.description.slice(0, 30)}</p>
                          </>
                        ) : (
                          <p className="text-xs text-muted-foreground text-center py-1">+ Empty Slot</p>
                        )}
                      </button>
                    );
                  })}
                  {Array.from({ length: Math.max(0, 6 - slotCount) }).map((_, i) => (
                    <div key={`locked-${i}`}
                      className="p-2.5 rounded-lg border border-dashed border-border/30 bg-muted/5 flex items-center justify-center">
                      <p className="text-[10px] text-muted-foreground/40">🔒 Locked</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card-base">
                <h3 className="font-bold text-sm uppercase tracking-wide text-muted-foreground mb-3">Unlocked Skills</h3>
                {slot.unlockedSkills.length === 0 ? (
                  <p className="text-xs text-muted-foreground">No skills unlocked yet.</p>
                ) : (
                  <div className="space-y-2">
                    {slot.unlockedSkills.map((id) => {
                      const skill = SKILLS.find((s) => s.id === id);
                      if (!skill) return null;
                      const isEquipped = (slot.equippedMoves ?? []).includes(id);
                      return (
                        <div key={id} className="flex items-center justify-between py-1.5 border-b border-border last:border-0">
                          <div>
                            <p className="text-sm font-bold text-foreground">{skill.name}</p>
                            <p className="text-xs text-muted-foreground">{skill.description}</p>
                          </div>
                          {isEquipped ? (
                            <span className="text-[10px] font-bold text-accent border border-accent/40 px-2 py-0.5 rounded ml-2">Equipped</span>
                          ) : (
                            <span className="text-[10px] text-muted-foreground ml-2">Not equipped</span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Move picker overlay */}
              {pickerSlot !== null && (
                <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70" onClick={() => setPickerSlot(null)}>
                  <div className="card-base w-full max-w-md mx-4 mb-4 fade-in" onClick={(e) => e.stopPropagation()}>
                    <h3 className="font-bold mb-3">Choose Move for Slot {pickerSlot + 1}</h3>
                    <div className="space-y-2 max-h-64 overflow-y-auto">
                      {slot.unlockedSkills.map((id) => {
                        const skill = SKILLS.find((s) => s.id === id);
                        if (!skill) return null;
                        return (
                          <button key={id} onClick={() => equipMove(pickerSlot, id)}
                            className="w-full text-left p-3 rounded-lg border border-border hover:border-primary/50 hover:bg-primary/5 transition-all">
                            <p className="font-bold text-sm">{skill.name}</p>
                            <p className="text-xs text-muted-foreground">{skill.description}</p>
                          </button>
                        );
                      })}
                    </div>
                    <button onClick={() => setPickerSlot(null)} className="w-full btn-secondary mt-3 py-2 text-sm">Cancel</button>
                  </div>
                </div>
              )}
            </div>
          );
        })()}

        {activeTab === "world" && (() => {
          const allPlanets: Planet[] = ["Earth", "Viltrum", "Thraxa", "Space"];
          const travelTo = (planet: Planet) => {
            const updated = { ...slot, currentPlanet: planet };
            saveSlot(updated);
            onSlotUpdate(updated);
          };
          const currentInfo = PLANET_INFO[slot.currentPlanet ?? "Earth"];
          return (
            <div className="space-y-4">
              <div className="card-base" style={{ borderColor: currentInfo.color + "55", background: currentInfo.color + "0a" }}>
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-3xl">{currentInfo.emoji}</span>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-muted-foreground">Current Location</p>
                    <p className="text-xl font-black" style={{ color: currentInfo.color }}>{currentInfo.label}</p>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">{currentInfo.desc}</p>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Travel To</p>
                {allPlanets.filter((p) => p !== (slot.currentPlanet ?? "Earth")).map((planet) => {
                  const info = PLANET_INFO[planet];
                  const minLevelReq: Record<Planet, number> = { Earth: 1, Viltrum: 5, Thraxa: 20, Space: 30 };
                  const req = minLevelReq[planet];
                  const canTravel = slot.level >= req;
                  return (
                    <div key={planet} className="p-3 rounded-lg border flex items-center gap-3"
                      style={{ borderColor: info.color + "44", background: info.color + "08", opacity: canTravel ? 1 : 0.5 }}>
                      <span className="text-2xl">{info.emoji}</span>
                      <div className="flex-1">
                        <p className="font-bold text-sm" style={{ color: info.color }}>{info.label}</p>
                        <p className="text-xs text-muted-foreground">{info.desc}</p>
                        {!canTravel && (
                          <p className="text-xs text-muted-foreground mt-0.5">Requires Lv.{req}</p>
                        )}
                      </div>
                      <button
                        onClick={() => travelTo(planet)}
                        disabled={!canTravel}
                        className="text-xs font-bold px-3 py-1.5 rounded border transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                        style={{ borderColor: info.color + "66", color: info.color, background: info.color + "15" }}
                      >
                        Travel
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="card-base space-y-2">
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1">All Mission Zones</p>
                {[
                  { label: "Skrawlers & Critters", planet: "Earth", color: "#e67e22", range: "Lv. 1–5" },
                  { label: "Rogue Viltrumites",    planet: "Viltrum", color: "#c0392b", range: "Lv. 5–10" },
                  { label: "Battle-Hardened Viltrumites", planet: "Viltrum", color: "#8e44ad", range: "Lv. 10–20" },
                  { label: "Rognarrs",             planet: "Thraxa", color: "#d35400", range: "Lv. 20–30" },
                  { label: "Supreme Viltrumites",  planet: "Space",  color: "#d4af37", range: "Lv. 30+" },
                ].map((z) => (
                  <div key={z.label} className="flex items-center justify-between py-1.5 border-b border-border last:border-0">
                    <div>
                      <p className="text-sm font-semibold" style={{ color: z.color }}>{z.label}</p>
                      <p className="text-xs text-muted-foreground">{PLANET_INFO[z.planet as Planet].emoji} {z.planet} · {z.range}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })()}

        {activeTab === "gear" && (() => {
          const inventory = slot.inventory ?? [];
          const equipped = slot.equippedItems ?? {};

          const equipItem = (itemId: string, slot_key: EquipSlot) => {
            const newEquipped = { ...equipped, [slot_key]: itemId };
            const updated = { ...slot, equippedItems: newEquipped };
            saveSlot(updated);
            onSlotUpdate(updated);
          };

          const unequipItem = (slot_key: EquipSlot) => {
            const newEquipped = { ...equipped };
            delete newEquipped[slot_key];
            const updated = { ...slot, equippedItems: newEquipped };
            saveSlot(updated);
            onSlotUpdate(updated);
          };

          const SLOT_LABELS: Record<EquipSlot, string> = {
            armor: "Armor",
            shoulders: "Shoulders",
          };

          return (
            <div className="space-y-4">
              <div className="card-base space-y-3">
                <h3 className="font-bold text-sm uppercase tracking-wide text-muted-foreground">Equipped</h3>
                {(["armor", "shoulders"] as EquipSlot[]).map((slotKey) => {
                  const equippedId = equipped[slotKey];
                  const item = equippedId ? LOOT_ITEMS.find((i) => i.id === equippedId) : null;
                  return (
                    <div key={slotKey} className={`p-3 rounded-lg border ${item ? "border-yellow-400/40 bg-yellow-400/5" : "border-dashed border-border"}`}>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs uppercase tracking-widest text-muted-foreground">{SLOT_LABELS[slotKey]}</p>
                          {item ? (
                            <>
                              <p className="font-bold text-sm text-yellow-200 mt-0.5">{item.name}</p>
                              <div className="flex gap-3 mt-1">
                                {Object.entries(item.statBonus).map(([stat, val]) => (
                                  <span key={stat} className="text-xs text-accent font-bold capitalize">+{val} {stat}</span>
                                ))}
                              </div>
                            </>
                          ) : (
                            <p className="text-xs text-muted-foreground mt-0.5">Empty slot</p>
                          )}
                        </div>
                        {item && (
                          <button
                            onClick={() => unequipItem(slotKey)}
                            className="text-xs text-muted-foreground hover:text-foreground border border-border px-2 py-1 rounded ml-2"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="card-base space-y-2">
                <h3 className="font-bold text-sm uppercase tracking-wide text-muted-foreground">Inventory ({inventory.length})</h3>
                {inventory.length === 0 ? (
                  <div className="py-4 text-center">
                    <p className="text-muted-foreground text-sm">No items yet.</p>
                    <p className="text-xs text-muted-foreground mt-1">Defeat enemies to find gear.</p>
                  </div>
                ) : (
                  inventory.map((itemId) => {
                    const item = LOOT_ITEMS.find((i) => i.id === itemId);
                    if (!item) return null;
                    const isEquipped = equipped[item.equipSlot] === itemId;
                    const raceLocked = item.raceReq && item.raceReq !== slot.race;
                    return (
                      <div key={itemId} className={`p-3 rounded-lg border ${isEquipped ? "border-yellow-400/50 bg-yellow-400/8" : "border-border"}`}>
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <GearIcon itemId={itemId} />
                              <p className="font-bold text-sm text-foreground">{item.name}</p>
                              {isEquipped && <span className="text-[10px] font-bold text-yellow-300 border border-yellow-400/40 px-1.5 py-0.5 rounded">EQUIPPED</span>}
                            </div>
                            <p className="text-xs text-muted-foreground mt-0.5">{item.description}</p>
                            <div className="flex gap-2 mt-1.5">
                              {Object.entries(item.statBonus).map(([stat, val]) => (
                                <span key={stat} className="text-xs text-accent font-bold capitalize">+{val} {stat}</span>
                              ))}
                              {item.raceReq && (
                                <span className={`text-xs font-semibold ${raceLocked ? "text-destructive" : "text-muted-foreground"}`}>
                                  {item.raceReq} only
                                </span>
                              )}
                            </div>
                          </div>
                          {!isEquipped && !raceLocked && (
                            <button
                              onClick={() => equipItem(itemId, item.equipSlot)}
                              className="text-xs font-bold px-2 py-1 rounded border border-accent/40 text-accent bg-accent/10 hover:bg-accent/20 transition-colors flex-shrink-0"
                            >
                              Equip
                            </button>
                          )}
                          {isEquipped && (
                            <button
                              onClick={() => unequipItem(item.equipSlot)}
                              className="text-xs text-muted-foreground hover:text-foreground border border-border px-2 py-1 rounded flex-shrink-0"
                            >
                              Remove
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              <div className="card-base space-y-2">
                <h3 className="font-bold text-sm uppercase tracking-wide text-muted-foreground">Loot Sources</h3>
                {LOOT_ITEMS.map((item) => (
                  <div key={item.id} className="flex items-center justify-between py-1.5 border-b border-border last:border-0">
                    <div>
                      <p className="text-sm font-semibold text-foreground">{item.name}</p>
                      <p className="text-xs text-muted-foreground">
                        Drops from: {item.dropSource.join(", ").replace(/_/g, " ")} · {Math.round(item.dropChance * 100)}% chance
                      </p>
                    </div>
                    {inventory.includes(item.id) && (
                      <span className="text-xs text-accent font-bold border border-accent/40 px-1.5 py-0.5 rounded ml-2">Owned</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })()}
      </div>

      {showRaceSpin && (
        <RaceSpinWarning
          onConfirm={() => {
            const newRace = rollRace();
            const updated = {
              ...slot,
              race: newRace.name,
              level: 1,
              xp: 0,
              xpToNext: 100,
              baseStats: { strength: 5, defense: 5, speed: 5 },
              trainedStats: { strength: 0, defense: 0, speed: 0 },
              sp: 0,
              unlockedSkills: ["basic_strike" as const],
              gold: 0,
              kills: 0,
              currentMission: "skrawlers" as const,
            };
            saveSlot(updated);
            onSlotUpdate(updated);
            setShowRaceSpin(false);
          }}
          onCancel={() => setShowRaceSpin(false)}
        />
      )}

      {showCustomize && (
        <CustomizeModal
          slot={slot}
          onSave={(appearance) => {
            const updated = { ...slot, appearance };
            saveSlot(updated);
            onSlotUpdate(updated);
            setShowCustomize(false);
          }}
          onClose={() => setShowCustomize(false)}
        />
      )}

      {showTraitRoll && (
        <SimpleRollModal
          title="Re-Roll Trait"
          body="Your current trait will be lost and a new one randomly assigned."
          confirmLabel="Roll"
          onConfirm={() => {
            const t = rollTrait();
            const updated = { ...slot, trait: t.id };
            saveSlot(updated);
            onSlotUpdate(updated);
            setShowTraitRoll(false);
          }}
          onCancel={() => setShowTraitRoll(false)}
        />
      )}

      {showStyleRoll && (
        <SimpleRollModal
          title="Re-Roll Style"
          body="Your current style will be replaced with a new random one."
          confirmLabel="Roll"
          onConfirm={() => {
            const s = rollStyle();
            const updated = { ...slot, style: s.id };
            saveSlot(updated);
            onSlotUpdate(updated);
            setShowStyleRoll(false);
          }}
          onCancel={() => setShowStyleRoll(false)}
        />
      )}
    </div>
  );
}

function StatBlock({ label, value }: { label: string; value: number }) {
  return (
    <div className="card-base text-center py-3">
      <p className="text-2xl font-black text-foreground">{value}</p>
      <p className="text-xs text-muted-foreground uppercase tracking-wide">{label}</p>
    </div>
  );
}

function RaceSpinWarning({ onConfirm, onCancel }: { onConfirm: () => void; onCancel: () => void }) {
  const [typed, setTyped] = useState("");
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
      <div className="card-base max-w-sm w-full mx-4 fade-in border-2 border-destructive/60" style={{ boxShadow: "0 0 32px hsl(0 75% 50% / 0.4)" }}>
        <div className="text-center mb-4">
          <p className="text-4xl mb-2">⚠️</p>
          <h3 className="text-xl font-black text-destructive">RACE WIPE WARNING</h3>
        </div>
        <div className="bg-destructive/10 border border-destructive/30 rounded-lg p-3 mb-4 text-sm space-y-2">
          <p className="text-foreground font-semibold">Spinning your race will wipe:</p>
          <ul className="text-muted-foreground space-y-1 text-xs">
            <li>• All levels and XP</li>
            <li>• All trained stats</li>
            <li>• Skill points and unlocked skills</li>
            <li>• Gold and kills</li>
          </ul>
          <p className="text-accent font-semibold text-xs mt-2">Your race will be randomly re-assigned.</p>
        </div>
        <p className="text-xs text-muted-foreground mb-2">Type <strong>SPIN</strong> to confirm:</p>
        <input
          type="text"
          value={typed}
          onChange={(e) => setTyped(e.target.value.toUpperCase())}
          placeholder="SPIN"
          className="w-full bg-muted border border-border rounded px-3 py-2 text-foreground text-center font-mono font-bold mb-4 focus:outline-none focus:border-destructive"
        />
        <div className="flex gap-3">
          <button onClick={onCancel} className="flex-1 btn-secondary">Cancel</button>
          <button
            onClick={onConfirm}
            disabled={typed !== "SPIN"}
            className="flex-1 btn-danger disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Spin Race
          </button>
        </div>
      </div>
    </div>
  );
}

function SimpleRollModal({ title, body, confirmLabel, onConfirm, onCancel }: {
  title: string; body: string; confirmLabel: string;
  onConfirm: () => void; onCancel: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div className="card-base max-w-sm w-full mx-4 fade-in">
        <h3 className="text-lg font-bold mb-2">{title}</h3>
        <p className="text-sm text-muted-foreground mb-5">{body}</p>
        <div className="flex gap-3">
          <button onClick={onCancel} className="flex-1 btn-secondary">Cancel</button>
          <button onClick={onConfirm} className="flex-1 btn-accent">{confirmLabel}</button>
        </div>
      </div>
    </div>
  );
}

function CustomizeModal({ slot, onSave, onClose }: {
  slot: SaveSlot;
  onSave: (appearance: CharacterAppearance) => void;
  onClose: () => void;
}) {
  const race = RACES.find((r) => r.name === slot.race);
  const [hairStyle, setHairStyle] = useState<HairStyle>(slot.appearance?.hairStyle ?? "mark");
  const [hairSides, setHairSides] = useState<HairSides>(slot.appearance?.hairSides ?? "none");
  const [hairColor, setHairColor] = useState(slot.appearance?.hairColor ?? "#1a1a2e");
  const [eyeColor, setEyeColor] = useState(slot.appearance?.eyeColor ?? "#74b9ff");
  const [bodyType, setBodyType] = useState<BodyType>(slot.appearance?.bodyType ?? "standard");
  const [skinColor, setSkinColor] = useState(slot.appearance?.skinColor ?? "#e8d5b7");

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm overflow-y-auto p-4">
      <div className="card-base max-w-sm w-full mx-4 fade-in my-4">
        <h3 className="text-xl font-black mb-3" style={{ color: "hsl(14 90% 60%)" }}>Appearance</h3>

        <div className="flex justify-center mb-3">
          <div style={{ filter: `drop-shadow(0 0 14px ${race?.color ?? "#888"}66)` }}>
            <PlayerAvatar size={80} race={slot.race ?? undefined} hairStyle={hairStyle} hairSides={hairSides}
              hairColor={hairColor} eyeColor={eyeColor} bodyType={bodyType} skinColor={skinColor}/>
          </div>
        </div>

        <CLabel>Skin Tone</CLabel>
        <div className="flex gap-1.5 flex-wrap mb-3">
          {SKIN_TONES.map((t) => <Swatch key={t.hex} color={t.hex} label={t.label} selected={skinColor===t.hex} onClick={()=>setSkinColor(t.hex)}/>)}
        </div>

        <CLabel>Hair (Top)</CLabel>
        <div className="grid grid-cols-5 gap-1 mb-2">
          {HAIR_TOPS.map((h) => (
            <button key={h.id} onClick={() => setHairStyle(h.id)}
              className={`py-1.5 rounded border text-[10px] font-bold transition-all ${hairStyle===h.id?"border-primary bg-primary/10 text-primary":"border-border text-muted-foreground"}`}>
              {h.label}
            </button>
          ))}
        </div>

        {hairStyle !== "bald" && (<>
          <CLabel>Hair (Sides)</CLabel>
          <div className="grid grid-cols-5 gap-1 mb-2">
            {HAIR_SIDES_OPT.map((h) => (
              <button key={h.id} onClick={() => setHairSides(h.id)}
                className={`py-1.5 rounded border text-[10px] font-bold transition-all ${hairSides===h.id?"border-accent bg-accent/10 text-accent":"border-border text-muted-foreground"}`}>
                {h.label}
              </button>
            ))}
          </div>

          <CLabel>Hair Color</CLabel>
          <div className="flex gap-1.5 flex-wrap mb-3">
            {HAIR_COLORS.map((c) => <Swatch key={c.hex} color={c.hex} label={c.label} selected={hairColor===c.hex} onClick={()=>setHairColor(c.hex)} dark/>)}
          </div>
        </>)}

        <CLabel>Eye Color</CLabel>
        <div className="flex gap-1.5 flex-wrap mb-3">
          {EYE_COLORS.map((c) => <Swatch key={c.hex} color={c.hex} label={c.label} selected={eyeColor===c.hex} onClick={()=>setEyeColor(c.hex)}/>)}
        </div>

        <CLabel>Build</CLabel>
        <div className="grid grid-cols-3 gap-2 mb-4">
          {BODY_TYPES.map((b) => (
            <button key={b.id} onClick={() => setBodyType(b.id)}
              className={`py-2 rounded-lg border text-xs font-bold transition-all ${bodyType===b.id?"border-primary bg-primary/10 text-primary":"border-border text-muted-foreground"}`}>
              {b.label}
            </button>
          ))}
        </div>

        <div className="flex gap-3">
          <button onClick={onClose} className="flex-1 btn-secondary">Cancel</button>
          <button onClick={() => onSave({ hairStyle, hairSides, hairColor, eyeColor, bodyType, skinColor })} className="flex-1 btn-primary font-bold">Save</button>
        </div>
      </div>
    </div>
  );
}

function CLabel({ children }: { children: React.ReactNode }) {
  return <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1.5">{children}</p>;
}

function Swatch({ color, label, selected, onClick, dark }: { color: string; label: string; selected: boolean; onClick: () => void; dark?: boolean }) {
  return (
    <button onClick={onClick} title={label}
      className="w-7 h-7 rounded-full border-2 transition-all flex-shrink-0"
      style={{ background: color, borderColor: selected ? "#f39c12" : dark ? "#444" : "transparent", boxShadow: selected ? "0 0 0 2px #f39c12" : "none" }}
    />
  );
}
