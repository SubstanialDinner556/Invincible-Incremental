import type { HairStyle, HairSides } from "@/types/game";

// ─── ENEMY SPRITES ────────────────────────────────────────────────────────────

interface EnemySpriteProps {
  type: string;
  size?: number;
  shake?: boolean;
  dead?: boolean;
  damaged?: boolean;
  skinTone?: string;
  hairTone?: string;
}

// Shared gray waist cloth for Viltrumite types
function ViltrumiteCloth() {
  const SASH      = "#8c9fa6";
  const SASH_DARK = "#6b7d83";
  return (
    <>
      {/* Gray waistband */}
      <rect x="9" y="22" width="14" height="2" fill={SASH}/>
      {/* Front cloth panel */}
      <rect x="12" y="24" width="8" height="5" fill={SASH}/>
      {/* Center fold line */}
      <rect x="15" y="24" width="2" height="4" fill={SASH_DARK}/>
      {/* Side tabs */}
      <rect x="9"  y="22" width="3" height="3" fill={SASH_DARK}/>
      <rect x="20" y="22" width="3" height="3" fill={SASH_DARK}/>
    </>
  );
}

function ViltruDamageMarks() {
  return (
    <>
      <rect x="16" y="9"  width="2" height="4" fill="#8b0000" opacity="0.75"/>
      <rect x="11" y="18" width="3" height="2" fill="#c0392b" opacity="0.85"/>
      <rect x="18" y="20" width="2" height="1" fill="#c0392b" opacity="0.7"/>
      <rect x="14" y="17" width="2" height="1" fill="#555"/>
    </>
  );
}

