import { useState } from "react";
import { RACES, rollRace, rollTrait, rollStyle } from "@/lib/gameData";
import { getDefaultSlot, saveSlot } from "@/lib/storage";
import type { SaveSlot, HairStyle, BodyType } from "@/types/game";
import { PlayerAvatar } from "@/components/EnemySprite";

const RANDOM_NAMES = [
  "Mark", "Nolan", "Cecil", "William", "Rick", "Amber", "Eve", "Titan",
  "Rex", "Ajax", "Kace", "Vael", "Zaren", "Dyrk", "Kiro", "Axton",
  "Raze", "Karn", "Vex", "Thane", "Oberon", "Crix", "Drax", "Solan",
  "Ryker", "Fen", "Gael", "Thorn", "Orin", "Bael", "Sevik", "Morin",
  "Lyra", "Sera", "Kira", "Nova", "Zara", "Mira", "Daia", "Phira",
];

const HAIR_STYLES: { id: HairStyle; label: string; emoji: string }[] = [
  { id: "short", label: "Short", emoji: "✂" },
  { id: "long", label: "Long", emoji: "〰" },
  { id: "mohawk", label: "Mohawk", emoji: "⚡" },
  { id: "curly", label: "Curly", emoji: "🌀" },
  { id: "bald", label: "Bald", emoji: "○" },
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
];

const SKIN_TONES = [
  { hex: "#f5cba7", label: "Fair" },
  { hex: "#e8d5b7", label: "Light" },
  { hex: "#d4a574", label: "Medium" },
  { hex: "#c8956c", label: "Tan" },
  { hex: "#a0522d", label: "Brown" },
  { hex: "#7b3f00", label: "Dark" },
];

const BODY_TYPES: { id: BodyType; label: string; desc: string }[] = [
  { id: "standard", label: "Standard", desc: "Balanced build" },
  { id: "lean", label: "Lean", desc: "Fast, agile frame" },
  { id: "bulky", label: "Bulky", desc: "Broad shoulders, imposing" },
];

interface CharacterCreateProps {
  slotId: number;
  onCreated: (slot: SaveSlot) => void;
  onBack: () => void;
}

type Step = "name" | "race" | "customize" | "confirm";

