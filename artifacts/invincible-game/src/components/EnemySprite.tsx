import type { HairStyle, BodyType } from "@/types/game";

interface EnemySpriteProps {
  type: string;
  size?: number;
  shake?: boolean;
  dead?: boolean;
  skinTone?: string;
  hairTone?: string;
}

export function EnemySprite({ type, size = 120, shake = false, dead = false, skinTone, hairTone }: EnemySpriteProps) {
  const s = size;
  const opacity = dead ? 0.3 : 1;

  if (type === "Skrawler") {
    return (
      <svg width={s} height={s} viewBox="0 0 32 32" style={{ imageRendering: "pixelated", opacity }}
        className={shake ? "battle-shake" : ""}>
        {/* Body */}
        <rect x="10" y="8" width="12" height="10" fill="#e67e22"/>
        <rect x="8" y="10" width="16" height="6" fill="#e67e22"/>
        {/* Eyes */}
        <rect x="11" y="10" width="3" height="3" fill="#c0392b"/>
        <rect x="18" y="10" width="3" height="3" fill="#c0392b"/>
        <rect x="12" y="11" width="2" height="2" fill="#f39c12"/>
        <rect x="19" y="11" width="2" height="2" fill="#f39c12"/>
        {/* Teeth */}
        <rect x="13" y="15" width="2" height="2" fill="#ecf0f1"/>
        <rect x="16" y="15" width="2" height="2" fill="#ecf0f1"/>
        {/* Spikes on top */}
        <rect x="11" y="5" width="2" height="3" fill="#d35400"/>
        <rect x="15" y="3" width="2" height="5" fill="#d35400"/>
        <rect x="19" y="5" width="2" height="3" fill="#d35400"/>
        {/* Arms */}
        <rect x="6" y="10" width="2" height="5" fill="#e67e22"/>
        <rect x="4" y="8" width="2" height="2" fill="#d35400"/>
        <rect x="24" y="10" width="2" height="5" fill="#e67e22"/>
        <rect x="26" y="8" width="2" height="2" fill="#d35400"/>
        {/* Claws */}
        <rect x="4" y="14" width="2" height="2" fill="#d35400"/>
        <rect x="2" y="13" width="2" height="2" fill="#d35400"/>
        <rect x="26" y="14" width="2" height="2" fill="#d35400"/>
        <rect x="28" y="13" width="2" height="2" fill="#d35400"/>
        {/* Legs */}
        <rect x="10" y="18" width="3" height="5" fill="#d35400"/>
        <rect x="19" y="18" width="3" height="5" fill="#d35400"/>
        <rect x="9" y="22" width="4" height="2" fill="#d35400"/>
        <rect x="19" y="22" width="4" height="2" fill="#d35400"/>
      </svg>
    );
  }

  if (type === "Critter") {
    return (
      <svg width={s} height={s} viewBox="0 0 32 32" style={{ imageRendering: "pixelated", opacity }}
        className={shake ? "battle-shake" : ""}>
        {/* Shell/body */}
        <rect x="11" y="9" width="10" height="9" fill="#27ae60"/>
        <rect x="9" y="11" width="14" height="5" fill="#2ecc71"/>
        {/* Shell pattern */}
        <rect x="12" y="10" width="8" height="1" fill="#1e8449"/>
        <rect x="11" y="12" width="10" height="1" fill="#1e8449"/>
        {/* Eyes */}
        <rect x="11" y="11" width="3" height="3" fill="#c0392b"/>
        <rect x="18" y="11" width="3" height="3" fill="#c0392b"/>
        <rect x="12" y="12" width="1" height="1" fill="#f1c40f"/>
        <rect x="19" y="12" width="1" height="1" fill="#f1c40f"/>
        {/* Mandibles */}
        <rect x="13" y="17" width="2" height="3" fill="#1e8449"/>
        <rect x="17" y="17" width="2" height="3" fill="#1e8449"/>
        {/* Antennae */}
        <rect x="13" y="5" width="1" height="4" fill="#27ae60"/>
        <rect x="12" y="4" width="2" height="2" fill="#27ae60"/>
        <rect x="18" y="5" width="1" height="4" fill="#27ae60"/>
        <rect x="18" y="4" width="2" height="2" fill="#27ae60"/>
        {/* Legs - 3 pairs */}
        <rect x="5" y="11" width="4" height="2" fill="#2ecc71"/>
        <rect x="5" y="13" width="4" height="2" fill="#27ae60"/>
        <rect x="5" y="15" width="4" height="2" fill="#2ecc71"/>
        <rect x="23" y="11" width="4" height="2" fill="#2ecc71"/>
        <rect x="23" y="13" width="4" height="2" fill="#27ae60"/>
        <rect x="23" y="15" width="4" height="2" fill="#2ecc71"/>
        {/* Feet */}
        <rect x="3" y="11" width="2" height="2" fill="#1e8449"/>
        <rect x="3" y="15" width="2" height="2" fill="#1e8449"/>
        <rect x="27" y="11" width="2" height="2" fill="#1e8449"/>
        <rect x="27" y="15" width="2" height="2" fill="#1e8449"/>
      </svg>
    );
  }

  // Viltrumite types — white outfit, randomized skin/hair
  const skin = skinTone ?? "#e8d5b7";
  const hair = hairTone ?? "#1a1a2e";
  const outfit = "#e8e8e8";
  const outfitShade = "#c8c8c8";

  if (type === "Rogue Viltrumite") {
    return (
      <svg width={s} height={s} viewBox="0 0 32 32" style={{ imageRendering: "pixelated", opacity }}
        className={shake ? "battle-shake" : ""}>
        {/* Short hair */}
        <rect x="12" y="4" width="8" height="2" fill={hair}/>
        <rect x="10" y="6" width="12" height="2" fill={hair}/>
        <rect x="10" y="8" width="2" height="3" fill={hair}/>
        <rect x="20" y="8" width="2" height="3" fill={hair}/>
        {/* Face */}
        <rect x="10" y="8" width="12" height="8" fill={skin}/>
        <rect x="8" y="9" width="2" height="6" fill={skin}/>
        <rect x="22" y="9" width="2" height="6" fill={skin}/>
        {/* Eyes */}
        <rect x="11" y="11" width="3" height="2" fill="#2c3e50"/>
        <rect x="18" y="11" width="3" height="2" fill="#2c3e50"/>
        <rect x="12" y="12" width="2" height="1" fill="#3498db"/>
        <rect x="19" y="12" width="2" height="1" fill="#3498db"/>
        {/* Frown */}
        <rect x="13" y="14" width="6" height="1" fill="#c0392b"/>
        {/* White outfit torso */}
        <rect x="10" y="16" width="12" height="9" fill={outfit}/>
        <rect x="10" y="16" width="12" height="2" fill={outfitShade}/>
        {/* Outfit detail line */}
        <rect x="15" y="18" width="2" height="6" fill={outfitShade}/>
        {/* Bare arms (skin) */}
        <rect x="8" y="17" width="2" height="7" fill={skin}/>
        <rect x="22" y="17" width="2" height="7" fill={skin}/>
        {/* Arm guards */}
        <rect x="6" y="17" width="2" height="7" fill={outfit}/>
        <rect x="24" y="17" width="2" height="7" fill={outfit}/>
        {/* Legs */}
        <rect x="11" y="25" width="4" height="6" fill={outfitShade}/>
        <rect x="17" y="25" width="4" height="6" fill={outfitShade}/>
        <rect x="10" y="23" width="2" height="2" fill={outfit}/>
        <rect x="20" y="23" width="2" height="2" fill={outfit}/>
        {/* Hair side strands */}
        <rect x="10" y="8" width="2" height="3" fill={hair}/>
        <rect x="20" y="8" width="2" height="3" fill={hair}/>
      </svg>
    );
  }

  if (type === "Battle-Hardened Viltrumite") {
    const armorColor = "#8e44ad";
    const armorLight = "#9b59b6";
    return (
      <svg width={s} height={s} viewBox="0 0 32 32" style={{ imageRendering: "pixelated", opacity }}
        className={shake ? "battle-shake" : ""}>
        {/* Mohawk hair */}
        <rect x="15" y="2" width="2" height="4" fill={hair}/>
        <rect x="14" y="4" width="4" height="2" fill={hair}/>
        <rect x="13" y="6" width="6" height="2" fill={hair}/>
        {/* Face */}
        <rect x="11" y="7" width="10" height="8" fill={skin}/>
        <rect x="9" y="8" width="2" height="6" fill={skin}/>
        <rect x="21" y="8" width="2" height="6" fill={skin}/>
        {/* Battle scar */}
        <rect x="14" y="9" width="1" height="4" fill="#c0392b"/>
        {/* Eyes */}
        <rect x="11" y="10" width="3" height="2" fill="#1a1a2e"/>
        <rect x="18" y="10" width="3" height="2" fill="#1a1a2e"/>
        <rect x="12" y="11" width="2" height="1" fill="#f39c12"/>
        <rect x="19" y="11" width="2" height="1" fill="#f39c12"/>
        {/* Determined mouth */}
        <rect x="13" y="13" width="6" height="1" fill="#922b21"/>
        {/* Armor plates over white */}
        <rect x="9" y="15" width="14" height="10" fill={outfit}/>
        <rect x="9" y="15" width="14" height="2" fill={armorColor}/>
        <rect x="9" y="21" width="14" height="2" fill={armorColor}/>
        {/* Shoulder pauldrons */}
        <rect x="7" y="15" width="2" height="6" fill={armorColor}/>
        <rect x="23" y="15" width="2" height="6" fill={armorColor}/>
        <rect x="5" y="14" width="2" height="5" fill={armorLight}/>
        <rect x="25" y="14" width="2" height="5" fill={armorLight}/>
        {/* Arms */}
        <rect x="7" y="21" width="2" height="4" fill={skin}/>
        <rect x="23" y="21" width="2" height="4" fill={skin}/>
        {/* Gauntlets */}
        <rect x="5" y="22" width="2" height="4" fill={armorColor}/>
        <rect x="25" y="22" width="2" height="4" fill={armorColor}/>
        {/* Armor detail */}
        <rect x="15" y="17" width="2" height="4" fill={armorColor}/>
        {/* Legs */}
        <rect x="11" y="25" width="4" height="6" fill={outfitShade}/>
        <rect x="17" y="25" width="4" height="6" fill={outfitShade}/>
        <rect x="9" y="24" width="2" height="2" fill={armorColor}/>
        <rect x="21" y="24" width="2" height="2" fill={armorColor}/>
      </svg>
    );
  }

  // Nolan's Elite
  const eliteArmor = "#1a2a3a";
  const eliteAccent = "#c0392b";
  return (
    <svg width={s} height={s} viewBox="0 0 32 32" style={{ imageRendering: "pixelated", opacity }}
      className={shake ? "battle-shake" : ""}>
      {/* Long swept hair */}
      <rect x="13" y="3" width="6" height="2" fill={hair}/>
      <rect x="11" y="5" width="10" height="2" fill={hair}/>
      <rect x="10" y="7" width="12" height="2" fill={hair}/>
      <rect x="8" y="7" width="2" height="8" fill={hair}/>
      <rect x="22" y="7" width="2" height="4" fill={hair}/>
      {/* Face */}
      <rect x="10" y="8" width="12" height="8" fill={skin}/>
      <rect x="22" y="9" width="2" height="5" fill={skin}/>
      {/* Intense eyes */}
      <rect x="11" y="10" width="3" height="2" fill="#1a1a2e"/>
      <rect x="18" y="10" width="3" height="2" fill="#1a1a2e"/>
      <rect x="12" y="11" width="2" height="1" fill={eliteAccent}/>
      <rect x="19" y="11" width="2" height="1" fill={eliteAccent}/>
      {/* Stern mouth */}
      <rect x="14" y="14" width="4" height="1" fill="#7f8c8d"/>
      {/* Full elite armor over white base */}
      <rect x="9" y="16" width="14" height="11" fill={outfit}/>
      <rect x="9" y="16" width="14" height="3" fill={eliteArmor}/>
      <rect x="9" y="24" width="14" height="2" fill={eliteArmor}/>
      {/* Armor accent stripe */}
      <rect x="15" y="19" width="2" height="5" fill={eliteAccent}/>
      {/* Massive pauldrons */}
      <rect x="6" y="15" width="3" height="8" fill={eliteArmor}/>
      <rect x="23" y="15" width="3" height="8" fill={eliteArmor}/>
      <rect x="4" y="14" width="2" height="6" fill={eliteAccent}/>
      <rect x="26" y="14" width="2" height="6" fill={eliteAccent}/>
      {/* Arms */}
      <rect x="6" y="23" width="3" height="4" fill={skin}/>
      <rect x="23" y="23" width="3" height="4" fill={skin}/>
      {/* Bracers */}
      <rect x="4" y="24" width="2" height="4" fill={eliteArmor}/>
      <rect x="26" y="24" width="2" height="4" fill={eliteArmor}/>
      {/* Legs */}
      <rect x="11" y="27" width="4" height="4" fill={eliteArmor}/>
      <rect x="17" y="27" width="4" height="4" fill={eliteArmor}/>
      <rect x="9" y="25" width="2" height="3" fill={eliteAccent}/>
      <rect x="21" y="25" width="2" height="3" fill={eliteAccent}/>
    </svg>
  );
}

