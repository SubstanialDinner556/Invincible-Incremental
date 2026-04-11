import { useState } from "react";
import { RACES, rollRace, rollTrait, rollStyle, STYLES } from "@/lib/gameData";
import { getDefaultSlot, saveSlot } from "@/lib/storage";
import type { SaveSlot } from "@/types/game";
import { PlayerAvatar } from "@/components/EnemySprite";

interface CharacterCreateProps {
  slotId: number;
  onCreated: (slot: SaveSlot) => void;
  onBack: () => void;
}

export function CharacterCreate({ slotId, onCreated, onBack }: CharacterCreateProps) {
  const [name, setName] = useState("");
  const [step, setStep] = useState<"name" | "race" | "confirm">("name");
  const [rolledRace, setRolledRace] = useState(() => rollRace());
  const [rolling, setRolling] = useState(false);
  const [spinCount, setSpinCount] = useState(0);

  const handleRollRace = () => {
    if (rolling) return;
    setRolling(true);
    setSpinCount((c) => c + 1);
    let count = 0;
    const interval = setInterval(() => {
      setRolledRace(rollRace());
      count++;
      if (count >= 12) {
        clearInterval(interval);
        setRolledRace(rollRace());
        setRolling(false);
      }
    }, 80);
  };

  const handleCreate = () => {
    const trait = rollTrait();
    const style = rollStyle();
    const slot = getDefaultSlot(slotId);
    slot.name = name.trim();
    slot.race = rolledRace.name;
    slot.trait = trait.id;
    slot.style = style.id;
    saveSlot(slot);
    onCreated(slot);
  };

  const raceData = RACES.find((r) => r.name === rolledRace.name) ?? RACES[0];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md">
        {step === "name" && (
          <div className="card-base fade-in">
            <h2 className="text-2xl font-black mb-1" style={{ color: "hsl(14 90% 60%)" }}>Create Character</h2>
            <p className="text-muted-foreground text-sm mb-6">Every legend starts with a name.</p>

            <label className="block text-sm font-semibold mb-2 text-foreground">Your Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name..."
              maxLength={18}
              className="w-full bg-muted border border-border rounded-lg px-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary text-lg font-semibold mb-6"
              onKeyDown={(e) => { if (e.key === "Enter" && name.trim().length >= 2) setStep("race"); }}
              autoFocus
            />

            <div className="flex gap-3">
              <button onClick={onBack} className="btn-secondary flex-1">Back</button>
              <button
                onClick={() => setStep("race")}
                disabled={name.trim().length < 2}
                className="flex-1 btn-primary disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Next — Choose Race
              </button>
            </div>
          </div>
        )}

        {step === "race" && (
          <div className="card-base fade-in">
            <h2 className="text-2xl font-black mb-1" style={{ color: "hsl(14 90% 60%)" }}>Your Heritage</h2>
            <p className="text-muted-foreground text-sm mb-6">Spin the wheel to discover your race. What blood runs through your veins?</p>

            <div className="flex flex-col items-center mb-6">
              <div className={`mb-4 transition-all duration-200 ${rolling ? "spinning" : ""}`}
                style={{ filter: `drop-shadow(0 0 20px ${raceData.color}88)` }}>
                <PlayerAvatar size={100} race={rolledRace.name} />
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
                className="w-full btn-accent py-3 text-base font-black tracking-wide disabled:opacity-60"
              >
                {rolling ? "Rolling..." : spinCount === 0 ? "Spin Your Race" : "Re-Spin"}
              </button>
              {spinCount > 0 && <p className="text-xs text-muted-foreground mt-2">Spun {spinCount} time{spinCount !== 1 ? "s" : ""}</p>}
            </div>

            <div className="flex gap-3">
              <button onClick={() => setStep("name")} className="btn-secondary flex-1">Back</button>
              <button onClick={() => setStep("confirm")} className="flex-1 btn-primary">
                Lock In
              </button>
            </div>
          </div>
        )}

        {step === "confirm" && (
          <div className="card-base fade-in">
            <h2 className="text-2xl font-black mb-1 text-foreground">Ready?</h2>
            <p className="text-muted-foreground text-sm mb-6">Your trait and style will be rolled on creation.</p>

            <div className="flex items-center gap-4 p-4 rounded-xl mb-6"
              style={{ background: raceData.color + "11", border: `2px solid ${raceData.color}44` }}>
              <PlayerAvatar size={70} race={rolledRace.name} />
              <div>
                <p className="text-xl font-black text-foreground">{name}</p>
                <p className="font-semibold" style={{ color: raceData.color }}>{rolledRace.name}</p>
                <p className="text-xs text-muted-foreground mt-1">{raceData.lore}</p>
              </div>
            </div>

            <div className="bg-muted/50 rounded-lg p-3 mb-6 text-sm">
              <p className="text-muted-foreground text-xs uppercase font-semibold mb-2">Race Bonuses</p>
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
              <button onClick={() => setStep("race")} className="btn-secondary flex-1">Back</button>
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