export function CharacterCreate({ slotId, onCreated, onBack }: CharacterCreateProps) {
  const [step, setStep] = useState<Step>("name");
  const [name, setName] = useState("");
  const [rolledRace, setRolledRace] = useState(() => rollRace());
  const [rolling, setRolling] = useState(false);
  const [spinCount, setSpinCount] = useState(0);
  const [hairStyle, setHairStyle] = useState<HairStyle>("short");
  const [hairColor, setHairColor] = useState("#1a1a2e");
  const [bodyType, setBodyType] = useState<BodyType>("standard");
  const [skinColor, setSkinColor] = useState("#e8d5b7");

  const pickRandomName = () => {
    const n = RANDOM_NAMES[Math.floor(Math.random() * RANDOM_NAMES.length)];
    setName(n);
  };

  const handleRollRace = () => {
    if (rolling) return;
    setRolling(true);
    setSpinCount((c) => c + 1);
    let count = 0;
    const interval = setInterval(() => {
      setRolledRace(rollRace());
      count++;
      if (count >= 14) {
        clearInterval(interval);
        setRolledRace(rollRace());
        setRolling(false);
      }
    }, 70);
  };

  const handleCreate = () => {
    const trait = rollTrait();
    const style = rollStyle();
    const slot = getDefaultSlot(slotId);
    slot.name = name.trim();
    slot.race = rolledRace.name;
    slot.trait = trait.id;
    slot.style = style.id;
    slot.appearance = { hairStyle, hairColor, bodyType, skinColor };
    saveSlot(slot);
    onCreated(slot);
  };

  const raceData = RACES.find((r) => r.name === rolledRace.name) ?? RACES[0];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md">

        {/* Step indicator */}
        <div className="flex items-center gap-1 mb-6">
          {(["name", "race", "customize", "confirm"] as Step[]).map((s, i) => (
            <div key={s} className="flex-1 flex items-center gap-1">
              <div className={`h-1.5 flex-1 rounded-full transition-all ${step === s || ["name","race","customize","confirm"].indexOf(step) > i ? "bg-primary" : "bg-muted"}`}/>
            </div>
          ))}
        </div>

        {/* STEP: NAME */}
        {step === "name" && (
          <div className="card-base fade-in">
            <h2 className="text-2xl font-black mb-1" style={{ color: "hsl(14 90% 60%)" }}>Your Name</h2>
            <p className="text-muted-foreground text-sm mb-6">Every legend starts with a name.</p>

            <label className="block text-sm font-semibold mb-2 text-foreground">Name</label>
            <div className="flex gap-2 mb-6">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name..."
                maxLength={18}
                className="flex-1 bg-muted border border-border rounded-lg px-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary text-lg font-semibold"
                onKeyDown={(e) => { if (e.key === "Enter" && name.trim().length >= 2) setStep("race"); }}
                autoFocus
              />
              <button
                onClick={pickRandomName}
                className="btn-secondary px-3 text-xs whitespace-nowrap"
                title="Pick random name"
              >
                🎲 Random
              </button>
            </div>

            <div className="flex gap-3">
              <button onClick={onBack} className="btn-secondary flex-1">Back</button>
              <button
                onClick={() => setStep("race")}
                disabled={name.trim().length < 2}
                className="flex-1 btn-primary disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Next →
              </button>
            </div>
          </div>
        )}

        {/* STEP: RACE */}
        {step === "race" && (
          <div className="card-base fade-in">
            <h2 className="text-2xl font-black mb-1" style={{ color: "hsl(14 90% 60%)" }}>Your Heritage</h2>
            <p className="text-muted-foreground text-sm mb-5">Spin to discover your race.</p>

            <div className="flex flex-col items-center mb-5">
              <div className={`mb-4 ${rolling ? "spinning" : ""}`}
                style={{ filter: `drop-shadow(0 0 20px ${raceData.color}88)` }}>
                <PlayerAvatar size={96} race={rolledRace.name} hairStyle={hairStyle} hairColor={hairColor} bodyType={bodyType} skinColor={skinColor}/>
              </div>

              <div className="text-center p-4 rounded-xl border-2 w-full mb-4"
                style={{ borderColor: raceData.color + "66", background: raceData.color + "11" }}>
                <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">Race</p>
                <p className="text-2xl font-black" style={{ color: raceData.color }}>{rolledRace.name}</p>
                <p className="text-sm text-muted-foreground mt-1">{raceData.description}</p>
                <div className="flex justify-center gap-4 mt-3">
                  {Object.entries(raceData.bonuses).map(([stat, val]) => (
                    <div key={stat} className="text-center">
                      <p className="text-xs text-muted-foreground capitalize">{stat}</p>
                      <p className="text-sm font-bold text-accent">+{val}</p>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={handleRollRace}
                disabled={rolling}
                className="w-full btn-accent py-3 text-base font-black disabled:opacity-60"
              >
                {rolling ? "Rolling..." : spinCount === 0 ? "Spin Race" : "Re-Spin"}
              </button>
              {spinCount > 0 && <p className="text-xs text-muted-foreground mt-2">Spun {spinCount}×</p>}
            </div>

            <div className="flex gap-3">
              <button onClick={() => setStep("name")} className="btn-secondary flex-1">Back</button>
              <button onClick={() => setStep("customize")} className="flex-1 btn-primary">
                Next →
              </button>
            </div>
          </div>
        )}

        {/* STEP: CUSTOMIZE */}
        {step === "customize" && (
          <div className="card-base fade-in">
            <h2 className="text-2xl font-black mb-1" style={{ color: "hsl(14 90% 60%)" }}>Appearance</h2>
            <p className="text-muted-foreground text-sm mb-5">Design your look.</p>

            <div className="flex justify-center mb-5">
              <div style={{ filter: `drop-shadow(0 0 14px ${raceData.color}66)` }}>
                <PlayerAvatar size={100} race={rolledRace.name} hairStyle={hairStyle} hairColor={hairColor} bodyType={bodyType} skinColor={skinColor}/>
              </div>
            </div>

            {/* Skin tone */}
            <div className="mb-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">Skin Tone</p>
              <div className="flex gap-2 flex-wrap">
                {SKIN_TONES.map((tone) => (
                  <button
                    key={tone.hex}
                    onClick={() => setSkinColor(tone.hex)}
                    title={tone.label}
                    className="w-8 h-8 rounded-full border-2 transition-all"
                    style={{
                      background: tone.hex,
                      borderColor: skinColor === tone.hex ? "#f39c12" : "transparent",
                      boxShadow: skinColor === tone.hex ? `0 0 0 2px #f39c12` : "none",
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Hair style */}
            <div className="mb-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">Hair Style</p>
              <div className="grid grid-cols-5 gap-2">
                {HAIR_STYLES.map((h) => (
                  <button
                    key={h.id}
                    onClick={() => setHairStyle(h.id)}
                    className={`py-2 rounded-lg border text-center transition-all ${
                      hairStyle === h.id
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border text-muted-foreground hover:border-border/80"
                    }`}
                  >
                    <p className="text-lg">{h.emoji}</p>
                    <p className="text-xs font-semibold mt-0.5">{h.label}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Hair color */}
            {hairStyle !== "bald" && (
              <div className="mb-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">Hair Color</p>
                <div className="flex gap-2 flex-wrap">
                  {HAIR_COLORS.map((c) => (
                    <button
                      key={c.hex}
                      onClick={() => setHairColor(c.hex)}
                      title={c.label}
                      className="w-7 h-7 rounded-full border-2 transition-all"
                      style={{
                        background: c.hex,
                        borderColor: hairColor === c.hex ? "#f39c12" : "#333",
                        boxShadow: hairColor === c.hex ? `0 0 0 2px #f39c12` : "none",
                      }}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Body type */}
            <div className="mb-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">Build</p>
              <div className="grid grid-cols-3 gap-2">
                {BODY_TYPES.map((b) => (
                  <button
                    key={b.id}
                    onClick={() => setBodyType(b.id)}
                    className={`py-2 px-3 rounded-lg border text-left transition-all ${
                      bodyType === b.id
                        ? "border-primary bg-primary/10"
                        : "border-border hover:border-border/80"
                    }`}
                  >
                    <p className={`font-bold text-sm ${bodyType === b.id ? "text-primary" : "text-foreground"}`}>{b.label}</p>
                    <p className="text-xs text-muted-foreground">{b.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-3">
              <button onClick={() => setStep("race")} className="btn-secondary flex-1">Back</button>
              <button onClick={() => setStep("confirm")} className="flex-1 btn-primary">Review →</button>
            </div>
          </div>
        )}

        {/* STEP: CONFIRM */}
        {step === "confirm" && (
          <div className="card-base fade-in">
            <h2 className="text-2xl font-black mb-1 text-foreground">Ready?</h2>
            <p className="text-muted-foreground text-sm mb-5">Trait and style will be randomly rolled on creation.</p>

            <div className="flex items-center gap-4 p-4 rounded-xl mb-4"
              style={{ background: raceData.color + "11", border: `2px solid ${raceData.color}44` }}>
              <PlayerAvatar size={72} race={rolledRace.name} hairStyle={hairStyle} hairColor={hairColor} bodyType={bodyType} skinColor={skinColor}/>
              <div>
                <p className="text-xl font-black text-foreground">{name}</p>
                <p className="font-semibold" style={{ color: raceData.color }}>{rolledRace.name}</p>
                <p className="text-xs text-muted-foreground mt-0.5 capitalize">{hairStyle} hair · {bodyType} build</p>
                <p className="text-xs text-muted-foreground">{raceData.lore}</p>
              </div>
            </div>

            <div className="bg-muted/50 rounded-lg p-3 mb-5 text-sm">
              <p className="text-muted-foreground text-xs uppercase font-semibold mb-1">Race Bonuses</p>
              <div className="flex gap-4">
                {Object.entries(raceData.bonuses).map(([stat, val]) => (
                  <div key={stat}>
                    <span className="capitalize text-foreground">{stat}: </span>
                    <span className="text-accent font-bold">+{val}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-3">
              <button onClick={() => setStep("customize")} className="btn-secondary flex-1">Back</button>
              <button onClick={handleCreate} className="flex-1 btn-primary text-base py-3 font-black">
                Begin
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