export function EnemySprite({ type, size = 120, shake = false, dead = false, damaged = false, skinTone, hairTone }: EnemySpriteProps) {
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

  // ── Viltrumite types: white suit + gray cloth + randomized skin/hair ─────────
  const skin = skinTone ?? "#e8d5b7";
  const hair = hairTone ?? "#1a1a2e";
  const WHITE      = "#f0f0f0";
  const WHITE_LINE = "#8ea8b2";

  if (type === "Rogue Viltrumite") {
    return (
      <svg width={s} height={s} viewBox="0 0 32 32" style={{ imageRendering: "pixelated", opacity }} className={cls}>
        {/* Hair */}
        <rect x="13" y="3" width="6" height="2" fill={hair}/>
        <rect x="11" y="5" width="10" height="2" fill={hair}/>
        <rect x="10" y="7" width="12" height="1" fill={hair}/>
        <rect x="10" y="7" width="1" height="4" fill={hair}/>
        <rect x="21" y="7" width="1" height="4" fill={hair}/>
        {/* Face */}
        <rect x="10" y="7" width="12" height="8" fill={skin}/>
        {/* Ears — tiny nubs */}
        <rect x="9"  y="11" width="1" height="1" fill={skin}/>
        <rect x="22" y="11" width="1" height="1" fill={skin}/>
        {/* Eyes — eyelid + white sclera + colored iris */}
        <rect x="11" y="10" width="3" height="1" fill="#1a1a2e"/>
        <rect x="18" y="10" width="3" height="1" fill="#1a1a2e"/>
        <rect x="11" y="11" width="3" height="1" fill="#f8f8f8"/>
        <rect x="18" y="11" width="3" height="1" fill="#f8f8f8"/>
        <rect x="12" y="11" width="1" height="1" fill="#74b9ff"/>
        <rect x="19" y="11" width="1" height="1" fill="#74b9ff"/>
        {/* Mouth */}
        <rect x="13" y="14" width="6" height="1" fill="#922b21"/>
        {/* Neck */}
        <rect x="14" y="15" width="4" height="2" fill={skin}/>
        {/* White suit body */}
        <rect x="10" y="17" width="12" height="5" fill={WHITE}/>
        <rect x="10" y="17" width="12" height="1" fill={WHITE_LINE}/>
        {/* Center seam */}
        <rect x="15" y="18" width="2" height="4" fill={WHITE_LINE}/>
        {/* Waist cloth */}
        <ViltrumiteCloth/>
        {/* Arms */}
        <rect x="8" y="17" width="2" height="6" fill={WHITE}/>
        <rect x="22" y="17" width="2" height="6" fill={WHITE}/>
        {/* Arm mid seam */}
        <rect x="8" y="20" width="2" height="1" fill={WHITE_LINE}/>
        <rect x="22" y="20" width="2" height="1" fill={WHITE_LINE}/>
        {/* Hands */}
        <rect x="8" y="23" width="2" height="2" fill={skin}/>
        <rect x="22" y="23" width="2" height="2" fill={skin}/>
        {/* Legs */}
        <rect x="10" y="29" width="4" height="3" fill={WHITE}/>
        <rect x="18" y="29" width="4" height="3" fill={WHITE}/>
        {damaged && <ViltruDamageMarks/>}
      </svg>
    );
  }

  if (type === "Battle-Hardened Viltrumite") {
    const ARM = "#7d3c98";
    const ARM_L = "#9b59b6";
    return (
      <svg width={s} height={s} viewBox="0 0 32 32" style={{ imageRendering: "pixelated", opacity }} className={cls}>
        {/* Mohawk */}
        <rect x="15" y="1" width="2" height="4" fill={hair}/>
        <rect x="14" y="4" width="4" height="2" fill={hair}/>
        <rect x="13" y="6" width="6" height="2" fill={hair}/>
        <rect x="10" y="7" width="2" height="2" fill={hair}/>
        <rect x="20" y="7" width="2" height="2" fill={hair}/>
        {/* Face */}
        <rect x="10" y="7" width="12" height="8" fill={skin}/>
        {/* Ears */}
        <rect x="9"  y="11" width="1" height="1" fill={skin}/>
        <rect x="22" y="11" width="1" height="1" fill={skin}/>
        {/* Scar */}
        <rect x="13" y="9" width="1" height="4" fill="#c0392b"/>
        {/* Eyes — eyelid + white sclera + amber iris */}
        <rect x="11" y="10" width="3" height="1" fill="#1a1a2e"/>
        <rect x="18" y="10" width="3" height="1" fill="#1a1a2e"/>
        <rect x="11" y="11" width="3" height="1" fill="#f8f8f8"/>
        <rect x="18" y="11" width="3" height="1" fill="#f8f8f8"/>
        <rect x="12" y="11" width="1" height="1" fill="#f39c12"/>
        <rect x="19" y="11" width="1" height="1" fill="#f39c12"/>
        <rect x="13" y="14" width="6" height="1" fill="#922b21"/>
        {/* Neck */}
        <rect x="14" y="15" width="4" height="2" fill={skin}/>
        {/* White suit */}
        <rect x="10" y="17" width="12" height="5" fill={WHITE}/>
        <rect x="10" y="17" width="12" height="1" fill={WHITE_LINE}/>
        <rect x="15" y="18" width="2" height="4" fill={WHITE_LINE}/>
        {/* Waist cloth */}
        <ViltrumiteCloth/>
        {/* Purple pauldrons */}
        <rect x="6"  y="16" width="4" height="5" fill={ARM}/>
        <rect x="22" y="16" width="4" height="5" fill={ARM}/>
        <rect x="4"  y="15" width="3" height="4" fill={ARM_L}/>
        <rect x="25" y="15" width="3" height="4" fill={ARM_L}/>
        {/* Arms */}
        <rect x="8"  y="21" width="2" height="5" fill={skin}/>
        <rect x="22" y="21" width="2" height="5" fill={skin}/>
        {/* Gauntlets */}
        <rect x="6"  y="22" width="2" height="4" fill={ARM}/>
        <rect x="24" y="22" width="2" height="4" fill={ARM}/>
        {/* Legs */}
        <rect x="10" y="29" width="4" height="3" fill={WHITE}/>
        <rect x="18" y="29" width="4" height="3" fill={WHITE}/>
        {damaged && <ViltruDamageMarks/>}
      </svg>
    );
  }

  // Nolan's Elite
  const ELITE = "#1c2833";
  const RED   = "#c0392b";
  return (
    <svg width={s} height={s} viewBox="0 0 32 32" style={{ imageRendering: "pixelated", opacity }} className={cls}>
      {/* Swept hair */}
      <rect x="12" y="3" width="9" height="2" fill={hair}/>
      <rect x="10" y="5" width="12" height="2" fill={hair}/>
      <rect x="8"  y="7" width="3" height="7" fill={hair}/>
      <rect x="10" y="7" width="12" height="1" fill={hair}/>
      {/* Face */}
      <rect x="10" y="7" width="12" height="8" fill={skin}/>
      {/* Ears */}
      <rect x="9"  y="11" width="1" height="1" fill={skin}/>
      <rect x="22" y="11" width="1" height="1" fill={skin}/>
      {/* Eyes — eyelid + white sclera + red iris */}
      <rect x="11" y="10" width="3" height="1" fill="#1a1a2e"/>
      <rect x="18" y="10" width="3" height="1" fill="#1a1a2e"/>
      <rect x="11" y="11" width="3" height="1" fill="#f8f8f8"/>
      <rect x="18" y="11" width="3" height="1" fill="#f8f8f8"/>
      <rect x="12" y="11" width="1" height="1" fill={RED}/>
      <rect x="19" y="11" width="1" height="1" fill={RED}/>
      <rect x="14" y="14" width="4" height="1" fill="#7f8c8d"/>
      {/* Neck */}
      <rect x="14" y="15" width="4" height="2" fill={skin}/>
      {/* White base suit */}
      <rect x="10" y="17" width="12" height="5" fill={WHITE}/>
      {/* Waist cloth */}
      <ViltrumiteCloth/>
      {/* Dark elite chest plate over suit */}
      <rect x="10" y="17" width="12" height="5" fill={ELITE}/>
      <rect x="15" y="17" width="2" height="5" fill={RED}/>
      {/* Massive pauldrons */}
      <rect x="5"  y="15" width="5" height="7" fill={ELITE}/>
      <rect x="22" y="15" width="5" height="7" fill={ELITE}/>
      <rect x="5"  y="15" width="5" height="1" fill={RED}/>
      <rect x="22" y="15" width="5" height="1" fill={RED}/>
      {/* Arms */}
      <rect x="8"  y="22" width="2" height="5" fill={skin}/>
      <rect x="22" y="22" width="2" height="5" fill={skin}/>
      {/* Bracers */}
      <rect x="5"  y="23" width="3" height="4" fill={ELITE}/>
      <rect x="24" y="23" width="3" height="4" fill={ELITE}/>
      {/* Legs */}
      <rect x="10" y="29" width="4" height="3" fill={ELITE}/>
      <rect x="18" y="29" width="4" height="3" fill={ELITE}/>
      <rect x="10" y="29" width="4" height="1" fill={RED}/>
      <rect x="18" y="29" width="4" height="1" fill={RED}/>
      {damaged && <ViltruDamageMarks/>}
    </svg>
  );
}

