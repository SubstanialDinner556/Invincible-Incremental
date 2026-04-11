import { useState } from "react";
import { loadAllSlots, wipeSlot, deleteSlot } from "@/lib/storage";
import type { SaveSlot } from "@/types/game";

interface MainMenuProps {
  onLoad: (slot: SaveSlot) => void;
  onNew: (slotId: number) => void;
}

export function MainMenu({ onLoad, onNew }: MainMenuProps) {
  const [slots, setSlots] = useState(() => loadAllSlots());
  const [confirmWipe, setConfirmWipe] = useState<number | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<number | null>(null);

  const refresh = () => setSlots(loadAllSlots());

  const handleWipe = (id: number) => {
    wipeSlot(id);
    refresh();
    setConfirmWipe(null);
  };

  const handleDelete = (id: number) => {
    deleteSlot(id);
    refresh();
    setConfirmDelete(null);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div style={{ position: "absolute", top: "10%", left: "50%", transform: "translateX(-50%)",
          width: "600px", height: "600px", borderRadius: "50%",
          background: "radial-gradient(circle, hsl(14 90% 55% / 0.06) 0%, transparent 70%)" }} />
      </div>

      <div className="text-center mb-10 fade-in">
        <h1 className="text-6xl font-black tracking-tight mb-2"
          style={{ background: "linear-gradient(135deg, #e74c3c, #f39c12)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          INVINCIBLE
        </h1>
        <p className="text-muted-foreground text-lg tracking-widest uppercase">The Incremental</p>
      </div>

      <div className="w-full max-w-lg space-y-4 fade-in">
        {slots.map((slot, i) => (
          <SlotCard
            key={i}
            slot={slot}
            index={i}
            onLoad={() => slot && onLoad(slot)}
            onNew={() => onNew(i)}
            onWipe={() => setConfirmWipe(i)}
            onDelete={() => setConfirmDelete(i)}
          />
        ))}
      </div>

      {confirmWipe !== null && (
        <ConfirmModal
          title="Wipe Progress?"
          message={
            <>
              <p className="text-foreground mb-1">This will reset your stats, level, XP, skills, and gold.</p>
              <p className="text-accent font-semibold">Your race will be preserved.</p>
              <p className="text-muted-foreground text-sm mt-2">To change your race, spin it from inside the game.</p>
            </>
          }
          confirmLabel="Wipe It"
          confirmClass="btn-danger"
          onConfirm={() => handleWipe(confirmWipe)}
          onCancel={() => setConfirmWipe(null)}
        />
      )}

      {confirmDelete !== null && (
        <ConfirmModal
          title="Delete Slot?"
          message={<p className="text-foreground">This will permanently delete everything, including your race.</p>}
          confirmLabel="Delete"
          confirmClass="btn-danger"
          onConfirm={() => handleDelete(confirmDelete)}
          onCancel={() => setConfirmDelete(null)}
        />
      )}
    </div>
  );
}

function SlotCard({
  slot,
  index,
  onLoad,
  onNew,
  onWipe,
  onDelete,
}: {
  slot: SaveSlot | null;
  index: number;
  onLoad: () => void;
  onNew: () => void;
  onWipe: () => void;
  onDelete: () => void;
}) {
  const raceColors: Record<string, string> = {
    Viltrumite: "#c0392b",
    Thraxan: "#8e44ad",
    "Half-Viltrumite": "#2980b9",
  };

  if (!slot) {
    return (
      <button
        onClick={onNew}
        className="w-full card-base border-dashed border-2 border-border/50 flex items-center justify-center gap-3 py-8 text-muted-foreground hover:border-primary/60 hover:text-foreground transition-all duration-200 group"
      >
        <span className="text-3xl group-hover:text-primary transition-colors">+</span>
        <span className="font-semibold text-sm">New Save — Slot {index + 1}</span>
      </button>
    );
  }

  const xpPct = (slot.xp / slot.xpToNext) * 100;
  const raceColor = slot.race ? (raceColors[slot.race] ?? "#888") : "#888";

  return (
    <div className="card-base flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center font-black text-lg"
            style={{ background: raceColor + "22", border: `2px solid ${raceColor}`, color: raceColor }}>
            {slot.name.charAt(0).toUpperCase() || "?"}
          </div>
          <div>
            <p className="font-bold text-foreground">{slot.name || "Unknown"}</p>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span style={{ color: raceColor }}>{slot.race ?? "No Race"}</span>
              <span>•</span>
              <span>Lv. {slot.level}</span>
              {slot.trait && <><span>•</span><span className="text-accent">{slot.trait}</span></>}
            </div>
          </div>
        </div>
        <div className="text-right text-xs text-muted-foreground">
          <p>{slot.kills} kills</p>
          <p>{slot.gold}g</p>
        </div>
      </div>

      <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
        <div className="h-full rounded-full transition-all" style={{ width: `${xpPct}%`, background: "linear-gradient(90deg, #2980b9, #74b9ff)" }} />
      </div>

      <div className="flex gap-2">
        <button onClick={onLoad} className="flex-1 btn-primary text-sm">
          Continue
        </button>
        <button onClick={onWipe} className="btn-secondary text-sm px-3">
          Wipe
        </button>
        <button onClick={onDelete} className="btn-danger text-sm px-3">
          Del
        </button>
      </div>
    </div>
  );
}

function ConfirmModal({
  title,
  message,
  confirmLabel,
  confirmClass,
  onConfirm,
  onCancel,
}: {
  title: string;
  message: React.ReactNode;
  confirmLabel: string;
  confirmClass: string;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div className="card-base max-w-sm w-full mx-4 fade-in shadow-xl">
        <h3 className="text-lg font-bold text-foreground mb-3">{title}</h3>
        <div className="mb-5 text-sm space-y-1">{message}</div>
        <div className="flex gap-3">
          <button onClick={onCancel} className="flex-1 btn-secondary">
            Cancel
          </button>
          <button onClick={onConfirm} className={`flex-1 ${confirmClass}`}>
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
