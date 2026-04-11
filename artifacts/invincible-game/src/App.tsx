import { useState } from "react";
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

  const handleSlotUpdate = (updated: SaveSlot) => {
    setSlot(updated);
    saveSlot(updated);
  };

  const handleLoad = (s: SaveSlot) => {
    setSlot(s);
    setScreen("hub");
  };

  const handleNew = (id: number) => {
    setNewSlotId(id);
    setScreen("create");
  };

  const handleCreated = (s: SaveSlot) => {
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
