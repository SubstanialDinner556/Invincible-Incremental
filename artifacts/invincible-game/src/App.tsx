import { useState, useEffect, useRef } from "react";
import { MainMenu } from "@/pages/MainMenu";
import { CharacterCreate } from "@/pages/CharacterCreate";
import { Hub } from "@/pages/Hub";
import { Battle } from "@/pages/Battle";
import { Training } from "@/pages/Training";
import { SkillTree } from "@/pages/SkillTree";
import { Story } from "@/pages/Story";
import { loadAllSlots, saveSlot } from "@/lib/storage";
import { playUiClick } from "@/lib/sfx";
import type { SaveSlot } from "@/types/game";

type Screen =
  | "menu"
  | "create"
  | "hub"
  | "battle"
  | "train"
  | "skill_tree"
  | "story";

function App() {
  const [screen, setScreen] = useState<Screen>("menu");
  const [slot, setSlot] = useState<SaveSlot | null>(null);
  const [newSlotId, setNewSlotId] = useState<number>(0);
  const slotRef = useRef<SaveSlot | null>(null);

  const handleSlotUpdate = (updated: SaveSlot) => {
    slotRef.current = updated;
    setSlot(updated);
    saveSlot(updated);
  };

  const screenRef = useRef(screen);
  screenRef.current = screen;
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const s = screenRef.current;
      if (s === "battle" || s === "story") return;
      const t = e.target as HTMLElement;
      if (t.closest("button, [role='button'], a, .card-base")) {
        playUiClick();
      }
    };
    document.addEventListener("pointerdown", handler, { passive: true });
    return () => document.removeEventListener("pointerdown", handler);
  }, []);

  // Global auto-train interval — directly applies stats every 2s
  useEffect(() => {
    const interval = setInterval(() => {
      const s = slotRef.current;
      if (!s || !s.autoTrain || s.level < 10) return;

      // Burnout: if currently in cooldown, skip
      if (s.autoTrainBurnoutUntil && Date.now() < s.autoTrainBurnoutUntil) return;

      // Burnout trigger: all stats hit 50+ and burnout hasn't been triggered yet
      const allBurned =
        s.trainedStats.strength >= 50 &&
        s.trainedStats.defense  >= 50 &&
        s.trainedStats.speed    >= 50;
      const recentlyLeveled = s.lastLevelAt && Date.now() - s.lastLevelAt < 60000;
      const IDLE_DISABLE_MS = recentlyLeveled ? 5 * 60 * 1000 : 15 * 60 * 1000;
      if (s.lastLevelAt && Date.now() - s.lastLevelAt > IDLE_DISABLE_MS) {
        const idleOff: SaveSlot = { ...s, autoTrain: false };
        slotRef.current = idleOff;
        setSlot({ ...idleOff });
        saveSlot(idleOff);
        return;
      }

      if (allBurned && !s.autoTrainBurnoutTriggered) {
        const burned: SaveSlot = {
          ...s,
          autoTrainBurnoutUntil: Date.now() + 240000,
          autoTrainBurnoutTriggered: true,
        };
        slotRef.current = burned;
        setSlot({ ...burned });
        saveSlot(burned);
        return;
      }

      const updated: SaveSlot = {
        ...s,
        trainedStats: {
          strength: s.trainedStats.strength + 1,
          defense:  s.trainedStats.defense + 1,
          speed:    s.trainedStats.speed + 1,
        },
        autoTrainPending: { strength: 0, defense: 0, speed: 0 },
      };
      slotRef.current = updated;
      setSlot({ ...updated });
      saveSlot(updated);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleLoad = (s: SaveSlot) => {
    slotRef.current = s;
    setSlot(s);
    setScreen("hub");
  };

  const handleNew = (id: number) => {
    setNewSlotId(id);
    setScreen("create");
  };

  const handleCreated = (s: SaveSlot) => {
    slotRef.current = s;
    setSlot(s);
    setScreen("hub");
  };

  if (screen === "menu") {
    return <MainMenu onLoad={handleLoad} onNew={handleNew} />;
  }

  if (screen === "create") {
    return (
      <CharacterCreate
        slotId={newSlotId}
        onCreated={handleCreated}
        onBack={() => setScreen("menu")}
      />
    );
  }

  if (!slot) {
    setScreen("menu");
    return null;
  }

  if (screen === "hub") {
    return (
      <Hub
        slot={slot}
        onSlotUpdate={handleSlotUpdate}
        onBattle={() => setScreen("battle")}
        onTrain={() => setScreen("train")}
        onSkillTree={() => setScreen("skill_tree")}
        onStory={() => setScreen("story")}
        onBack={() => setScreen("menu")}
      />
    );
  }

  if (screen === "battle") {
    return (
      <Battle
        slot={slot}
        onSlotUpdate={handleSlotUpdate}
        onExit={() => setScreen("hub")}
      />
    );
  }

  if (screen === "train") {
    return (
      <Training
        slot={slot}
        onSlotUpdate={handleSlotUpdate}
        onExit={() => setScreen("hub")}
      />
    );
  }

  if (screen === "skill_tree") {
    return (
      <SkillTree
        slot={slot}
        onSlotUpdate={handleSlotUpdate}
        onExit={() => setScreen("hub")}
      />
    );
  }

  if (screen === "story") {
    return (
      <Story
        slot={slot}
        onSlotUpdate={handleSlotUpdate}
        onExit={() => setScreen("hub")}
      />
    );
  }

  return null;
}

export default App;
