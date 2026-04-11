import type { HairStyle, HairSides, BodyType } from "@/types/game";

// ─── ENEMY SPRITE ─────────────────────────────────────────────────────────────

interface EnemySpriteProps {
  type: string;
  size?: number;
  shake?: boolean;
  dead?: boolean;
  skinTone?: string;
  hairTone?: string;
}

// Shared Viltrumite white outfit + gray waist cloth
function ViltrumiteBody({ skin, hair }: { skin: string; hair: string }) {
  const WHITE = "#f0f0f0";
  const WHITE_SHADE = "#d8dfe2";
  const SASH = "#8c9fa6";
  const SASH_DARK = "#6b7d83";

  return (
    <>
      {/* Short hair */}
      <rect x="13" y="3" width="6" height="2" fill={hair}/>
      <rect x="11" y="5" width="10" height="2" fill={hair}/>
      <rect x="10" y="7" width="12" height="1" fill={hair}/>
      <rect x="10" y="7" width="1" height="4" fill={hair}/>
      <rect x="21" y="7" width="1" height="4" fill={hair}/>
      {/* Face */}
      <rect x="10" y="7" width="12" height="8" fill={skin}/>
      {/* Ears — medium size */}
      <rect x="8" y="10" width="2" height="3" fill={skin}/>
      <rect x="22" y="10" width="2" height="3" fill={skin}/>
      {/* Eyes */}
      <rect x="11" y="10" width="3" height="2" fill="#1a1a2e"/>
      <rect x="18" y="10" width="3" height="2" fill="#1a1a2e"/>
      <rect x="12" y="11" width="2" height="1" fill="#74b9ff"/>
      <rect x="19" y="11" width="2" height="1" fill="#74b9ff"/>
      {/* Frown/Stern mouth */}
      <rect x="13" y="14" width="6" height="1" fill="#922b21"/>
      {/* Neck */}
      <rect x="14" y="15" width="4" height="2" fill={skin}/>
      {/* Shoulders — wide white */}
      <rect x="8" y="16" width="16" height="2" fill={WHITE}/>
      {/* Chest */}
      <rect x="10" y="18" width="12" height="4" fill={WHITE}/>
      {/* Gray suit seam lines */}
      <rect x="15" y="18" width="2" height="3" fill={WHITE_SHADE}/>
      <rect x="8" y="16" width="16" height="1" fill={WHITE_SHADE}/>
      {/* Gray waistband */}
      <rect x="9" y="22" width="14" height="2" fill={SASH}/>
      {/* Gray front cloth / waist skirt panel */}
      <rect x="12" y="24" width="8" height="5" fill={SASH}/>
      {/* Center fold line */}
      <rect x="15" y="24" width="2" height="4" fill={SASH_DARK}/>
      {/* Side cloth tabs at waist */}
      <rect x="9" y="22" width="3" height="3" fill={SASH_DARK}/>
      <rect x="20" y="22" width="3" height="3" fill={SASH_DARK}/>
      {/* Arms — white */}
      <rect x="7" y="17" width="2" height="7" fill={WHITE}/>
      <rect x="23" y="17" width="2" height="7" fill={WHITE}/>
      {/* Forearms with skin gap */}
      <rect x="5" y="18" width="2" height="6" fill={WHITE}/>
      <rect x="25" y="18" width="2" height="6" fill={WHITE}/>
      {/* Hands/fists */}
      <rect x="5" y="24" width="3" height="2" fill={skin}/>
      <rect x="24" y="24" width="3" height="2" fill={skin}/>
      {/* Legs — white */}
      <rect x="10" y="29" width="4" height="3" fill={WHITE}/>
      <rect x="18" y="29" width="4" height="3" fill={WHITE}/>
      {/* Boot cuffs */}
      <rect x="10" y="31" width="4" height="1" fill={WHITE_SHADE}/>
      <rect x="18" y="31" width="4" height="1" fill={WHITE_SHADE}/>
    </>
  );
}