// ─── CHOP OVERLAY ─────────────────────────────────────────────────────────────

export function ChopOverlay({
  skinColor = "#e8d5b7",
  hairColor = "#1a1a2e",
  flipped = false,
}: {
  skinColor?: string;
  hairColor?: string;
  flipped?: boolean;
}) {
  const headCls = flipped ? "chop-head-fly-left" : "chop-head-fly";
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 20, overflow: "visible" }}>
      {/* Flying decapitated head */}
      <svg
        className={headCls}
        style={{ imageRendering: "pixelated", top: "2%", left: flipped ? "auto" : "15%", right: flipped ? "15%" : "auto" }}
        width={46} height={46}
        viewBox="0 0 32 32"
      >
        <rect x="13" y="2" width="6" height="2" fill={hairColor}/>
        <rect x="11" y="4" width="10" height="2" fill={hairColor}/>
        <rect x="10" y="6" width="12" height="1" fill={hairColor}/>
        <rect x="10" y="6" width="12" height="9" fill={skinColor}/>
        <rect x="9"  y="10" width="1" height="1" fill={skinColor}/>
        <rect x="22" y="10" width="1" height="1" fill={skinColor}/>
        <rect x="11" y="9"  width="3" height="1" fill="#1a1a2e"/>
        <rect x="18" y="9"  width="3" height="1" fill="#1a1a2e"/>
        <rect x="11" y="10" width="3" height="1" fill="#f8f8f8"/>
        <rect x="18" y="10" width="3" height="1" fill="#f8f8f8"/>
        <rect x="12" y="10" width="1" height="1" fill="#c0392b"/>
        <rect x="19" y="10" width="1" height="1" fill="#c0392b"/>
        <rect x="12" y="15" width="8" height="2" fill="#c0392b"/>
        <rect x="11" y="16" width="10" height="1" fill="#8b0000"/>
      </svg>
      {/* Blood spray at neck */}
      <svg
        className="chop-blood-spray"
        style={{ imageRendering: "pixelated", top: "40%", left: "8%" }}
        width={60} height={50}
        viewBox="0 0 36 30"
      >
        <rect x="13" y="0"  width="10" height="3" fill="#c0392b"/>
        <rect x="11" y="2"  width="3"  height="7" fill="#c0392b"/>
        <rect x="22" y="2"  width="3"  height="7" fill="#c0392b"/>
        <rect x="14" y="4"  width="8"  height="4" fill="#8b0000"/>
        <rect x="15" y="8"  width="6"  height="5" fill="#c0392b"/>
        <rect x="10" y="8"  width="3"  height="4" fill="#c0392b"/>
        <rect x="23" y="8"  width="3"  height="4" fill="#c0392b"/>
        <rect x="13" y="13" width="3"  height="3" fill="#c0392b"/>
        <rect x="20" y="14" width="3"  height="3" fill="#c0392b"/>
        <rect x="16" y="16" width="4"  height="4" fill="#c0392b"/>
        <rect x="12" y="19" width="2"  height="2" fill="#c0392b"/>
        <rect x="22" y="20" width="2"  height="2" fill="#c0392b"/>
        <rect x="15" y="22" width="3"  height="2" fill="#8b0000"/>
      </svg>
    </div>
  );
}

