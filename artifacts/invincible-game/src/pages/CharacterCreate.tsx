import { useState } from "react";
import { RACES, rollRace, rollTrait, rollStyle } from "@/lib/gameData";
import { getDefaultSlot, saveSlot } from "@/lib/storage";
import type { SaveSlot, HairStyle, HairSides, BodyType } from "@/types/game";
import { PlayerAvatar } from "@/components/EnemySprite";

const RANDOM_NAMES = [
  "Mark", "Nolan", "Cecil", "William", "Rick", "Amber", "Eve", "Titan",
  "Rex", "Ajax", "Kace", "Vael", "Zaren", "Dyrk", "Kiro", "Axton",
  "Raze", "Karn", "Vex", "Thane", "Oberon", "Crix", "Drax", "Solan",
  "Ryker", "Fen", "Gael", "Thorn", "Orin", "Bael", "Sevik", "Morin",
  "Lyra", "Sera", "Kira", "Nova", "Zara", "Mira", "Daia", "Phira",
];

// ─── Hair top styles ───────────────────────────────────────────────────────────
const HAIR_TOPS: { id: HairStyle; label: string; desc: string }[] = [
  { id: "mark",      label: "Mark",      desc: "Short, natural, slightly swept" },
  { id: "slickback", label: "Slick Back", desc: "Combed flat, widow's peak" },
  { id: "buzz",      label: "Buzz Cut",  desc: "Ultra-short uniform crop" },
  { id: "spiky",     label: "Spiky",     desc: "Three rising pointed spikes" },
  { id: "swept",     label: "Side Swept",desc: "Dramatic diagonal sweep" },
  { id: "wavy",      label: "Wavy",      desc: "Soft waves, medium volume" },
  { id: "curly",     label: "Curly Afro",desc: "Big, round, voluminous" },
  { id: "mohawk",    label: "Mohawk",    desc: "Tall center strip" },
  { id: "bald",      label: "Bald",      desc: "No hair — clean head" },
];