export function EnemySprite({ type, size = 120, shake = false, dead = false, skinTone, hairTone }: EnemySpriteProps) {
  const s = size;
  const opacity = dead ? 0.3 : 1;
  const cls = shake ? "battle-shake" : "";

  if (type === "Skrawler") {
    return (
      <svg width={s} height={s} viewBox="0 0 32 32" style={{ imageRendering: "pixelated", opacity }} className={cls}>
        <rect x="10" y="8" width="12" height="10" fill="#e67e22"/>
        <rect x="8" y="10" width="16" height="6" fill="#e67e22"/>
        <rect x="11" y="10" width="3" height="3" fill="#c0392b"/>
        <rect x="18" y="10" width="3" height="3" fill="#c0392b"/>
        <rect x="12" y="11" width="2" height="2" fill="#f39c12"/>
        <rect x="19" y="11" width="2" height="2" fill="#f39c12"/>
        <rect x="13" y="15" width="2" height="2" fill="#ecf0f1"/>
        <rect x="16" y="15" width="2" height="2" fill="#ecf0f1"/>
        <rect x="11" y="5" width="2" height="3" fill="#d35400"/>
        <rect x="15" y="3" width="2" height="5" fill="#d35400"/>
        <rect x="19" y="5" width="2" height="3" fill="#d35400"/>
        <rect x="6" y="10" width="2" height="5" fill="#e67e22"/>
        <rect x="4" y="8" width="2" height="2" fill="#d35400"/>
        <rect x="24" y="10" width="2" height="5" fill="#e67e22"/>
        <rect x="26" y="8" width="2" height="2" fill="#d35400"/>
        <rect x="4" y="14" width="2" height="2" fill="#d35400"/>
        <rect x="2" y="13" width="2" height="2" fill="#d35400"/>
        <rect x="26" y="14" width="2" height="2" fill="#d35400"/>
        <rect x="28" y="13" width="2" height="2" fill="#d35400"/>
        <rect x="10" y="18" width="3" height="5" fill="#d35400"/>
        <rect x="19" y="18" width="3" height="5" fill="#d35400"/>
        <rect x="9" y="22" width="4" height="2" fill="#d35400"/>
        <rect x="19" y="22" width="4" height="2" fill="#d35400"/>
      </svg>
    );
  }

  if (type === "Critter") {
    return (
      <svg width={s} height={s} viewBox="0 0 32 32" style={{ imageRendering: "pixelated", opacity }} className={cls}>
        <rect x="11" y="9" width="10" height="9" fill="#27ae60"/>
        <rect x="9" y="11" width="14" height="5" fill="#2ecc71"/>
        <rect x="12" y="10" width="8" height="1" fill="#1e8449"/>
        <rect x="11" y="12" width="10" height="1" fill="#1e8449"/>
        <rect x="11" y="11" width="3" height="3" fill="#c0392b"/>
        <rect x="18" y="11" width="3" height="3" fill="#c0392b"/>
        <rect x="12" y="12" width="1" height="1" fill="#f1c40f"/>
        <rect x="19" y="12" width="1" height="1" fill="#f1c40f"/>
        <rect x="13" y="17" width="2" height="3" fill="#1e8449"/>
        <rect x="17" y="17" width="2" height="3" fill="#1e8449"/>
        <rect x="13" y="5" width="1" height="4" fill="#27ae60"/>
        <rect x="12" y="4" width="2" height="2" fill="#27ae60"/>
        <rect x="18" y="5" width="1" height="4" fill="#27ae60"/>
        <rect x="18" y="4" width="2" height="2" fill="#27ae60"/>
        <rect x="5" y="11" width="4" height="2" fill="#2ecc71"/>
        <rect x="5" y="13" width="4" height="2" fill="#27ae60"/>
        <rect x="5" y="15" width="4" height="2" fill="#2ecc71"/>
        <rect x="23" y="11" width="4" height="2" fill="#2ecc71"/>
        <rect x="23" y="13" width="4" height="2" fill="#27ae60"/>
        <rect x="23" y="15" width="4" height="2" fill="#2ecc71"/>
        <rect x="3" y="11" width="2" height="2" fill="#1e8449"/>
        <rect x="3" y="15" width="2" height="2" fill="#1e8449"/>
        <rect x="27" y="11" width="2" height="2" fill="#1e8449"/>
        <rect x="27" y="15" width="2" height="2" fill="#1e8449"/>
      </svg>
    );
  }

  // ── All Viltrumite types ──────────────────────────────────────────────────
  const skin = skinTone ?? "#e8d5b7";
  const hair = hairTone ?? "#1a1a2e";

  if (type === "Rogue Viltrumite") {
    return (
      <svg width={s} height={s} viewBox="0 0 32 32" style={{ imageRendering: "pixelated", opacity }} className={cls}>
        <ViltrumiteBody skin={skin} hair={hair}/>
      </svg>
    );
  }

  if (type === "Battle-Hardened Viltrumite") {
    // Has mohawk hair + purple armor plates over the white suit
    const ARM = "#7d3c98";
    const ARM_LIGHT = "#9b59b6";
    const moHair = hair;
    return (
      <svg width={s} height={s} viewBox="0 0 32 32" style={{ imageRendering: "pixelated", opacity }} className={cls}>
        <ViltrumiteBody skin={skin} hair={moHair}/>
        {/* Override hair with mohawk */}
        <rect x="15" y="1" width="2" height="4" fill={moHair}/>
        <rect x="14" y="3" width="4" height="3" fill={moHair}/>
        <rect x="13" y="5" width="6" height="2" fill={moHair}/>
        {/* Battle scar */}
        <rect x="13" y="9" width="1" height="4" fill="#c0392b"/>
        {/* Purple shoulder pauldrons */}
        <rect x="6" y="16" width="3" height="5" fill={ARM}/>
        <rect x="23" y="16" width="3" height="5" fill={ARM}/>
        <rect x="4" y="15" width="3" height="4" fill={ARM_LIGHT}/>
        <rect x="25" y="15" width="3" height="4" fill={ARM_LIGHT}/>
        {/* Chest armor band */}
        <rect x="10" y="18" width="12" height="2" fill={ARM}/>
        {/* Gauntlets */}
        <rect x="3" y="22" width="3" height="3" fill={ARM}/>
        <rect x="26" y="22" width="3" height="3" fill={ARM}/>
        {/* Angry eyes */}
        <rect x="12" y="11" width="2" height="1" fill="#f39c12"/>
        <rect x="19" y="11" width="2" height="1" fill="#f39c12"/>
      </svg>
    );
  }

  // Nolan's Elite — dark armor over white + red accents
  const ELITE = "#1c2833";
  const RED = "#c0392b";
  return (
    <svg width={s} height={s} viewBox="0 0 32 32" style={{ imageRendering: "pixelated", opacity }} className={cls}>
      <ViltrumiteBody skin={skin} hair={hair}/>
      {/* Long swept hair override */}
      <rect x="12" y="3" width="8" height="2" fill={hair}/>
      <rect x="10" y="5" width="12" height="2" fill={hair}/>
      <rect x="8" y="7" width="3" height="8" fill={hair}/>
      {/* Heavy dark shoulder armor */}
      <rect x="5" y="15" width="4" height="7" fill={ELITE}/>
      <rect x="23" y="15" width="4" height="7" fill={ELITE}/>
      {/* Red shoulder trim */}
      <rect x="5" y="15" width="4" height="1" fill={RED}/>
      <rect x="23" y="15" width="4" height="1" fill={RED}/>
      {/* Chest plate */}
      <rect x="10" y="17" width="12" height="5" fill={ELITE}/>
      {/* Red chest stripe */}
      <rect x="15" y="17" width="2" height="5" fill={RED}/>
      {/* Gauntlets */}
      <rect x="3" y="21" width="3" height="4" fill={ELITE}/>
      <rect x="26" y="21" width="3" height="4" fill={ELITE}/>
      <rect x="3" y="21" width="3" height="1" fill={RED}/>
      <rect x="26" y="21" width="3" height="1" fill={RED}/>
      {/* Intense glowing eyes */}
      <rect x="12" y="11" width="2" height="1" fill={RED}/>
      <rect x="19" y="11" width="2" height="1" fill={RED}/>
    </svg>
  );
}

