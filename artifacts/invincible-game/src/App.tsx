import { useState, useEffect, useRef } from "react";
import { MainMenu } from "@/pages/MainMenu";
import { CharacterCreate } from "@/pages/CharacterCreate";
import { Hub } from "@/pages/Hub";
import { Battle } from "@/pages/Battle";
import { Training } from "@/pages/Training";
import { SkillTree } from "@/pages/SkillTree";
import { Story } from "@/pages/Story";
import { loadAllSlots, saveSlot } from "@/lib/storage";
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

  // Global auto-train interval — keeps running on any screen
  useEffect(() => {
    const interval = setInterval(() => {
      const s = slotRef.current;
      if (!s || !s.autoTrain || s.level < 10) return;
      const cap = s.level * 5; // pending queue cap per stat
      const addFor = (stat: "strength" | "defense" | "speed") =>
        s.autoTrainPending[stat] < cap
          ? s.autoTrainPending[stat] + 1
          : s.autoTrainPending[stat];
      const updated: SaveSlot = {
        ...s,
        autoTrainPending: {
          strength: addFor("strength"),
          defense:  addFor("defense"),
          speed:    addFor("speed"),
        },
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