// ─── Hair sides (second layer) ────────────────────────────────────────────────
const HAIR_SIDES: { id: HairSides; label: string; desc: string }[] = [
  { id: "none",  label: "None",         desc: "Clean sides" },
  { id: "short", label: "Short Sides",  desc: "Small sideburns" },
  { id: "long",  label: "Long Straight",desc: "Falls straight down" },
  { id: "wavy",  label: "Wavy Long",    desc: "Wavy, flowing length" },
  { id: "curly", label: "Curly Sides",  desc: "Curly puffs on sides" },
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
  { hex: "#c0a000", label: "Golden" },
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

const BODY_TYPES: { id: BodyType; label: string; desc: string }[] = [
  { id: "standard", label: "Standard", desc: "Balanced frame" },
  { id: "lean",     label: "Lean",     desc: "Fast, agile frame" },
  { id: "bulky",    label: "Bulky",    desc: "Broad, imposing" },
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

  const [hairStyle, setHairStyle] = useState<HairStyle>("mark");
  const [hairSides, setHairSides] = useState<HairSides>("none");
  const [hairColor, setHairColor] = useState("#1a1a2e");
  const [eyeColor, setEyeColor] = useState("#74b9ff");
  const [bodyType, setBodyType] = useState<BodyType>("standard");
  const [skinColor, setSkinColor] = useState("#e8d5b7");

  const pickRandomName = () => {
    setName(RANDOM_NAMES[Math.floor(Math.random() * RANDOM_NAMES.length)]);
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
    slot.appearance = { hairStyle, hairSides, hairColor, eyeColor, bodyType, skinColor };
    const RACE_PLANET: Record<string, import("@/types/game").Planet> = {
      Viltrumite: "Viltrum",
      Thraxan: "Thraxa",
      "Half-Viltrumite": "Earth",
    };
    slot.currentPlanet = RACE_PLANET[rolledRace.name] ?? "Earth";
    saveSlot(slot);
    onCreated(slot);
  };

  const raceData = RACES.find((r) => r.name === rolledRace.name) ?? RACES[0];
  const steps: Step[] = ["name", "race", "customize", "confirm"];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md">

        {/* Step indicator */}
        <div className="flex gap-1 mb-5">
          {steps.map((s, i) => (
            <div key={s} className={`flex-1 h-1.5 rounded-full transition-all ${steps.indexOf(step) >= i ? "bg-primary" : "bg-muted"}`}/>
          ))}
        </div>

        {/* ── NAME ────────────────────────────────────────────────────────── */}
        {step === "name" && (
          <div className="card-base fade-in">
            <h2 className="text-2xl font-black mb-1" style={{ color: "hsl(14 90% 60%)" }}>Your Name</h2>
            <p className="text-muted-foreground text-sm mb-5">Every legend starts with a name.</p>

            <div className="flex gap-2 mb-5">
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
              <button onClick={pickRandomName} className="btn-secondary px-3 text-xs" title="Random name">
                🎲 Random
              </button>
            </div>

            <div className="flex gap-3">
              <button onClick={onBack} className="btn-secondary flex-1">Back</button>
              <button onClick={() => setStep("race")} disabled={name.trim().length < 2}
                className="flex-1 btn-primary disabled:opacity-40">
                Next →
              </button>
            </div>
          </div>
        )}

        {/* ── RACE ────────────────────────────────────────────────────────── */}
        {step === "race" && (
          <div className="card-base fade-in">
            <h2 className="text-2xl font-black mb-1" style={{ color: "hsl(14 90% 60%)" }}>Your Heritage</h2>
            <p className="text-muted-foreground text-sm mb-4">Spin to discover your race.</p>

            <div className="flex flex-col items-center mb-4">
              <div className={`mb-3 ${rolling ? "spinning" : ""}`}
                style={{ filter: `drop-shadow(0 0 20px ${raceData.color}88)` }}>
                <PlayerAvatar size={88} race={rolledRace.name} hairStyle={hairStyle} hairSides={hairSides}
                  hairColor={hairColor} eyeColor={eyeColor} bodyType={bodyType} skinColor={skinColor}/>
              </div>

              <div className="text-center p-3 rounded-xl border-2 w-full mb-3"
                style={{ borderColor: raceData.color + "66", background: raceData.color + "11" }}>
                <p className="text-xs text-muted-foreground uppercase tracking-widest mb-0.5">Race</p>
                <p className="text-xl font-black" style={{ color: raceData.color }}>{rolledRace.name}</p>
                <p className="text-xs text-muted-foreground mt-1">{raceData.description}</p>
                <div className="flex justify-center gap-4 mt-2">
                  {Object.entries(raceData.bonuses).map(([stat, val]) => (
                    <div key={stat}>
                      <span className="text-xs capitalize text-muted-foreground">{stat} </span>
                      <span className="text-sm font-bold text-accent">+{val}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button onClick={handleRollRace} disabled={rolling}
                className="w-full btn-accent py-3 font-black disabled:opacity-60">
                {rolling ? "Rolling..." : spinCount === 0 ? "Spin Race" : "Re-Spin"}
              </button>
              {spinCount > 0 && <p className="text-xs text-muted-foreground mt-1">Spun {spinCount}×</p>}
            </div>

            <div className="flex gap-3">
              <button onClick={() => setStep("name")} className="btn-secondary flex-1">Back</button>
              <button onClick={() => setStep("customize")} className="flex-1 btn-primary">Next →</button>
            </div>
          </div>
        )}

        {/* ── CUSTOMIZE ───────────────────────────────────────────────────── */}
        {step === "customize" && (
          <div className="card-base fade-in">
            <h2 className="text-2xl font-black mb-1" style={{ color: "hsl(14 90% 60%)" }}>Appearance</h2>
            <p className="text-muted-foreground text-sm mb-4">Design your look.</p>

            {/* Live preview */}
            <div className="flex justify-center mb-4">
              <div style={{ filter: `drop-shadow(0 0 14px ${raceData.color}66)` }}>
                <PlayerAvatar size={96} race={rolledRace.name} hairStyle={hairStyle} hairSides={hairSides}
                  hairColor={hairColor} eyeColor={eyeColor} bodyType={bodyType} skinColor={skinColor}/>
              </div>
            </div>

            {/* Skin tone */}
            <Section label="Skin Tone">
              <div className="flex gap-2 flex-wrap">
                {SKIN_TONES.map((t) => (
                  <SwatchBtn key={t.hex} color={t.hex} label={t.label}
                    selected={skinColor === t.hex} onClick={() => setSkinColor(t.hex)} />
                ))}
              </div>
            </Section>

            {/* Primary hair */}
            <Section label="Hair Style (Top)">
              <div className="grid grid-cols-3 gap-1.5">
                {HAIR_TOPS.map((h) => (
                  <button key={h.id} onClick={() => setHairStyle(h.id)}
                    title={h.desc}
                    className={`py-2 px-1 rounded-lg border text-center transition-all ${
                      hairStyle === h.id ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:border-muted-foreground"
                    }`}>
                    <p className="text-xs font-bold leading-none">{h.label}</p>
                    <p className="text-[9px] text-muted-foreground mt-0.5 leading-none hidden">{h.desc}</p>
                  </button>
                ))}
              </div>
            </Section>

            {/* Secondary hair sides (hidden if bald) */}
            {hairStyle !== "bald" && (
              <Section label="Hair Sides (Mix)">
                <div className="grid grid-cols-3 gap-1.5">
                  {HAIR_SIDES.map((h) => (
                    <button key={h.id} onClick={() => setHairSides(h.id)}
                      title={h.desc}
                      className={`py-2 px-1 rounded-lg border text-center transition-all ${
                        hairSides === h.id ? "border-accent bg-accent/10 text-accent" : "border-border text-muted-foreground hover:border-muted-foreground"
                      }`}>
                      <p className="text-xs font-bold">{h.label}</p>
                    </button>
                  ))}
                </div>
              </Section>
            )}

            {/* Hair color (if not bald) */}
            {hairStyle !== "bald" && (
              <Section label="Hair Color">
                <div className="flex gap-1.5 flex-wrap">
                  {HAIR_COLORS.map((c) => (
                    <SwatchBtn key={c.hex} color={c.hex} label={c.label}
                      selected={hairColor === c.hex} onClick={() => setHairColor(c.hex)}
                      size="sm" dark />
                  ))}
                </div>
              </Section>
            )}

            {/* Eye color */}
            <Section label="Eye Color">
              <div className="flex gap-1.5 flex-wrap">
                {EYE_COLORS.map((c) => (
                  <SwatchBtn key={c.hex} color={c.hex} label={c.label}
                    selected={eyeColor === c.hex} onClick={() => setEyeColor(c.hex)} />
                ))}
              </div>
            </Section>

            {/* Body type */}
            <Section label="Build">
              <div className="grid grid-cols-3 gap-2">
                {BODY_TYPES.map((b) => (
                  <button key={b.id} onClick={() => setBodyType(b.id)}
                    className={`py-2 px-2 rounded-lg border text-left transition-all ${
                      bodyType === b.id ? "border-primary bg-primary/10" : "border-border"
                    }`}>
                    <p className={`font-bold text-xs ${bodyType === b.id ? "text-primary" : "text-foreground"}`}>{b.label}</p>
                    <p className="text-[10px] text-muted-foreground">{b.desc}</p>
                  </button>
                ))}
              </div>
            </Section>

            <div className="flex gap-3 mt-2">
              <button onClick={() => setStep("race")} className="btn-secondary flex-1">Back</button>
              <button onClick={() => setStep("confirm")} className="flex-1 btn-primary">Review →</button>
            </div>
          </div>
        )}

        {/* ── CONFIRM ─────────────────────────────────────────────────────── */}
        {step === "confirm" && (
          <div className="card-base fade-in">
            <h2 className="text-2xl font-black mb-1 text-foreground">Ready?</h2>
            <p className="text-muted-foreground text-sm mb-4">Trait and style are randomly assigned.</p>

            <div className="flex items-center gap-4 p-4 rounded-xl mb-4"
              style={{ background: raceData.color + "11", border: `2px solid ${raceData.color}44` }}>
              <PlayerAvatar size={76} race={rolledRace.name} hairStyle={hairStyle} hairSides={hairSides}
                hairColor={hairColor} eyeColor={eyeColor} bodyType={bodyType} skinColor={skinColor}/>
              <div>
                <p className="text-xl font-black text-foreground">{name}</p>
                <p className="font-semibold" style={{ color: raceData.color }}>{rolledRace.name}</p>
                <p className="text-xs text-muted-foreground mt-0.5 capitalize">
                  {hairStyle === "bald" ? "Bald" : `${hairStyle} + ${hairSides === "none" ? "clean sides" : hairSides + " sides"}`}
                </p>
                <p className="text-xs text-muted-foreground capitalize">{bodyType} build</p>
              </div>
            </div>

            <div className="bg-muted/50 rounded-lg p-3 mb-4 text-sm">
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
              <button onClick={handleCreate} className="flex-1 btn-primary py-3 font-black text-base">Begin</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Small UI helpers ─────────────────────────────────────────────────────────

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mb-3">
      <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1.5">{label}</p>
      {children}
    </div>
  );
}

function SwatchBtn({ color, label, selected, onClick, size = "md", dark = false }:
  { color: string; label: string; selected: boolean; onClick: () => void; size?: "sm" | "md"; dark?: boolean }) {
  const dim = size === "sm" ? "w-6 h-6" : "w-8 h-8";
  return (
    <button onClick={onClick} title={label}
      className={`${dim} rounded-full border-2 transition-all flex-shrink-0`}
      style={{
        background: color,
        borderColor: selected ? "#f39c12" : dark ? "#444" : "transparent",
        boxShadow: selected ? "0 0 0 2px #f39c12" : "none",
      }}
    />
  );
}