// ─── HAIR LAYER HELPERS ───────────────────────────────────────────────────────

function HairTop({ style, color }: { style: HairStyle; color: string }) {
  if (style === "bald") return null;

  if (style === "mark") {
    // Mark Grayson — short, natural, slightly swept forward
    return (
      <>
        <rect x="14" y="4" width="5" height="2" fill={color}/>
        <rect x="11" y="5" width="10" height="2" fill={color}/>
        <rect x="10" y="6" width="12" height="2" fill={color}/>
        <rect x="10" y="7" width="1" height="3" fill={color}/>
        <rect x="21" y="7" width="1" height="3" fill={color}/>
        {/* Slight front tuft */}
        <rect x="13" y="3" width="4" height="2" fill={color}/>
      </>
    );
  }

  if (style === "slickback") {
    // Slick back — flat, combed, widow's peak
    return (
      <>
        <rect x="12" y="6" width="8" height="2" fill={color}/>
        <rect x="10" y="7" width="12" height="1" fill={color}/>
        <rect x="10" y="7" width="1" height="2" fill={color}/>
        <rect x="21" y="7" width="1" height="2" fill={color}/>
        {/* Widow's peak */}
        <rect x="14" y="7" width="4" height="2" fill={color}/>
        <rect x="15" y="9" width="2" height="1" fill={color}/>
      </>
    );
  }

  if (style === "buzz") {
    // Buzz cut — ultra short, uniform
    return (
      <>
        <rect x="10" y="7" width="12" height="1" fill={color}/>
        <rect x="9" y="8" width="14" height="1" fill={color}/>
        <rect x="10" y="7" width="1" height="3" fill={color}/>
        <rect x="21" y="7" width="1" height="3" fill={color}/>
      </>
    );
  }

  if (style === "spiky") {
    // Three distinct upward spikes
    return (
      <>
        {/* Center spike */}
        <rect x="15" y="1" width="2" height="2" fill={color}/>
        <rect x="14" y="3" width="4" height="2" fill={color}/>
        {/* Left spike */}
        <rect x="11" y="2" width="2" height="2" fill={color}/>
        <rect x="10" y="4" width="3" height="2" fill={color}/>
        {/* Right spike */}
        <rect x="19" y="2" width="2" height="2" fill={color}/>
        <rect x="19" y="4" width="3" height="2" fill={color}/>
        {/* All merge at base */}
        <rect x="10" y="5" width="12" height="2" fill={color}/>
        <rect x="10" y="7" width="1" height="3" fill={color}/>
        <rect x="21" y="7" width="1" height="3" fill={color}/>
      </>
    );
  }

  if (style === "swept") {
    // Side swept — diagonal from right to left
    return (
      <>
        {/* High on the right, sweeps across to left */}
        <rect x="15" y="3" width="7" height="2" fill={color}/>
        <rect x="12" y="4" width="10" height="2" fill={color}/>
        <rect x="10" y="5" width="12" height="2" fill={color}/>
        <rect x="10" y="7" width="12" height="1" fill={color}/>
        {/* Swept end hanging on left */}
        <rect x="10" y="7" width="2" height="3" fill={color}/>
        <rect x="9" y="6" width="2" height="2" fill={color}/>
      </>
    );
  }

  if (style === "wavy") {
    // Wavy — undulating top edge
    return (
      <>
        <rect x="10" y="4" width="3" height="2" fill={color}/>
        <rect x="19" y="4" width="3" height="2" fill={color}/>
        <rect x="13" y="3" width="6" height="2" fill={color}/>
        <rect x="10" y="5" width="12" height="2" fill={color}/>
        <rect x="9" y="6" width="14" height="2" fill={color}/>
        <rect x="10" y="7" width="1" height="3" fill={color}/>
        <rect x="21" y="7" width="1" height="3" fill={color}/>
        {/* Wave dips — small skin-colored gaps */}
        <rect x="13" y="4" width="2" height="1" fill="transparent"/>
      </>
    );
  }

  if (style === "curly") {
    // Curly afro — big, round, voluminous
    return (
      <>
        <rect x="13" y="2" width="6" height="2" fill={color}/>
        <rect x="10" y="3" width="12" height="2" fill={color}/>
        <rect x="8"  y="4" width="16" height="2" fill={color}/>
        <rect x="8"  y="5" width="16" height="2" fill={color}/>
        <rect x="9"  y="6" width="14" height="2" fill={color}/>
        <rect x="10" y="7" width="12" height="1" fill={color}/>
        {/* Small curly texture bumps */}
        <rect x="10" y="3" width="2" height="1" fill={color + "99"}/>
        <rect x="15" y="2" width="2" height="1" fill={color + "99"}/>
        <rect x="20" y="3" width="2" height="1" fill={color + "99"}/>
      </>
    );
  }

  if (style === "mohawk") {
    return (
      <>
        <rect x="15" y="1" width="2" height="3" fill={color}/>
        <rect x="14" y="3" width="4" height="2" fill={color}/>
        <rect x="13" y="5" width="6" height="2" fill={color}/>
        <rect x="12" y="7" width="8" height="1" fill={color}/>
        <rect x="10" y="7" width="2" height="2" fill={color}/>
        <rect x="20" y="7" width="2" height="2" fill={color}/>
      </>
    );
  }

  return null;
}

