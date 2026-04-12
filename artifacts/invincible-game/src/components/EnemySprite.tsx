import type { HairStyle, HairSides } from "@/types/game";

// ─── ENEMY SPRITES ────────────────────────────────────────────────────────────

interface EnemySpriteProps {
  type: string;
  size?: number;
  shake?: boolean;
  dead?: boolean;
  damaged?: boolean;
  chopped?: boolean;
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

export function EnemySprite({ type, size = 120, shake = false, dead = false, damaged = false, chopped = false, skinTone, hairTone }: EnemySpriteProps) {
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
        {!chopped && <>
          {/* Hair */}
          <rect x="13" y="3" width="6" height="2" fill={hair}/>
          <rect x="11" y="5" width="10" height="2" fill={hair}/>
          <rect x="10" y="7" width="12" height="1" fill={hair}/>
          <rect x="10" y="7" width="1" height="4" fill={hair}/>
          <rect x="21" y="7" width="1" height="4" fill={hair}/>
          {/* Face */}
          <rect x="10" y="7" width="12" height="8" fill={skin}/>
          <rect x="9"  y="11" width="1" height="1" fill={skin}/>
          <rect x="22" y="11" width="1" height="1" fill={skin}/>
          <rect x="11" y="10" width="3" height="1" fill="#1a1a2e"/>
          <rect x="18" y="10" width="3" height="1" fill="#1a1a2e"/>
          <rect x="11" y="11" width="3" height="1" fill="#f8f8f8"/>
          <rect x="18" y="11" width="3" height="1" fill="#f8f8f8"/>
          <rect x="12" y="11" width="1" height="1" fill="#74b9ff"/>
          <rect x="19" y="11" width="1" height="1" fill="#74b9ff"/>
          <rect x="13" y="14" width="6" height="1" fill="#922b21"/>
          {/* Neck */}
          <rect x="14" y="15" width="4" height="2" fill={skin}/>
        </>}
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
        {!chopped && <>
          {/* Mohawk */}
          <rect x="15" y="1" width="2" height="4" fill={hair}/>
          <rect x="14" y="4" width="4" height="2" fill={hair}/>
          <rect x="13" y="6" width="6" height="2" fill={hair}/>
          <rect x="10" y="7" width="2" height="2" fill={hair}/>
          <rect x="20" y="7" width="2" height="2" fill={hair}/>
          {/* Face */}
          <rect x="10" y="7" width="12" height="8" fill={skin}/>
          <rect x="9"  y="11" width="1" height="1" fill={skin}/>
          <rect x="22" y="11" width="1" height="1" fill={skin}/>
          <rect x="13" y="9" width="1" height="4" fill="#c0392b"/>
          <rect x="11" y="10" width="3" height="1" fill="#1a1a2e"/>
          <rect x="18" y="10" width="3" height="1" fill="#1a1a2e"/>
          <rect x="11" y="11" width="3" height="1" fill="#f8f8f8"/>
          <rect x="18" y="11" width="3" height="1" fill="#f8f8f8"/>
          <rect x="12" y="11" width="1" height="1" fill="#f39c12"/>
          <rect x="19" y="11" width="1" height="1" fill="#f39c12"/>
          <rect x="13" y="14" width="6" height="1" fill="#922b21"/>
          {/* Neck */}
          <rect x="14" y="15" width="4" height="2" fill={skin}/>
        </>}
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

  // ── Lucan: bald brown-skinned Viltrumite general ──────────────────────────
  if (type === "Lucan") {
    const lSkin = skinTone ?? "#8B5E3C";
    return (
      <svg width={s} height={s} viewBox="0 0 32 32" style={{ imageRendering: "pixelated", opacity }} className={cls}>
        {!chopped && <>
          {/* Bald head */}
          <rect x="10" y="5" width="12" height="10" fill={lSkin}/>
          <rect x="9"  y="7" width="1"  height="7"  fill={lSkin}/>
          <rect x="22" y="7" width="1"  height="7"  fill={lSkin}/>
          {/* Stern eyes */}
          <rect x="11" y="10" width="3" height="1" fill="#1a1a2e"/>
          <rect x="18" y="10" width="3" height="1" fill="#1a1a2e"/>
          <rect x="11" y="11" width="3" height="1" fill="#f8f8f8"/>
          <rect x="18" y="11" width="3" height="1" fill="#f8f8f8"/>
          <rect x="12" y="11" width="1" height="1" fill="#e74c3c"/>
          <rect x="19" y="11" width="1" height="1" fill="#e74c3c"/>
          {/* Scar */}
          <rect x="13" y="9" width="1" height="3" fill="#c0392b" opacity="0.7"/>
          {/* Sneer */}
          <rect x="14" y="14" width="5" height="1" fill="#5a2a00"/>
          {/* Neck */}
          <rect x="14" y="15" width="4" height="2" fill={lSkin}/>
        </>}
        {/* Standard Viltrumite white suit */}
        <rect x="10" y="17" width="12" height="5" fill={WHITE}/>
        <rect x="10" y="17" width="12" height="1" fill={WHITE_LINE}/>
        <rect x="15" y="18" width="2" height="4" fill={WHITE_LINE}/>
        <ViltrumiteCloth/>
        {/* Arms */}
        <rect x="8" y="17" width="2" height="6" fill={WHITE}/>
        <rect x="22" y="17" width="2" height="6" fill={WHITE}/>
        <rect x="8" y="20" width="2" height="1" fill={WHITE_LINE}/>
        <rect x="22" y="20" width="2" height="1" fill={WHITE_LINE}/>
        {/* Hands */}
        <rect x="8" y="23" width="2" height="2" fill={lSkin}/>
        <rect x="22" y="23" width="2" height="2" fill={lSkin}/>
        {/* Legs */}
        <rect x="10" y="29" width="4" height="3" fill={WHITE}/>
        <rect x="18" y="29" width="4" height="3" fill={WHITE}/>
        {damaged && <ViltruDamageMarks/>}
      </svg>
    );
  }

  // ── Conquest: canon-accurate tall buff Viltrumite general ───────────────
  if (type === "Conquest") {
    const cSkin  = skinTone ?? "#d0b89a";
    const HAIR   = hairTone ?? "#9e9ea8";
    const W      = "#f0f0f0";
    const WD     = "#c8c8d4";
    const BELT   = "#4a4a5a";
    const CLOTH  = "#c8c8d4";
    const CLOTH_D = "#a0a0b0";
    const BOOT   = "#8a8a98";
    const BOOT_D = "#5a5a6a";
    const LOGO   = "#7a7a88";
    const LOGO_D = "#3a3a48";
    const GOLD   = "#c8a442";
    const GOLD_D = "#8b6914";
    const GOLD_L = "#e8c870";
    const BLUE   = "#2980b9";
    const BLUE_L = "#74b9ff";
    return (
      <svg width={s} height={s} viewBox="0 0 32 32" style={{ imageRendering: "pixelated", opacity }} className={cls}>
        {!chopped && <>
          {/* Thin strip of gray hair on top */}
          <rect x="12" y="2"  width="8"  height="1" fill={HAIR}/>

          {/* Gray hair on sides/back (visible behind face) */}
          <rect x="8"  y="3"  width="3"  height="8" fill={HAIR}/>
          <rect x="21" y="3"  width="3"  height="8" fill={HAIR}/>

          {/* Face — 12px wide, proportionate */}
          <rect x="10" y="2"  width="12" height="10" fill={cSkin}/>
          <rect x="9"  y="5"  width="1"  height="6"  fill={cSkin}/>
          <rect x="22" y="5"  width="1"  height="6"  fill={cSkin}/>

          {/* Forehead scar — LEFT side, tilted diagonal (top-right to bottom-left) */}
          <rect x="12" y="3"  width="1"  height="1"  fill="#8b0000" opacity="0.8"/>
          <rect x="11" y="4"  width="1"  height="1"  fill="#8b0000" opacity="0.8"/>
          <rect x="11" y="5"  width="1"  height="1"  fill="#8b0000" opacity="0.8"/>

          {/* Heavy brow ridge */}
          <rect x="11" y="6"  width="3"  height="1"  fill="#4a3020"/>
          <rect x="18" y="6"  width="3"  height="1"  fill="#4a3020"/>

          {/* Left eye (viewer-left = HIS RIGHT = blank white — damaged/empty) */}
          <rect x="11" y="7"  width="3"  height="2"  fill="#e0e0e0"/>

          {/* Right eye (viewer-right = HIS LEFT = glaring) */}
          <rect x="18" y="7"  width="3"  height="2"  fill="#e0e0e0"/>
          <rect x="19" y="7"  width="1"  height="1"  fill="#1a1a2e"/>

          {/* Nose shadow */}
          <rect x="15" y="9"  width="2"  height="1"  fill="#a08060"/>

          {/* Schnauzer mustache — small base + two thick downward points */}
          <rect x="13" y="10" width="6"  height="1"  fill={HAIR}/>
          <rect x="13" y="11" width="1"  height="2"  fill={HAIR}/>
          <rect x="18" y="11" width="1"  height="2"  fill={HAIR}/>

          {/* Jaw */}
          <rect x="10" y="12" width="12" height="1"  fill="#a08060"/>

          {/* Neck */}
          <rect x="14" y="13" width="4"  height="2"  fill={cSkin}/>
        </>}

        {/* ── White Viltrumite suit — 14px wide, proportionate ── */}
        <rect x="9"  y="15" width="14" height="10" fill={W}/>
        <rect x="9"  y="15" width="14" height="1"  fill={WD}/>
        <rect x="15" y="15" width="2"  height="10" fill={WD}/>

        {/* ── Viltrumite logo — gray circle with cuts ── */}
        <rect x="14" y="17" width="4"  height="1"  fill={LOGO}/>
        <rect x="13" y="18" width="6"  height="1"  fill={LOGO}/>
        <rect x="12" y="19" width="8"  height="1"  fill={LOGO}/>
        <rect x="12" y="20" width="8"  height="1"  fill={LOGO_D}/>
        <rect x="12" y="21" width="8"  height="1"  fill={LOGO}/>
        <rect x="13" y="22" width="6"  height="1"  fill={LOGO}/>
        <rect x="14" y="23" width="4"  height="1"  fill={LOGO}/>
        {/* Center vertical cut */}
        <rect x="15" y="17" width="2"  height="7"  fill={W}/>
        {/* Left side tiny notch */}
        <rect x="12" y="19" width="1"  height="2"  fill={W}/>
        {/* Right bottom cut (from bottom, half deep) */}
        <rect x="18" y="21" width="2"  height="3"  fill={W}/>

        {/* ── Dark belt ── */}
        <rect x="9"  y="25" width="14" height="2"  fill={BELT}/>
        <rect x="10" y="25" width="1"  height="2"  fill="#6a6a7a"/>
        <rect x="21" y="25" width="1"  height="2"  fill="#6a6a7a"/>
        <rect x="15" y="25" width="2"  height="2"  fill="#7a7a8a"/>

        {/* ── Gray apron cloth ── */}
        <rect x="11" y="27" width="10" height="4"  fill={CLOTH}/>
        <rect x="15" y="27" width="2"  height="3"  fill={CLOTH_D}/>
        <rect x="10" y="27" width="2"  height="3"  fill={CLOTH_D}/>
        <rect x="20" y="27" width="2"  height="3"  fill={CLOTH_D}/>

        {/* ── White suit legs (visible beside cloth) ── */}
        <rect x="9"  y="27" width="2"  height="2"  fill={W}/>
        <rect x="21" y="27" width="2"  height="2"  fill={W}/>

        {/* ── Gray boots ── */}
        <rect x="9"  y="29" width="4"  height="3"  fill={BOOT}/>
        <rect x="19" y="29" width="4"  height="3"  fill={BOOT}/>
        <rect x="9"  y="29" width="4"  height="1"  fill={BOOT_D}/>
        <rect x="19" y="29" width="4"  height="1"  fill={BOOT_D}/>
        <rect x="8"  y="31" width="5"  height="1"  fill={BOOT_D}/>
        <rect x="18" y="31" width="5"  height="1"  fill={BOOT_D}/>

        {/* ── RIGHT arm — white suit sleeve (viewer-right x=23..) ── */}
        <rect x="23" y="15" width="4"  height="10" fill={W}/>
        <rect x="23" y="19" width="4"  height="1"  fill={WD}/>
        <rect x="23" y="25" width="3"  height="3"  fill={cSkin}/>
        <rect x="23" y="27" width="1"  height="1"  fill={cSkin}/>
        <rect x="24" y="27" width="1"  height="1"  fill={cSkin}/>
        <rect x="25" y="27" width="1"  height="1"  fill={cSkin}/>

        {/* ── LEFT arm — golden mechanical gauntlet (viewer-left x=0..8) ── */}
        {/* Shoulder pauldron piece */}
        <rect x="2"  y="12" width="7"  height="5"  fill={GOLD_L}/>
        <rect x="1"  y="13" width="2"  height="4"  fill={GOLD}/>
        <rect x="2"  y="12" width="7"  height="1"  fill={GOLD_L}/>
        <rect x="8"  y="12" width="1"  height="4"  fill={GOLD_D}/>
        {/* Blue gem on shoulder */}
        <rect x="3"  y="14" width="2"  height="2"  fill={BLUE}/>
        <rect x="3"  y="14" width="1"  height="1"  fill={BLUE_L}/>
        {/* Forearm — segmented gold plates */}
        <rect x="2"  y="17" width="6"  height="9"  fill={GOLD}/>
        <rect x="2"  y="17" width="1"  height="9"  fill={GOLD_D}/>
        <rect x="7"  y="17" width="1"  height="9"  fill={GOLD_L}/>
        <rect x="2"  y="18" width="6"  height="1"  fill={GOLD_D}/>
        <rect x="2"  y="20" width="6"  height="1"  fill={GOLD_D}/>
        <rect x="2"  y="22" width="6"  height="1"  fill={GOLD_D}/>
        <rect x="2"  y="24" width="6"  height="1"  fill={GOLD_D}/>
        {/* Mechanical hand / fingers */}
        <rect x="2"  y="26" width="6"  height="4"  fill={GOLD}/>
        <rect x="2"  y="26" width="6"  height="1"  fill={GOLD_D}/>
        <rect x="3"  y="27" width="1"  height="3"  fill={GOLD_D}/>
        <rect x="5"  y="27" width="1"  height="3"  fill={GOLD_D}/>
        <rect x="4"  y="28" width="1"  height="1"  fill={GOLD_L}/>
        <rect x="6"  y="28" width="1"  height="1"  fill={GOLD_L}/>

        {damaged && <ViltruDamageMarks/>}
      </svg>
    );
  }

  // ── Allen: massive orange alien warrior with single cyclops eye ──────────────
  if (type === "Allen") {
    const cSkin  = skinTone ?? "#d4641e";
    const SKIN_D = "#b85014";
    const GREEN   = "#27ae60";
    const GREEN_D = "#1e8449";
    const PANTS   = "#8d9ba8";
    const PANTS_D = "#6d7b88";
    const BELT    = "#3a2a1a";
    const BOOTS_C = "#5d3a1a";
    const BADGE   = "#c8d0d4";
    return (
      <svg width={s} height={s} viewBox="0 0 32 32" style={{ imageRendering: "pixelated", opacity }} className={cls}>
        {!chopped && <>
          {/* Round alien head */}
          <rect x="10" y="2"  width="12" height="9"  fill={cSkin}/>
          <rect x="9"  y="5"  width="1"  height="5"  fill={cSkin}/>
          <rect x="22" y="5"  width="1"  height="5"  fill={cSkin}/>
          {/* Single cyclops eye — smaller */}
          <rect x="13" y="5"  width="6"  height="3"  fill="#f0f0f0"/>
          <rect x="14" y="4"  width="4"  height="1"  fill={SKIN_D}/>
          <rect x="15" y="6"  width="2"  height="2"  fill="#1a0a00"/>
          <rect x="15" y="6"  width="1"  height="1"  fill="#ffffff"/>
          {/* Wide grinning mouth */}
          <rect x="11" y="9"  width="10" height="1"  fill="#1a0a00"/>
          <rect x="10" y="9"  width="1"  height="2"  fill="#1a0a00"/>
          <rect x="21" y="9"  width="1"  height="2"  fill="#1a0a00"/>
          <rect x="12" y="10" width="8"  height="1"  fill="#fff"/>
          {/* Thick neck */}
          <rect x="13" y="11" width="6"  height="2"  fill={cSkin}/>
        </>}
        {/* Shorter orange shoulder muscles */}
        <rect x="5"  y="13" width="5"  height="8"  fill={cSkin}/>
        <rect x="22" y="13" width="5"  height="8"  fill={cSkin}/>
        <rect x="5"  y="13" width="2"  height="8"  fill={SKIN_D}/>
        <rect x="25" y="13" width="2"  height="8"  fill={SKIN_D}/>
        {/* Green shirt/chest */}
        <rect x="9"  y="13" width="14" height="9"  fill={GREEN}/>
        <rect x="9"  y="13" width="14" height="1"  fill={GREEN_D}/>
        <rect x="15" y="13" width="2"  height="9"  fill={GREEN_D}/>
        {/* V-neck opening */}
        <rect x="14" y="13" width="4"  height="2"  fill={cSkin}/>
        <rect x="15" y="15" width="2"  height="2"  fill={cSkin}/>
        {/* Badge on chest */}
        <rect x="11" y="15" width="3"  height="3"  fill={BADGE}/>
        <rect x="12" y="16" width="1"  height="1"  fill="#8a9aa0"/>
        {/* Belt */}
        <rect x="9"  y="22" width="14" height="2"  fill={BELT}/>
        <rect x="14" y="22" width="4"  height="2"  fill="#5a4a3a"/>
        {/* Green upper arm sleeve — very short */}
        <rect x="6"  y="22" width="3"  height="3"  fill={GREEN}/>
        <rect x="23" y="22" width="3"  height="3"  fill={GREEN}/>
        {/* Orange forearms/hands — compact */}
        <rect x="5"  y="25" width="4"  height="2"  fill={cSkin}/>
        <rect x="23" y="25" width="4"  height="2"  fill={cSkin}/>
        <rect x="5"  y="25" width="1"  height="2"  fill={SKIN_D}/>
        <rect x="26" y="25" width="1"  height="2"  fill={SKIN_D}/>
        {/* Gray pants */}
        <rect x="9"  y="24" width="5"  height="7"  fill={PANTS}/>
        <rect x="18" y="24" width="5"  height="7"  fill={PANTS}/>
        <rect x="13" y="24" width="1"  height="7"  fill={PANTS_D}/>
        <rect x="18" y="24" width="1"  height="7"  fill={PANTS_D}/>
        {/* Dark boots */}
        <rect x="9"  y="29" width="5"  height="3"  fill={BOOTS_C}/>
        <rect x="18" y="29" width="5"  height="3"  fill={BOOTS_C}/>
        <rect x="9"  y="29" width="5"  height="1"  fill="#7d5030"/>
        <rect x="18" y="29" width="5"  height="1"  fill="#7d5030"/>
        <rect x="8"  y="31" width="6"  height="1"  fill="#4a2810"/>
        <rect x="18" y="31" width="6"  height="1"  fill="#4a2810"/>
        {damaged && <ViltruDamageMarks/>}
      </svg>
    );
  }

  // ── Tech Jacket: lean exo-suit with human inside ─────────────────────────────
  if (type === "TechJacket") {
    const ARMOR   = "#c8e6f0";
    const ARMOR_D = "#9ab8cc";
    const NAVY    = "#1a2c4a";
    const TEAL    = "#00cec9";
    const GRAY    = "#8fa4b4";
    const SKIN_H  = "#f0c8a0";
    return (
      <svg width={s} height={s} viewBox="0 0 32 32" style={{ imageRendering: "pixelated", opacity }} className={cls}>
        {!chopped && <>
          {/* Dome helmet top — narrower */}
          <rect x="13" y="1"  width="6"  height="2"  fill={ARMOR}/>
          <rect x="11" y="3"  width="10" height="5"  fill={ARMOR}/>
          <rect x="10" y="4"  width="1"  height="5"  fill={ARMOR}/>
          <rect x="21" y="4"  width="1"  height="5"  fill={ARMOR}/>
          <rect x="11" y="3"  width="10" height="1"  fill="#f0f8ff"/>
          {/* Dark visor band */}
          <rect x="11" y="6"  width="10" height="4"  fill={NAVY}/>
          {/* Human face inside visor */}
          <rect x="13" y="7"  width="6"  height="3"  fill={SKIN_H}/>
          <rect x="13" y="7"  width="2"  height="1"  fill="#1a1a2e"/>
          <rect x="17" y="7"  width="2"  height="1"  fill="#1a1a2e"/>
          <rect x="13" y="8"  width="2"  height="1"  fill="#f8f8f8"/>
          <rect x="17" y="8"  width="2"  height="1"  fill="#f8f8f8"/>
          <rect x="14" y="8"  width="1"  height="1"  fill="#74b9ff"/>
          <rect x="18" y="8"  width="1"  height="1"  fill="#74b9ff"/>
          <rect x="14" y="9"  width="4"  height="1"  fill="#b05050"/>
          {/* Visor teal glint strip */}
          <rect x="11" y="6"  width="10" height="1"  fill={TEAL}/>
          {/* Helmet chin */}
          <rect x="12" y="10" width="8"  height="1"  fill={ARMOR_D}/>
        </>}
        {/* Neck collar (dark) */}
        <rect x="14" y="11" width="4"  height="2"  fill={NAVY}/>
        {/* Narrow shoulder pads */}
        <rect x="7"  y="13" width="4"  height="5"  fill={ARMOR}/>
        <rect x="21" y="13" width="4"  height="5"  fill={ARMOR}/>
        <rect x="7"  y="13" width="4"  height="1"  fill="#f0f8ff"/>
        <rect x="21" y="13" width="4"  height="1"  fill="#f0f8ff"/>
        {/* Light armor flanks */}
        <rect x="9"  y="18" width="2"  height="7"  fill={ARMOR}/>
        <rect x="21" y="18" width="2"  height="7"  fill={ARMOR}/>
        {/* Dark navy chest — narrower */}
        <rect x="11" y="18" width="10" height="7"  fill={NAVY}/>
        <rect x="11" y="19" width="10" height="1"  fill="#2a4060"/>
        <rect x="11" y="21" width="10" height="1"  fill="#2a4060"/>
        <rect x="11" y="23" width="10" height="1"  fill="#2a4060"/>
        <rect x="14" y="18" width="1"  height="7"  fill="#2a4060"/>
        <rect x="17" y="18" width="1"  height="7"  fill="#2a4060"/>
        <rect x="11" y="18" width="10" height="1"  fill={TEAL}/>
        {/* Left arm — slimmer */}
        <rect x="7"  y="18" width="3"  height="5"  fill={ARMOR}/>
        <rect x="8"  y="23" width="2"  height="5"  fill={NAVY}/>
        {/* Right arm — slimmer */}
        <rect x="22" y="18" width="3"  height="5"  fill={ARMOR}/>
        <rect x="22" y="23" width="2"  height="5"  fill={NAVY}/>
        {/* Waist connector */}
        <rect x="11" y="25" width="10" height="2"  fill={GRAY}/>
        {/* Thigh armor — narrower */}
        <rect x="12" y="27" width="3"  height="3"  fill={ARMOR}/>
        <rect x="17" y="27" width="3"  height="3"  fill={ARMOR}/>
        {/* Knee pads */}
        <rect x="12" y="28" width="3"  height="2"  fill={ARMOR_D}/>
        <rect x="17" y="28" width="3"  height="2"  fill={ARMOR_D}/>
        {/* Lower legs */}
        <rect x="12" y="30" width="3"  height="2"  fill={ARMOR}/>
        <rect x="17" y="30" width="3"  height="2"  fill={ARMOR}/>
        {/* Flat foot plates */}
        <rect x="11" y="31" width="5"  height="1"  fill={ARMOR_D}/>
        <rect x="16" y="31" width="5"  height="1"  fill={ARMOR_D}/>
        {damaged && <ViltruDamageMarks/>}
      </svg>
    );
  }

  // ── Thragg: supreme Viltrumite overlord ──────────────────────────────────────
  if (type === "Thragg") {
    const cSkin   = skinTone ?? "#d4c4a0";
    const RED_S   = "#c0392b";
    const RED_D   = "#922b21";
    const BOOTS_C = "#7b241c";
    const HAIR    = hairTone ?? "#1a1a1a";
    const GRAY_T  = "#909090";
    const GRAY_TD = "#707070";
    const LOGO    = "#909090";
    const LOGO_D  = "#707070";
    return (
      <svg width={s} height={s} viewBox="0 0 32 32" style={{ imageRendering: "pixelated", opacity }} className={cls}>
        {!chopped && <>
          {/* Crown hair tuft */}
          <rect x="12" y="0"  width="8"  height="2"  fill={HAIR}/>
          <rect x="11" y="1"  width="10" height="1"  fill={HAIR}/>
          {/* Black swept-back hair */}
          <rect x="10" y="2"  width="12" height="2"  fill={HAIR}/>
          <rect x="8"  y="2"  width="3"  height="5"  fill={HAIR}/>
          <rect x="21" y="2"  width="3"  height="5"  fill={HAIR}/>
          <rect x="10" y="3"  width="12" height="1"  fill={HAIR}/>
          {/* Face */}
          <rect x="10" y="3"  width="12" height="9"  fill={cSkin}/>
          <rect x="9"  y="5"  width="1"  height="6"  fill={cSkin}/>
          <rect x="22" y="5"  width="1"  height="6"  fill={cSkin}/>
          {/* Heavy brows */}
          <rect x="11" y="6"  width="3"  height="1"  fill={HAIR}/>
          <rect x="18" y="6"  width="3"  height="1"  fill={HAIR}/>
          {/* Intense eyes */}
          <rect x="11" y="7"  width="3"  height="2"  fill="#e8e8e8"/>
          <rect x="12" y="7"  width="1"  height="1"  fill="#1a1a2e"/>
          <rect x="18" y="7"  width="3"  height="2"  fill="#e8e8e8"/>
          <rect x="19" y="7"  width="1"  height="1"  fill="#1a1a2e"/>
          {/* Nose bridge */}
          <rect x="15" y="9"  width="2"  height="1"  fill="#b09070"/>
          {/* Mustache — thick, dark */}
          <rect x="13" y="10" width="6"  height="2"  fill={HAIR}/>
          <rect x="12" y="11" width="8"  height="1"  fill={HAIR}/>
          {/* Strong jaw */}
          <rect x="10" y="12" width="12" height="1"  fill="#a08060"/>
          {/* Neck */}
          <rect x="14" y="13" width="4"  height="2"  fill={cSkin}/>
        </>}
        {/* Red Viltrumite suit body — wider */}
        <rect x="9"  y="15" width="14" height="9"  fill={RED_S}/>
        {/* Gray accent lines across top of suit */}
        <rect x="9"  y="15" width="14" height="1"  fill={GRAY_T}/>
        <rect x="9"  y="17" width="14" height="1"  fill={GRAY_TD}/>
        {/* Center seam — red-dark */}
        <rect x="15" y="15" width="2"  height="9"  fill={RED_D}/>
        {/* Viltrumite logo — gray circle with cuts */}
        <rect x="14" y="16" width="4"  height="1"  fill={LOGO}/>
        <rect x="13" y="17" width="6"  height="1"  fill={LOGO}/>
        <rect x="12" y="18" width="8"  height="1"  fill={LOGO}/>
        <rect x="12" y="19" width="8"  height="1"  fill={LOGO_D}/>
        <rect x="12" y="20" width="8"  height="1"  fill={LOGO}/>
        <rect x="13" y="21" width="6"  height="1"  fill={LOGO}/>
        <rect x="14" y="22" width="4"  height="1"  fill={LOGO}/>
        {/* Center vertical cut */}
        <rect x="15" y="16" width="2"  height="7"  fill={RED_S}/>
        {/* Left side notch */}
        <rect x="12" y="18" width="1"  height="2"  fill={RED_S}/>
        {/* Right bottom cut */}
        <rect x="18" y="20" width="2"  height="3"  fill={RED_S}/>
        {/* Red pauldrons — wider */}
        <rect x="7"  y="14" width="4"  height="6"  fill={RED_S}/>
        <rect x="21" y="14" width="4"  height="6"  fill={RED_S}/>
        <rect x="7"  y="14" width="4"  height="1"  fill={GRAY_T}/>
        <rect x="21" y="14" width="4"  height="1"  fill={GRAY_T}/>
        {/* Arms — short */}
        <rect x="7"  y="20" width="2"  height="4"  fill={RED_S}/>
        <rect x="23" y="20" width="2"  height="4"  fill={RED_S}/>
        {/* Hands */}
        <rect x="7"  y="24" width="2"  height="2"  fill={cSkin}/>
        <rect x="23" y="24" width="2"  height="2"  fill={cSkin}/>
        {/* Dark red belt */}
        <rect x="10" y="24" width="12" height="2"  fill={RED_D}/>
        {/* Gray Viltrumite waist cloth */}
        <rect x="12" y="26" width="8"  height="4"  fill={GRAY_T}/>
        <rect x="15" y="26" width="2"  height="3"  fill={GRAY_TD}/>
        <rect x="11" y="25" width="3"  height="2"  fill={GRAY_TD}/>
        <rect x="18" y="25" width="3"  height="2"  fill={GRAY_TD}/>
        {/* Red suit legs (visible beside cloth) */}
        <rect x="10" y="26" width="2"  height="3"  fill={RED_S}/>
        <rect x="20" y="26" width="2"  height="3"  fill={RED_S}/>
        {/* Dark red boots */}
        <rect x="10" y="29" width="4"  height="3"  fill={BOOTS_C}/>
        <rect x="18" y="29" width="4"  height="3"  fill={BOOTS_C}/>
        <rect x="10" y="29" width="4"  height="1"  fill="#9b3428"/>
        <rect x="18" y="29" width="4"  height="1"  fill="#9b3428"/>
        <rect x="9"  y="31" width="5"  height="1"  fill="#5a1a10"/>
        <rect x="18" y="31" width="5"  height="1"  fill="#5a1a10"/>
        {damaged && <ViltruDamageMarks/>}
      </svg>
    );
  }

  // ─── ROGNARR ────────────────────────────────────────────────────────────────
  if (type === "Rognarr") {
    const SKIN_R  = "#e67e22";
    const SKIN_D  = "#c05b1a";
    const BACK_R  = "#a84300";
    const EYE_R   = "#f1c40f";
    const TOOTH_R = "#f5f5f5";
    const CLAW_R  = "#d4b483";
    return (
      <svg width={s} height={s} viewBox="0 0 32 32" style={{ imageRendering: "pixelated", opacity }} className={cls}>
        {!chopped && <>
          {/* Dorsal spine crests */}
          <rect x="15" y="1"  width="2"  height="2"  fill={BACK_R}/>
          <rect x="12" y="2"  width="2"  height="3"  fill={BACK_R}/>
          <rect x="18" y="2"  width="2"  height="3"  fill={BACK_R}/>
          {/* Wide dinosaur skull */}
          <rect x="9"  y="3"  width="14" height="5"  fill={SKIN_R}/>
          <rect x="8"  y="4"  width="2"  height="4"  fill={SKIN_R}/>
          <rect x="22" y="4"  width="2"  height="4"  fill={SKIN_R}/>
          {/* Top skull ridge */}
          <rect x="10" y="3"  width="12" height="1"  fill={BACK_R}/>
          {/* Heavy brow ridges overhanging eyes */}
          <rect x="8"  y="5"  width="6"  height="1"  fill={BACK_R}/>
          <rect x="18" y="5"  width="6"  height="1"  fill={BACK_R}/>
          {/* Left eye — large round yellow */}
          <rect x="9"  y="5"  width="4"  height="3"  fill="#fff9d0"/>
          <rect x="9"  y="5"  width="4"  height="3"  fill={EYE_R} opacity="0.85"/>
          <rect x="10" y="6"  width="2"  height="2"  fill="#111"/>
          <rect x="10" y="6"  width="1"  height="1"  fill="#444"/>
          {/* Right eye — large round yellow */}
          <rect x="19" y="5"  width="4"  height="3"  fill="#fff9d0"/>
          <rect x="19" y="5"  width="4"  height="3"  fill={EYE_R} opacity="0.85"/>
          <rect x="21" y="6"  width="2"  height="2"  fill="#111"/>
          <rect x="21" y="6"  width="1"  height="1"  fill="#444"/>
          {/* Upper jaw / snout (long, prominent) */}
          <rect x="11" y="8"  width="10" height="4"  fill={SKIN_R}/>
          <rect x="11" y="8"  width="10" height="1"  fill={SKIN_D}/>
          {/* Nostrils */}
          <rect x="13" y="9"  width="2"  height="1"  fill={SKIN_D}/>
          <rect x="17" y="9"  width="2"  height="1"  fill={SKIN_D}/>
          {/* Lower jaw */}
          <rect x="11" y="11" width="10" height="3"  fill={SKIN_D}/>
          {/* Upper teeth protruding down (rendered over lower jaw) */}
          <rect x="12" y="11" width="2"  height="3"  fill={TOOTH_R}/>
          <rect x="16" y="11" width="2"  height="2"  fill={TOOTH_R}/>
          <rect x="19" y="11" width="2"  height="3"  fill={TOOTH_R}/>
          {/* Lower teeth (between upper teeth gaps) */}
          <rect x="14" y="12" width="2"  height="2"  fill={TOOTH_R}/>
          <rect x="18" y="12" width="1"  height="1"  fill={TOOTH_R}/>
        </>}
        {/* Body */}
        <rect x="8"  y="14" width="16" height="9"  fill={SKIN_R}/>
        {/* Dark back/ridges across top of body */}
        <rect x="8"  y="14" width="16" height="2"  fill={BACK_R}/>
        {/* Belly shading */}
        <rect x="13" y="16" width="6"  height="7"  fill={SKIN_D}/>
        {/* Left arm */}
        <rect x="3"  y="14" width="5"  height="7"  fill={SKIN_R}/>
        <rect x="3"  y="14" width="5"  height="1"  fill={BACK_R}/>
        {/* Right arm */}
        <rect x="24" y="14" width="5"  height="7"  fill={SKIN_R}/>
        <rect x="24" y="14" width="5"  height="1"  fill={BACK_R}/>
        {/* Left claws */}
        <rect x="2"  y="21" width="1"  height="4"  fill={CLAW_R}/>
        <rect x="4"  y="21" width="1"  height="3"  fill={CLAW_R}/>
        <rect x="6"  y="21" width="1"  height="3"  fill={CLAW_R}/>
        {/* Right claws */}
        <rect x="25" y="21" width="1"  height="3"  fill={CLAW_R}/>
        <rect x="27" y="21" width="1"  height="3"  fill={CLAW_R}/>
        <rect x="29" y="21" width="1"  height="4"  fill={CLAW_R}/>
        {/* Midsection */}
        <rect x="9"  y="22" width="14" height="2"  fill={SKIN_D}/>
        {/* Left leg */}
        <rect x="9"  y="23" width="6"  height="8"  fill={SKIN_R}/>
        <rect x="9"  y="23" width="6"  height="1"  fill={BACK_R}/>
        {/* Right leg */}
        <rect x="17" y="23" width="6"  height="8"  fill={SKIN_R}/>
        <rect x="17" y="23" width="6"  height="1"  fill={BACK_R}/>
        {/* Foot claws */}
        <rect x="8"  y="30" width="1"  height="3"  fill={CLAW_R}/>
        <rect x="10" y="30" width="1"  height="3"  fill={CLAW_R}/>
        <rect x="12" y="30" width="1"  height="2"  fill={CLAW_R}/>
        <rect x="17" y="30" width="1"  height="2"  fill={CLAW_R}/>
        <rect x="19" y="30" width="1"  height="3"  fill={CLAW_R}/>
        <rect x="21" y="30" width="1"  height="3"  fill={CLAW_R}/>
        {/* Tail — curls down-right from body */}
        <rect x="23" y="19" width="6"  height="3"  fill={SKIN_R}/>
        <rect x="24" y="22" width="5"  height="2"  fill={SKIN_R}/>
        <rect x="25" y="24" width="4"  height="2"  fill={SKIN_D}/>
        <rect x="27" y="26" width="3"  height="1"  fill={BACK_R}/>
      </svg>
    );
  }

  // ─── SUPREME VILTRUMITE ──────────────────────────────────────────────────────
  if (type === "Supreme Viltrumite") {
    const SUIT  = "#0d0d1a";
    const SUIT2 = "#1a1a3a";
    const GOLD  = "#d4af37";
    const GOLDD = "#a07c1a";
    const SKIN_SV = skinTone ?? "#c0a888";
    const HAIR_SV = hairTone ?? "#1a1a2e";
    const RED_SV  = "#7b0000";
    return (
      <svg width={s} height={s} viewBox="0 0 32 32" style={{ imageRendering: "pixelated", opacity }} className={cls}>
        {!chopped && <>
          {/* Swept back hair */}
          <rect x="10" y="2"  width="12" height="2"  fill={HAIR_SV}/>
          <rect x="8"  y="2"  width="3"  height="5"  fill={HAIR_SV}/>
          <rect x="21" y="2"  width="3"  height="5"  fill={HAIR_SV}/>
          {/* Face */}
          <rect x="10" y="4"  width="12" height="9"  fill={SKIN_SV}/>
          <rect x="9"  y="6"  width="1"  height="6"  fill={SKIN_SV}/>
          <rect x="22" y="6"  width="1"  height="6"  fill={SKIN_SV}/>
          {/* Heavy brows */}
          <rect x="11" y="7"  width="3"  height="1"  fill={HAIR_SV}/>
          <rect x="18" y="7"  width="3"  height="1"  fill={HAIR_SV}/>
          {/* Cold red eyes */}
          <rect x="11" y="8"  width="3"  height="2"  fill="#e8e8e8"/>
          <rect x="12" y="8"  width="1"  height="1"  fill={RED_SV}/>
          <rect x="18" y="8"  width="3"  height="2"  fill="#e8e8e8"/>
          <rect x="19" y="8"  width="1"  height="1"  fill={RED_SV}/>
          {/* Nose */}
          <rect x="15" y="10" width="2"  height="1"  fill="#9a8060"/>
          {/* Jaw */}
          <rect x="10" y="13" width="12" height="1"  fill="#9a7050"/>
          {/* Neck */}
          <rect x="14" y="14" width="4"  height="2"  fill={SKIN_SV}/>
        </>}
        {/* Imposing dark suit body */}
        <rect x="9"  y="16" width="14" height="9"  fill={SUIT}/>
        {/* Gold accent across top */}
        <rect x="9"  y="16" width="14" height="1"  fill={GOLD}/>
        {/* Center gold seam */}
        <rect x="15" y="16" width="2"  height="9"  fill={GOLDD}/>
        {/* Gold Viltrumite circle emblem with cuts */}
        <rect x="14" y="17" width="4"  height="1"  fill={GOLD}/>
        <rect x="13" y="18" width="6"  height="1"  fill={GOLD}/>
        <rect x="12" y="19" width="8"  height="1"  fill={GOLD}/>
        <rect x="12" y="20" width="8"  height="1"  fill={GOLDD}/>
        <rect x="12" y="21" width="8"  height="1"  fill={GOLD}/>
        <rect x="13" y="22" width="6"  height="1"  fill={GOLD}/>
        <rect x="14" y="23" width="4"  height="1"  fill={GOLD}/>
        {/* Center vertical cut */}
        <rect x="15" y="17" width="2"  height="7"  fill={SUIT}/>
        {/* Left side notch */}
        <rect x="12" y="19" width="1"  height="2"  fill={SUIT}/>
        {/* Right bottom cut */}
        <rect x="18" y="21" width="2"  height="3"  fill={SUIT}/>
        {/* Heavy pauldrons — dark with gold trim */}
        <rect x="5"  y="14" width="5"  height="7"  fill={SUIT}/>
        <rect x="22" y="14" width="5"  height="7"  fill={SUIT}/>
        <rect x="5"  y="14" width="5"  height="1"  fill={GOLD}/>
        <rect x="22" y="14" width="5"  height="1"  fill={GOLD}/>
        {/* Arms */}
        <rect x="8"  y="21" width="2"  height="5"  fill={SKIN_SV}/>
        <rect x="22" y="21" width="2"  height="5"  fill={SKIN_SV}/>
        {/* Gold bracers */}
        <rect x="5"  y="22" width="3"  height="4"  fill={GOLDD}/>
        <rect x="24" y="22" width="3"  height="4"  fill={GOLDD}/>
        <rect x="5"  y="22" width="3"  height="1"  fill={GOLD}/>
        <rect x="24" y="22" width="3"  height="1"  fill={GOLD}/>
        {/* Dark belt with gold buckle */}
        <rect x="10" y="25" width="12" height="2"  fill={SUIT}/>
        <rect x="14" y="25" width="4"  height="2"  fill={GOLD}/>
        {/* Dark waist cloth */}
        <rect x="12" y="27" width="8"  height="4"  fill={SUIT}/>
        <rect x="12" y="27" width="8"  height="1"  fill={GOLDD}/>
        <rect x="15" y="27" width="2"  height="4"  fill={GOLDD}/>
        {/* Legs */}
        <rect x="10" y="27" width="2"  height="4"  fill={SUIT}/>
        <rect x="20" y="27" width="2"  height="4"  fill={SUIT}/>
        {/* Dark boots with gold */}
        <rect x="10" y="29" width="4"  height="3"  fill={SUIT}/>
        <rect x="18" y="29" width="4"  height="3"  fill={SUIT}/>
        <rect x="10" y="29" width="4"  height="1"  fill={GOLD}/>
        <rect x="18" y="29" width="4"  height="1"  fill={GOLD}/>
        <rect x="9"  y="31" width="5"  height="1"  fill={GOLDD}/>
        <rect x="18" y="31" width="5"  height="1"  fill={GOLDD}/>
        {damaged && <ViltruDamageMarks/>}
      </svg>
    );
  }

  // Nolan's Elite
  const ELITE = "#1c2833";
  const RED   = "#c0392b";
  return (
    <svg width={s} height={s} viewBox="0 0 32 32" style={{ imageRendering: "pixelated", opacity }} className={cls}>
      {!chopped && <>
        {/* Swept hair */}
        <rect x="12" y="3" width="9" height="2" fill={hair}/>
        <rect x="10" y="5" width="12" height="2" fill={hair}/>
        <rect x="8"  y="7" width="3" height="7" fill={hair}/>
        <rect x="10" y="7" width="12" height="1" fill={hair}/>
        {/* Face */}
        <rect x="10" y="7" width="12" height="8" fill={skin}/>
        <rect x="9"  y="11" width="1" height="1" fill={skin}/>
        <rect x="22" y="11" width="1" height="1" fill={skin}/>
        <rect x="11" y="10" width="3" height="1" fill="#1a1a2e"/>
        <rect x="18" y="10" width="3" height="1" fill="#1a1a2e"/>
        <rect x="11" y="11" width="3" height="1" fill="#f8f8f8"/>
        <rect x="18" y="11" width="3" height="1" fill="#f8f8f8"/>
        <rect x="12" y="11" width="1" height="1" fill={RED}/>
        <rect x="19" y="11" width="1" height="1" fill={RED}/>
        <rect x="14" y="14" width="4" height="1" fill="#7f8c8d"/>
        {/* Neck */}
        <rect x="14" y="15" width="4" height="2" fill={skin}/>
      </>}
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
  enemyType,
}: {
  skinColor?: string;
  hairColor?: string;
  flipped?: boolean;
  enemyType?: string;
}) {
  const headCls = flipped ? "chop-head-fly-left" : "chop-head-fly";
  const isRognarr = enemyType === "Rognarr";
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 20, overflow: "visible" }}>
      {/* Flying head — exactly same size/position as the original sprite head */}
      <svg
        className={headCls}
        width={100} height={100}
        viewBox="0 0 32 32"
        style={{ imageRendering: "pixelated", position: "absolute", top: 0, left: 0 }}
      >
        {isRognarr ? <>
          {/* Rognarr dinosaur head */}
          <rect x="12" y="2"  width="2"  height="2"  fill="#a84300"/>
          <rect x="18" y="2"  width="2"  height="2"  fill="#a84300"/>
          <rect x="9"  y="3"  width="14" height="5"  fill="#e67e22"/>
          <rect x="8"  y="4"  width="2"  height="3"  fill="#e67e22"/>
          <rect x="22" y="4"  width="2"  height="3"  fill="#e67e22"/>
          <rect x="10" y="3"  width="12" height="1"  fill="#a84300"/>
          <rect x="8"  y="5"  width="5"  height="1"  fill="#a84300"/>
          <rect x="19" y="5"  width="5"  height="1"  fill="#a84300"/>
          <rect x="9"  y="5"  width="4"  height="3"  fill="#fff9d0"/>
          <rect x="9"  y="5"  width="4"  height="3"  fill="#f1c40f" opacity="0.85"/>
          <rect x="10" y="6"  width="2"  height="2"  fill="#333"/>
          <rect x="19" y="5"  width="4"  height="3"  fill="#fff9d0"/>
          <rect x="19" y="5"  width="4"  height="3"  fill="#f1c40f" opacity="0.85"/>
          <rect x="21" y="6"  width="2"  height="2"  fill="#333"/>
          <rect x="11" y="8"  width="10" height="3"  fill="#e67e22"/>
          <rect x="11" y="8"  width="10" height="1"  fill="#c05b1a"/>
          <rect x="11" y="10" width="10" height="2"  fill="#c05b1a"/>
          <rect x="12" y="10" width="2"  height="3"  fill="#f5f5f5"/>
          <rect x="16" y="10" width="2"  height="2"  fill="#f5f5f5"/>
          <rect x="19" y="10" width="2"  height="3"  fill="#f5f5f5"/>
          {/* Severed neck — blood */}
          <rect x="11" y="13" width="10" height="2"  fill="#c0392b"/>
          <rect x="12" y="15" width="8"  height="1"  fill="#8b0000"/>
        </> : <>
          {/* Human head */}
          <rect x="13" y="3" width="6" height="2" fill={hairColor}/>
          <rect x="11" y="5" width="10" height="2" fill={hairColor}/>
          <rect x="10" y="7" width="12" height="1" fill={hairColor}/>
          <rect x="10" y="7" width="1" height="4" fill={hairColor}/>
          <rect x="21" y="7" width="1" height="4" fill={hairColor}/>
          {/* Face */}
          <rect x="10" y="7" width="12" height="8" fill={skinColor}/>
          <rect x="9"  y="11" width="1" height="1" fill={skinColor}/>
          <rect x="22" y="11" width="1" height="1" fill={skinColor}/>
          {/* Eyes */}
          <rect x="11" y="10" width="3" height="1" fill="#1a1a2e"/>
          <rect x="18" y="10" width="3" height="1" fill="#1a1a2e"/>
          <rect x="11" y="11" width="3" height="1" fill="#f8f8f8"/>
          <rect x="18" y="11" width="3" height="1" fill="#f8f8f8"/>
          <rect x="12" y="11" width="1" height="1" fill="#c0392b"/>
          <rect x="19" y="11" width="1" height="1" fill="#c0392b"/>
          {/* Mouth */}
          <rect x="13" y="14" width="6" height="1" fill="#922b21"/>
          {/* Severed neck — blood at bottom */}
          <rect x="11" y="15" width="10" height="2" fill="#c0392b"/>
          <rect x="12" y="17" width="8"  height="1" fill="#8b0000"/>
        </>}
      </svg>
      {/* Animated blood drops — constant spray from neck */}
      <svg
        width={100} height={100}
        viewBox="0 0 32 32"
        style={{ imageRendering: "pixelated", position: "absolute", top: 0, left: 0, overflow: "visible" }}
      >
        {[
          { x: 11, delay: 0,   size: 3, dark: false },
          { x: 14, delay: 80,  size: 2, dark: true  },
          { x: 17, delay: 160, size: 3, dark: false },
          { x: 12, delay: 240, size: 2, dark: false },
          { x: 16, delay: 50,  size: 2, dark: true  },
          { x: 19, delay: 130, size: 3, dark: false },
          { x: 10, delay: 210, size: 2, dark: false },
          { x: 15, delay: 290, size: 2, dark: true  },
          { x: 13, delay: 360, size: 3, dark: false },
          { x: 18, delay: 20,  size: 2, dark: false },
        ].map(({ x, delay, size, dark }, i) => (
          <rect
            key={i}
            x={x} y={15}
            width={size} height={size + 1}
            fill={dark ? "#8b0000" : "#c0392b"}
            className="blood-drop"
            style={{ animationDelay: `${delay}ms` }}
          />
        ))}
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
  chopped?: boolean;
  beard?: boolean;
  isEmperor?: boolean;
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
  chopped = false,
  beard = false,
  isEmperor = false,
}: PlayerAvatarProps) {
  const s = size;
  const skin = skinColor ?? (race ? RACE_DEFAULT_SKIN[race] ?? "#e8d5b7" : "#e8d5b7");
  const hs  = (hairStyle || "mark") as HairStyle;
  const hsd = (hairSides  || "none") as HairSides;

  // Body width by build — emperor is always bulky+
  const baseBt = isEmperor ? "bulky" : bodyType;
  const bx = baseBt === "lean" ? 11 : baseBt === "bulky" ? 9  : 10;
  const bw = baseBt === "lean" ? 10 : baseBt === "bulky" ? 14 : 12;
  // Emperor gets 1 extra px each side
  const ebx = isEmperor ? bx - 1 : bx;
  const ebw = isEmperor ? bw + 2 : bw;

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
      {/* Beard */}
      {beard && (
        <>
          <rect x="11" y="14" width="10" height="1" fill={hairColor}/>
          <rect x="10" y="15" width="12" height="2" fill={hairColor}/>
          <rect x="11" y="17" width="10" height="1" fill={hairColor}/>
          <rect x="12" y="18" width="8"  height="1" fill={hairColor}/>
        </>
      )}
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
    const W   = "#f0f0f0";
    const WL  = "#8ea8b2";
    const LG  = "#909090";  // emperor logo gray
    const LGD = "#707070";
    const legsY = isEmperor ? 30 : 29;
    const bodyH = isEmperor ? 6 : 5;
    return (
      <svg width={s} height={s} viewBox="0 0 32 32" style={{ imageRendering: "pixelated" }}>
        {!chopped && Head}
        {/* White bodysuit */}
        <rect x={ebx} y="17" width={ebw} height={bodyH} fill={W}/>
        {/* Shoulder seam line */}
        <rect x={ebx} y="17" width={ebw} height="1" fill={WL}/>
        {/* Center seam */}
        <rect x="15" y="18" width="2" height={bodyH - 1} fill={WL}/>
        {/* Gray waist cloth */}
        <ViltrumiteCloth/>
        {/* Arms */}
        <rect x={ebx - 2} y="17" width="2" height="6" fill={W}/>
        <rect x={ebx + ebw} y="17" width="2" height="6" fill={W}/>
        {/* Arm mid seam line */}
        <rect x={ebx - 2} y="20" width="2" height="1" fill={WL}/>
        <rect x={ebx + ebw} y="20" width="2" height="1" fill={WL}/>
        {/* Fists */}
        <rect x={ebx - 2} y="23" width="2" height="2" fill={skin}/>
        <rect x={ebx + ebw} y="23" width="2" height="2" fill={skin}/>
        {/* Emperor logo — gray circle with cuts */}
        {isEmperor && <>
          <rect x="14" y="17" width="4" height="1" fill={LG}/>
          <rect x="13" y="18" width="6" height="1" fill={LG}/>
          <rect x="12" y="19" width="8" height="1" fill={LG}/>
          <rect x="12" y="20" width="8" height="1" fill={LGD}/>
          <rect x="12" y="21" width="8" height="1" fill={LG}/>
          <rect x="13" y="22" width="6" height="1" fill={LG}/>
          <rect x="14" y="23" width="4" height="1" fill={LG}/>
          {/* Center vertical cut */}
          <rect x="15" y="17" width="2" height="7" fill={W}/>
          {/* Left side notch */}
          <rect x="12" y="19" width="1" height="2" fill={W}/>
          {/* Right bottom cut */}
          <rect x="18" y="21" width="2" height="3" fill={W}/>
        </>}
        {/* Legs */}
        <rect x={ebx + 1}              y={legsY} width={Math.floor(ebw/2) - 1} height="4" fill={W}/>
        <rect x={ebx + Math.ceil(ebw/2) + 1} y={legsY} width={Math.floor(ebw/2) - 1} height="4" fill={W}/>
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
        {!chopped && Head}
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
      {!chopped && Head}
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