// ─── HAIR HELPERS ─────────────────────────────────────────────────────────────

function HairTop({ style, color }: { style: HairStyle; color: string }) {
  if (style === "bald") return null;
  if (style === "mark") return (
    <>
      <rect x="14" y="4" width="5" height="2" fill={color}/>
      <rect x="11" y="5" width="10" height="2" fill={color}/>
      <rect x="10" y="6" width="12" height="2" fill={color}/>
      <rect x="13" y="3" width="4" height="2" fill={color}/>
      <rect x="10" y="7" width="1" height="3" fill={color}/>
      <rect x="21" y="7" width="1" height="3" fill={color}/>
    </>
  );
  if (style === "slickback") return (
    <>
      <rect x="12" y="6" width="8" height="2" fill={color}/>
      <rect x="10" y="7" width="12" height="1" fill={color}/>
      <rect x="10" y="7" width="1" height="2" fill={color}/>
      <rect x="21" y="7" width="1" height="2" fill={color}/>
      <rect x="14" y="7" width="4" height="2" fill={color}/>
      <rect x="15" y="9" width="2" height="1" fill={color}/>
    </>
  );
  if (style === "buzz") return (
    <>
      <rect x="10" y="7" width="12" height="1" fill={color}/>
      <rect x="9"  y="8" width="14" height="1" fill={color}/>
      <rect x="10" y="7" width="1" height="3" fill={color}/>
      <rect x="21" y="7" width="1" height="3" fill={color}/>
    </>
  );
  if (style === "spiky") return (
    <>
      <rect x="15" y="1" width="2" height="2" fill={color}/>
      <rect x="14" y="3" width="4" height="2" fill={color}/>
      <rect x="11" y="2" width="2" height="2" fill={color}/>
      <rect x="10" y="4" width="3" height="2" fill={color}/>
      <rect x="19" y="2" width="2" height="2" fill={color}/>
      <rect x="19" y="4" width="3" height="2" fill={color}/>
      <rect x="10" y="5" width="12" height="2" fill={color}/>
      <rect x="10" y="7" width="1" height="3" fill={color}/>
      <rect x="21" y="7" width="1" height="3" fill={color}/>
    </>
  );
  if (style === "swept") return (
    <>
      <rect x="15" y="3" width="7" height="2" fill={color}/>
      <rect x="12" y="4" width="10" height="2" fill={color}/>
      <rect x="10" y="5" width="12" height="2" fill={color}/>
      <rect x="10" y="7" width="12" height="1" fill={color}/>
      <rect x="10" y="7" width="2" height="3" fill={color}/>
      <rect x="9"  y="6" width="2" height="2" fill={color}/>
    </>
  );
  if (style === "wavy") return (
    <>
      <rect x="10" y="4" width="3" height="2" fill={color}/>
      <rect x="19" y="4" width="3" height="2" fill={color}/>
      <rect x="13" y="3" width="6" height="2" fill={color}/>
      <rect x="10" y="5" width="12" height="2" fill={color}/>
      <rect x="9"  y="6" width="14" height="2" fill={color}/>
      <rect x="10" y="7" width="1" height="3" fill={color}/>
      <rect x="21" y="7" width="1" height="3" fill={color}/>
    </>
  );
  if (style === "curly") return (
    <>
      <rect x="13" y="2" width="6" height="2" fill={color}/>
      <rect x="10" y="3" width="12" height="2" fill={color}/>
      <rect x="8"  y="4" width="16" height="2" fill={color}/>
      <rect x="8"  y="5" width="16" height="2" fill={color}/>
      <rect x="9"  y="6" width="14" height="2" fill={color}/>
      <rect x="10" y="7" width="12" height="1" fill={color}/>
    </>
  );
  if (style === "mohawk") return (
    <>
      <rect x="15" y="1" width="2" height="3" fill={color}/>
      <rect x="14" y="3" width="4" height="2" fill={color}/>
      <rect x="13" y="5" width="6" height="2" fill={color}/>
      <rect x="12" y="7" width="8" height="1" fill={color}/>
      <rect x="10" y="7" width="2" height="2" fill={color}/>
      <rect x="20" y="7" width="2" height="2" fill={color}/>
    </>
  );
  return null;
}