function HairSideLayer({ sides, color, baseY = 7 }: { sides: HairSides; color: string; baseY?: number }) {
  if (sides === "none") return null;

  if (sides === "short") {
    return (
      <>
        <rect x="9" y={baseY} width="2" height="3" fill={color}/>
        <rect x="21" y={baseY} width="2" height="3" fill={color}/>
      </>
    );
  }

  if (sides === "long") {
    return (
      <>
        <rect x="8" y={baseY} width="2" height="10" fill={color}/>
        <rect x="22" y={baseY} width="2" height="10" fill={color}/>
        <rect x="8" y={baseY + 9} width="3" height="2" fill={color}/>
        <rect x="21" y={baseY + 9} width="3" height="2" fill={color}/>
      </>
    );
  }

  if (sides === "wavy") {
    return (
      <>
        <rect x="8"  y={baseY}      width="2" height="4" fill={color}/>
        <rect x="7"  y={baseY + 4}  width="3" height="3" fill={color}/>
        <rect x="8"  y={baseY + 7}  width="2" height="4" fill={color}/>
        <rect x="22" y={baseY}      width="2" height="4" fill={color}/>
        <rect x="22" y={baseY + 4}  width="3" height="3" fill={color}/>
        <rect x="22" y={baseY + 7}  width="2" height="4" fill={color}/>
      </>
    );
  }

  if (sides === "curly") {
    return (
      <>
        <rect x="7"  y={baseY}     width="3" height="4" fill={color}/>
        <rect x="8"  y={baseY + 4} width="2" height="3" fill={color}/>
        <rect x="7"  y={baseY + 2} width="2" height="2" fill={color + "aa"}/>
        <rect x="22" y={baseY}     width="3" height="4" fill={color}/>
        <rect x="22" y={baseY + 4} width="2" height="3" fill={color}/>
        <rect x="23" y={baseY + 2} width="2" height="2" fill={color + "aa"}/>
      </>
    );
  }

  return null;
}