// ─── HAIR LAYERS ──────────────────────────────────────────────────────────────
function HairShort({ color }: { color: string }) {
  return (
    <>
      <rect x="14" y="3" width="4" height="2" fill={color}/>
      <rect x="11" y="5" width="10" height="2" fill={color}/>
      <rect x="10" y="7" width="12" height="1" fill={color}/>
      <rect x="10" y="7" width="1" height="4" fill={color}/>
      <rect x="21" y="7" width="1" height="4" fill={color}/>
    </>
  );
}

function HairLong({ color }: { color: string }) {
  return (
    <>
      <rect x="14" y="3" width="4" height="2" fill={color}/>
      <rect x="11" y="5" width="10" height="2" fill={color}/>
      <rect x="10" y="7" width="12" height="1" fill={color}/>
      <rect x="8" y="7" width="3" height="10" fill={color}/>
      <rect x="21" y="7" width="3" height="10" fill={color}/>
      <rect x="8" y="17" width="4" height="2" fill={color}/>
      <rect x="20" y="17" width="4" height="2" fill={color}/>
    </>
  );
}

function HairMohawk({ color }: { color: string }) {
  return (
    <>
      <rect x="15" y="1" width="2" height="6" fill={color}/>
      <rect x="14" y="4" width="4" height="3" fill={color}/>
      <rect x="13" y="6" width="6" height="2" fill={color}/>
      <rect x="10" y="7" width="2" height="3" fill={color}/>
      <rect x="20" y="7" width="2" height="3" fill={color}/>
    </>
  );
}