function HairSideLayer({ sides, color }: { sides: HairSides; color: string }) {
  if (sides === "none") return null;
  if (sides === "short") return (
    <>
      <rect x="9"  y="7" width="2" height="3" fill={color}/>
      <rect x="21" y="7" width="2" height="3" fill={color}/>
    </>
  );
  if (sides === "long") return (
    <>
      <rect x="8"  y="7" width="2" height="10" fill={color}/>
      <rect x="22" y="7" width="2" height="10" fill={color}/>
      <rect x="8"  y="16" width="3" height="2" fill={color}/>
      <rect x="21" y="16" width="3" height="2" fill={color}/>
    </>
  );
  if (sides === "wavy") return (
    <>
      <rect x="8"  y="7"  width="2" height="4" fill={color}/>
      <rect x="7"  y="11" width="3" height="3" fill={color}/>
      <rect x="8"  y="14" width="2" height="4" fill={color}/>
      <rect x="22" y="7"  width="2" height="4" fill={color}/>
      <rect x="22" y="11" width="3" height="3" fill={color}/>
      <rect x="22" y="14" width="2" height="4" fill={color}/>
    </>
  );
  if (sides === "curly") return (
    <>
      <rect x="7"  y="8"  width="3" height="4" fill={color}/>
      <rect x="8"  y="12" width="2" height="3" fill={color}/>
      <rect x="22" y="8"  width="3" height="4" fill={color}/>
      <rect x="22" y="12" width="2" height="3" fill={color}/>
    </>
  );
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
  damaged?: boolean;
}