// ─── PLAYER AVATAR ────────────────────────────────────────────────────────────

export interface PlayerAvatarProps {
  size?: number;
  race?: string | null;
  hairStyle?: string;
  hairSides?: string;
  hairColor?: string;
  eyeColor?: string;
  bodyType?: string;
  skinColor?: string;
}

const RACE_SKIN: Record<string, string> = {
  Viltrumite: "#e8d5b7",
  Thraxan: "#8e44ad",
  "Half-Viltrumite": "#e8d5b7",
};

const RACE_SUIT_MAIN: Record<string, string> = {
  Viltrumite: "#c0392b",
  Thraxan: "#6c3483",
  "Half-Viltrumite": "#1a5276",
};

const RACE_SUIT_DARK: Record<string, string> = {
  Viltrumite: "#922b21",
  Thraxan: "#4a235a",
  "Half-Viltrumite": "#154360",
};

const RACE_SUIT_ACCENT: Record<string, string> = {
  Viltrumite: "#f39c12",
  Thraxan: "#9b59b6",
  "Half-Viltrumite": "#2980b9",
};

export function PlayerAvatar({
  size = 120,
  race,
  hairStyle = "mark",
  hairSides = "none",
  hairColor = "#1a1a2e",
  eyeColor = "#74b9ff",
  bodyType = "standard",
  skinColor,
}: PlayerAvatarProps) {
  const s = size;
  const skin = skinColor ?? (race ? RACE_SKIN[race] ?? "#e8d5b7" : "#e8d5b7");
  const suitMain = race ? RACE_SUIT_MAIN[race] ?? "#c0392b" : "#c0392b";
  const suitDark = race ? RACE_SUIT_DARK[race] ?? "#922b21" : "#922b21";
  const suitAccent = race ? RACE_SUIT_ACCENT[race] ?? "#f39c12" : "#f39c12";

  const bx = bodyType === "lean" ? 11 : bodyType === "bulky" ? 9 : 10;
  const bw = bodyType === "lean" ? 10 : bodyType === "bulky" ? 14 : 12;
  const armX = bodyType === "bulky" ? 6 : bodyType === "lean" ? 9 : 8;

  const hs = (hairStyle || "mark") as HairStyle;
  const hsd = (hairSides || "none") as HairSides;

  return (
    <svg width={s} height={s} viewBox="0 0 32 32" style={{ imageRendering: "pixelated" }}>

      {/* Long sides drawn BEHIND face */}
      {(hsd === "long" || hsd === "wavy" || hsd === "curly") && (
        <HairSideLayer sides={hsd} color={hairColor}/>
      )}

      {/* Face / head */}
      <rect x="10" y="7" width="12" height="8" fill={skin}/>
      {/* Cheeks */}
      <rect x="8"  y="9" width="2" height="5" fill={skin}/>
      <rect x="22" y="9" width="2" height="5" fill={skin}/>
      {/* Ears — medium */}
      <rect x="8"  y="10" width="2" height="3" fill={skin}/>
      <rect x="22" y="10" width="2" height="3" fill={skin}/>

      {/* Hair — drawn over face */}
      <HairTop style={hs} color={hairColor}/>

      {/* Short sides drawn OVER face sides */}
      {(hsd === "short") && (
        <HairSideLayer sides={hsd} color={hairColor}/>
      )}

      {/* Eyes */}
      <rect x="11" y="10" width="3" height="2" fill="#1a1a2e"/>
      <rect x="18" y="10" width="3" height="2" fill="#1a1a2e"/>
      <rect x="12" y="11" width="2" height="1" fill={eyeColor}/>
      <rect x="19" y="11" width="2" height="1" fill={eyeColor}/>

      {/* Nose */}
      <rect x="15" y="12" width="2" height="1" fill={skin === "#8e44ad" ? "#6c3483" : "#c8a07a"}/>

      {/* Mouth */}
      <rect x="13" y="14" width="6" height="1" fill="#c0392b"/>

      {/* Neck */}
      <rect x="14" y="15" width="4" height="2" fill={skin}/>

      {/* Body */}
      <rect x={bx} y="17" width={bw} height="8" fill={suitMain}/>
      <rect x={bx} y="17" width={bw} height="2" fill={suitDark}/>
      <rect x="15" y="19" width="2" height="6" fill={suitAccent}/>

      {/* Bulky shoulder pads */}
      {bodyType === "bulky" && (
        <>
          <rect x="9"  y="17" width="2" height="3" fill={suitDark}/>
          <rect x="21" y="17" width="2" height="3" fill={suitDark}/>
        </>
      )}

      {/* Arms */}
      <rect x={armX}           y="18" width="2" height="6" fill={skin}/>
      <rect x={32 - armX - 2}  y="18" width="2" height="6" fill={skin}/>
      <rect x={armX - 2}        y="18" width="2" height="6" fill={suitMain}/>
      <rect x={32 - armX}       y="18" width="2" height="6" fill={suitMain}/>

      {/* Legs */}
      <rect x={bx + 1}                       y="25" width={Math.floor(bw / 2) - 1} height="6" fill={suitDark}/>
      <rect x={bx + Math.floor(bw / 2) + 1}  y="25" width={Math.floor(bw / 2) - 1} height="6" fill={suitDark}/>
    </svg>
  );
}