function HairCurly({ color }: { color: string }) {
  const light = color + "cc";
  return (
    <>
      <rect x="10" y="3" width="4" height="2" fill={color}/>
      <rect x="18" y="3" width="4" height="2" fill={color}/>
      <rect x="9" y="5" width="6" height="3" fill={color}/>
      <rect x="17" y="5" width="6" height="3" fill={color}/>
      <rect x="10" y="7" width="12" height="2" fill={color}/>
      <rect x="10" y="7" width="1" height="4" fill={color}/>
      <rect x="21" y="7" width="1" height="4" fill={color}/>
      <rect x="10" y="4" width="2" height="2" fill={light}/>
      <rect x="19" y="4" width="2" height="2" fill={light}/>
    </>
  );
}

// ─── PLAYER AVATAR ────────────────────────────────────────────────────────────
export interface PlayerAvatarProps {
  size?: number;
  race?: string | null;
  hairStyle?: string;
  hairColor?: string;
  bodyType?: string;
  skinColor?: string;
}

const DEFAULT_SKIN_BY_RACE: Record<string, string> = {
  Viltrumite: "#e8d5b7",
  Thraxan: "#8e44ad",
  "Half-Viltrumite": "#e8d5b7",
};

export function PlayerAvatar({
  size = 120,
  race,
  hairStyle = "short",
  hairColor = "#1a1a2e",
  bodyType = "standard",
  skinColor,
}: PlayerAvatarProps) {
  const s = size;
  const skin = skinColor ?? (race ? DEFAULT_SKIN_BY_RACE[race] ?? "#e8d5b7" : "#e8d5b7");

  // Suit color by race
  const suitMain =
    race === "Viltrumite" ? "#c0392b" :
    race === "Thraxan" ? "#6c3483" :
    "#1a5276";
  const suitDark =
    race === "Viltrumite" ? "#922b21" :
    race === "Thraxan" ? "#4a235a" :
    "#154360";

  // Body width by type
  const bx = bodyType === "lean" ? 11 : bodyType === "bulky" ? 9 : 10;
  const bw = bodyType === "lean" ? 10 : bodyType === "bulky" ? 14 : 12;
  const armX = bodyType === "bulky" ? 6 : bodyType === "lean" ? 9 : 8;

  return (
    <svg width={s} height={s} viewBox="0 0 32 32" style={{ imageRendering: "pixelated" }}>
      {/* Hair layer behind face */}
      {hairStyle === "long" && <HairLong color={hairColor}/>}

      {/* Face */}
      <rect x="10" y="7" width="12" height="8" fill={skin}/>
      <rect x="8" y="9" width="2" height="6" fill={skin}/>
      <rect x="22" y="9" width="2" height="6" fill={skin}/>

      {/* Hair on top of face (for styles that overlay) */}
      {hairStyle === "short" && <HairShort color={hairColor}/>}
      {hairStyle === "mohawk" && <HairMohawk color={hairColor}/>}
      {hairStyle === "curly" && <HairCurly color={hairColor}/>}
      {/* bald = no hair */}

      {/* Eyes */}
      <rect x="11" y="10" width="3" height="2" fill="#1a1a2e"/>
      <rect x="18" y="10" width="3" height="2" fill="#1a1a2e"/>
      <rect x="12" y="11" width="2" height="1" fill="#74b9ff"/>
      <rect x="19" y="11" width="2" height="1" fill="#74b9ff"/>

      {/* Nose */}
      <rect x="15" y="12" width="2" height="1" fill={skin === "#8e44ad" ? "#6c3483" : "#c8a07a"}/>

      {/* Mouth */}
      <rect x="13" y="14" width="6" height="1" fill="#c0392b"/>

      {/* Body / Suit */}
      <rect x={bx} y="16" width={bw} height="9" fill={suitMain}/>
      <rect x={bx} y="16" width={bw} height="2" fill={suitDark}/>

      {/* Suit center line */}
      <rect x="15" y="18" width="2" height="7" fill={
        race === "Viltrumite" ? "#f39c12" : race === "Thraxan" ? "#9b59b6" : "#2980b9"
      }/>

      {/* Bulky extra shoulders */}
      {bodyType === "bulky" && (
        <>
          <rect x="9" y="16" width="2" height="3" fill={suitDark}/>
          <rect x="21" y="16" width="2" height="3" fill={suitDark}/>
        </>
      )}

      {/* Arms */}
      <rect x={armX} y="17" width="2" height="7" fill={skin}/>
      <rect x={32 - armX - 2} y="17" width="2" height="7" fill={skin}/>
      <rect x={armX - 2} y="17" width="2" height="7" fill={suitMain}/>
      <rect x={32 - armX} y="17" width="2" height="7" fill={suitMain}/>

      {/* Legs */}
      <rect x={bx + 1} y="25" width={Math.floor(bw / 2) - 1} height="6" fill={suitDark}/>
      <rect x={bx + Math.floor(bw / 2) + 1} y="25" width={Math.floor(bw / 2) - 1} height="6" fill={suitDark}/>
      <rect x={bx} y="24" width="2" height="2" fill={suitMain}/>
      <rect x={bx + bw - 2} y="24" width="2" height="2" fill={suitMain}/>
    </svg>
  );
}