const RACE_DEFAULT_SKIN: Record<string, string> = {
  Viltrumite:       "#e8d5b7",
  Thraxan:          "#8e44ad",
  "Half-Viltrumite":"#e8d5b7",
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
  damaged = false,
}: PlayerAvatarProps) {
  const s = size;
  const skin = skinColor ?? (race ? RACE_DEFAULT_SKIN[race] ?? "#e8d5b7" : "#e8d5b7");
  const hs  = (hairStyle || "mark") as HairStyle;
  const hsd = (hairSides  || "none") as HairSides;

  // Body width by build
  const bx = bodyType === "lean" ? 11 : bodyType === "bulky" ? 9  : 10;
  const bw = bodyType === "lean" ? 10 : bodyType === "bulky" ? 14 : 12;

  // ── Shared head/face elements ──────────────────────────────────────────────
  const Head = (
    <>
      {/* Long sides behind face */}
      {(hsd === "long" || hsd === "wavy" || hsd === "curly") && <HairSideLayer sides={hsd} color={hairColor}/>}
      {/* Face — no wide side panels */}
      <rect x="10" y="7" width="12" height="8" fill={skin}/>
      {/* Ears — single pixel nubs */}
      <rect x="9"  y="11" width="1" height="1" fill={skin}/>
      <rect x="22" y="11" width="1" height="1" fill={skin}/>
      {/* Hair on top */}
      <HairTop style={hs} color={hairColor}/>
      {/* Short sides over face */}
      {hsd === "short" && <HairSideLayer sides={hsd} color={hairColor}/>}
      {/* Eyes — dark eyelid top, white sclera, small colored iris */}
      <rect x="11" y="10" width="3" height="1" fill="#1a1a2e"/>
      <rect x="18" y="10" width="3" height="1" fill="#1a1a2e"/>
      <rect x="11" y="11" width="3" height="1" fill="#f8f8f8"/>
      <rect x="18" y="11" width="3" height="1" fill="#f8f8f8"/>
      <rect x="12" y="11" width="1" height="1" fill={eyeColor}/>
      <rect x="19" y="11" width="1" height="1" fill={eyeColor}/>
      {/* Nose */}
      <rect x="15" y="12" width="2" height="1" fill={skin === "#8e44ad" ? "#6c3483" : "#c8a07a"}/>
      {/* Mouth */}
      <rect x="13" y="14" width="6" height="1" fill="#c0392b"/>
      {/* Neck */}
      <rect x="14" y="15" width="4" height="2" fill={skin}/>
      {damaged && (
        <>
          <rect x="17" y="11" width="2" height="3" fill="#8b0000" opacity="0.7"/>
          <rect x="14" y="8"  width="1" height="2" fill="#c0392b"/>
          <rect x="13" y="13" width="2" height="1" fill="#c0392b" opacity="0.8"/>
        </>
      )}
    </>
  );

  // ── VILTRUMITE: White suit + gray waist cloth ──────────────────────────────
  if (race === "Viltrumite") {
    const W  = "#f0f0f0";
    const WL = "#8ea8b2";
    return (
      <svg width={s} height={s} viewBox="0 0 32 32" style={{ imageRendering: "pixelated" }}>
        {Head}
        {/* White bodysuit */}
        <rect x={bx} y="17" width={bw} height="5" fill={W}/>
        {/* Shoulder seam line */}
        <rect x={bx} y="17" width={bw} height="1" fill={WL}/>
        {/* Center seam */}
        <rect x="15" y="18" width="2" height="4" fill={WL}/>
        {/* Gray waist cloth */}
        <ViltrumiteCloth/>
        {/* Arms */}
        <rect x={bx - 2} y="17" width="2" height="6" fill={W}/>
        <rect x={bx + bw} y="17" width="2" height="6" fill={W}/>
        {/* Arm mid seam line */}
        <rect x={bx - 2} y="20" width="2" height="1" fill={WL}/>
        <rect x={bx + bw} y="20" width="2" height="1" fill={WL}/>
        {/* Fists */}
        <rect x={bx - 2} y="23" width="2" height="2" fill={skin}/>
        <rect x={bx + bw} y="23" width="2" height="2" fill={skin}/>
        {/* Legs */}
        <rect x={bx + 1}            y="29" width={Math.floor(bw/2) - 1} height="4" fill={W}/>
        <rect x={bx + Math.ceil(bw/2) + 1} y="29" width={Math.floor(bw/2) - 1} height="4" fill={W}/>
      </svg>
    );
  }

  // ── THRAXAN: Purple suit ───────────────────────────────────────────────────
  if (race === "Thraxan") {
    const P  = "#6c3483";
    const PL = "#9b59b6";
    const PD = "#4a235a";
    return (
      <svg width={s} height={s} viewBox="0 0 32 32" style={{ imageRendering: "pixelated" }}>
        {Head}
        {/* Purple suit body */}
        <rect x={bx} y="17" width={bw} height="8" fill={P}/>
        <rect x={bx} y="17" width={bw} height="2" fill={PD}/>
        {/* Accent line */}
        <rect x="15" y="19" width="2" height="6" fill={PL}/>
        {/* Arms */}
        <rect x={bx - 2} y="17" width="2" height="7" fill={P}/>
        <rect x={bx + bw} y="17" width="2" height="7" fill={P}/>
        <rect x={bx - 2} y="23" width="2" height="2" fill={skin}/>
        <rect x={bx + bw} y="23" width="2" height="2" fill={skin}/>
        {/* Legs */}
        <rect x={bx + 1}            y="25" width={Math.floor(bw/2) - 1} height="6" fill={PD}/>
        <rect x={bx + Math.ceil(bw/2) + 1} y="25" width={Math.floor(bw/2) - 1} height="6" fill={PD}/>
      </svg>
    );
  }

  // ── HALF-VILTRUMITE: Casual t-shirt + jeans ───────────────────────────────
  const SHIRT = "#2563eb";
  const JEANS = "#1e3a5f";
  const JEANS_DARK = "#172a4a";
  return (
    <svg width={s} height={s} viewBox="0 0 32 32" style={{ imageRendering: "pixelated" }}>
      {Head}
      {/* Blue t-shirt */}
      <rect x={bx} y="17" width={bw} height="7" fill={SHIRT}/>
      {/* Collar V-neck */}
      <rect x="14" y="17" width="4" height="2" fill={skin}/>
      <rect x="15" y="19" width="2" height="1" fill={skin}/>
      {/* Arms — t-shirt sleeves then bare */}
      <rect x={bx - 2} y="17" width="2" height="4" fill={SHIRT}/>
      <rect x={bx + bw} y="17" width="2" height="4" fill={SHIRT}/>
      {/* Bare forearms */}
      <rect x={bx - 2} y="21" width="2" height="4" fill={skin}/>
      <rect x={bx + bw} y="21" width="2" height="4" fill={skin}/>
      {/* Jeans */}
      <rect x={bx} y="24" width={bw} height="1" fill={JEANS}/>
      <rect x={bx + 1}            y="25" width={Math.floor(bw/2) - 1} height="6" fill={JEANS}/>
      <rect x={bx + Math.ceil(bw/2) + 1} y="25" width={Math.floor(bw/2) - 1} height="6" fill={JEANS}/>
      {/* Belt */}
      <rect x={bx} y="24" width={bw} height="1" fill="#5d4037"/>
      {/* Jean seam */}
      <rect x={bx + Math.floor(bw/2)} y="25" width="1" height="6" fill={JEANS_DARK}/>
    </svg>
  );
}
