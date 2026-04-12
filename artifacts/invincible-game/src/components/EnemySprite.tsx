import type { HairStyle, HairSides, EquipSlot } from "@/types/game";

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

// ── Damage marks at 48x48 ────────────────────────────────────────────────────
function DamageMarks48() {
  return (
    <>
      <rect x="24" y="13" width="3" height="6" fill="#8b0000" opacity="0.75"/>
      <rect x="16" y="27" width="4" height="3" fill="#c0392b" opacity="0.85"/>
      <rect x="27" y="30" width="3" height="2" fill="#c0392b" opacity="0.7"/>
      <rect x="21" y="25" width="3" height="2" fill="#555"/>
    </>
  );
}

export function EnemySprite({ type, size = 120, shake = false, dead = false, damaged = false, chopped = false, skinTone, hairTone }: EnemySpriteProps) {
  const s = size;
  const opacity = dead ? 0.3 : 1;
  const cls = shake ? "battle-shake" : "";

  // ── SKRAWLER ──────────────────────────────────────────────────────────────
  if (type === "Skrawler") {
    const BO = "#e67e22";
    const BD = "#c05c11";
    const EB = "#7b1a1a";
    const EC = "#f1c40f";
    const EH = "#fffde0";
    const WG = "#1a2633";
    const WV = "#2c3e50";
    return (
      <svg width={s} height={s} viewBox="0 0 48 48" style={{ imageRendering: "pixelated", opacity }} className={cls}>
        {/* Wings (drawn behind body) */}
        <rect x="2"  y="18" width="16" height="22" fill={WG} opacity="0.72"/>
        <rect x="3"  y="20" width="1"  height="18" fill={WV}/>
        <rect x="7"  y="19" width="1"  height="16" fill={WV}/>
        <rect x="11" y="20" width="1"  height="14" fill={WV}/>
        <rect x="15" y="21" width="1"  height="11" fill={WV}/>
        <rect x="30" y="18" width="16" height="22" fill={WG} opacity="0.72"/>
        <rect x="44" y="20" width="1"  height="18" fill={WV}/>
        <rect x="40" y="19" width="1"  height="16" fill={WV}/>
        <rect x="36" y="20" width="1"  height="14" fill={WV}/>
        <rect x="32" y="21" width="1"  height="11" fill={WV}/>
        {/* Antennae */}
        <rect x="20" y="1"  width="2"  height="7"  fill={BD}/>
        <rect x="26" y="1"  width="2"  height="7"  fill={BD}/>
        <rect x="18" y="1"  width="2"  height="2"  fill={BD}/>
        <rect x="28" y="1"  width="2"  height="2"  fill={BD}/>
        {/* Head */}
        <rect x="14" y="7"  width="20" height="1"  fill={BD}/>
        <rect x="12" y="8"  width="24" height="8"  fill={BO}/>
        <rect x="14" y="16" width="20" height="2"  fill={BO}/>
        <rect x="14" y="7"  width="20" height="2"  fill={BD}/>
        {/* Left compound eye */}
        <rect x="12" y="9"  width="7"  height="7"  fill={EB}/>
        <rect x="13" y="10" width="2"  height="2"  fill={EC}/>
        <rect x="16" y="10" width="2"  height="2"  fill={EC}/>
        <rect x="13" y="13" width="2"  height="2"  fill={EC}/>
        <rect x="16" y="13" width="2"  height="2"  fill={EC}/>
        <rect x="13" y="10" width="1"  height="1"  fill={EH}/>
        {/* Right compound eye */}
        <rect x="29" y="9"  width="7"  height="7"  fill={EB}/>
        <rect x="30" y="10" width="2"  height="2"  fill={EC}/>
        <rect x="33" y="10" width="2"  height="2"  fill={EC}/>
        <rect x="30" y="13" width="2"  height="2"  fill={EC}/>
        <rect x="33" y="13" width="2"  height="2"  fill={EC}/>
        <rect x="30" y="10" width="1"  height="1"  fill={EH}/>
        {/* Mandibles */}
        <rect x="18" y="17" width="3"  height="5"  fill={BD}/>
        <rect x="27" y="17" width="3"  height="5"  fill={BD}/>
        <rect x="21" y="19" width="3"  height="3"  fill={BD}/>
        <rect x="24" y="19" width="3"  height="3"  fill={BD}/>
        {/* Thorax */}
        <rect x="17" y="20" width="14" height="12" fill={BO}/>
        <rect x="17" y="20" width="14" height="2"  fill={BD}/>
        <rect x="23" y="22" width="2"  height="10" fill={BD} opacity="0.45"/>
        {/* Front legs */}
        <rect x="7"  y="22" width="10" height="2"  fill={BD}/>
        <rect x="6"  y="24" width="2"  height="7"  fill={BD}/>
        <rect x="31" y="22" width="10" height="2"  fill={BD}/>
        <rect x="40" y="24" width="2"  height="7"  fill={BD}/>
        {/* Mid legs */}
        <rect x="4"  y="26" width="13" height="2"  fill={BD}/>
        <rect x="4"  y="28" width="2"  height="9"  fill={BD}/>
        <rect x="31" y="26" width="13" height="2"  fill={BD}/>
        <rect x="42" y="28" width="2"  height="9"  fill={BD}/>
        {/* Rear legs */}
        <rect x="4"  y="30" width="13" height="2"  fill={BD}/>
        <rect x="4"  y="32" width="2"  height="12" fill={BD}/>
        <rect x="31" y="30" width="13" height="2"  fill={BD}/>
        <rect x="42" y="32" width="2"  height="12" fill={BD}/>
        {/* Abdomen */}
        <rect x="19" y="32" width="10" height="2"  fill={BD}/>
        <rect x="17" y="34" width="14" height="10" fill={BO}/>
        <rect x="17" y="37" width="14" height="1"  fill={BD}/>
        <rect x="17" y="40" width="14" height="1"  fill={BD}/>
        <rect x="19" y="44" width="10" height="2"  fill={BD}/>
      </svg>
    );
  }

  // ── CRITTER ───────────────────────────────────────────────────────────────
  if (type === "Critter") {
    const GN = "#27ae60";
    const GD = "#1e8449";
    const GL = "#2ecc71";
    const EY = "#f1c40f";
    const TG = "#e74c3c";
    const CL = "#1a5e36";
    return (
      <svg width={s} height={s} viewBox="0 0 48 48" style={{ imageRendering: "pixelated", opacity }} className={cls}>
        {/* Head */}
        <rect x="12" y="6"  width="20" height="12" fill={GN}/>
        <rect x="10" y="8"  width="24" height="8"  fill={GN}/>
        <rect x="12" y="6"  width="20" height="2"  fill={GD}/>
        {/* Scale stripes */}
        <rect x="12" y="9"  width="20" height="1"  fill={GD} opacity="0.5"/>
        <rect x="12" y="12" width="20" height="1"  fill={GD} opacity="0.5"/>
        {/* Left eye */}
        <rect x="12" y="8"  width="6"  height="5"  fill={GL}/>
        <rect x="13" y="9"  width="4"  height="3"  fill={EY}/>
        <rect x="15" y="9"  width="1"  height="3"  fill="#111"/>
        <rect x="13" y="9"  width="1"  height="1"  fill="#fff"/>
        {/* Right eye */}
        <rect x="30" y="8"  width="6"  height="5"  fill={GL}/>
        <rect x="31" y="9"  width="4"  height="3"  fill={EY}/>
        <rect x="33" y="9"  width="1"  height="3"  fill="#111"/>
        <rect x="31" y="9"  width="1"  height="1"  fill="#fff"/>
        {/* Snout extending right */}
        <rect x="32" y="13" width="8"  height="4"  fill={GN}/>
        <rect x="38" y="14" width="2"  height="2"  fill={GD}/>
        {/* Tongue forked */}
        <rect x="40" y="15" width="5"  height="1"  fill={TG}/>
        <rect x="44" y="14" width="1"  height="1"  fill={TG}/>
        <rect x="44" y="16" width="1"  height="1"  fill={TG}/>
        {/* Neck */}
        <rect x="20" y="18" width="8"  height="3"  fill={GN}/>
        {/* Body */}
        <rect x="14" y="21" width="18" height="14" fill={GN}/>
        <rect x="18" y="23" width="10" height="12" fill={GL}/>
        <rect x="14" y="24" width="18" height="1"  fill={GD} opacity="0.6"/>
        <rect x="14" y="28" width="18" height="1"  fill={GD} opacity="0.6"/>
        <rect x="14" y="32" width="18" height="1"  fill={GD} opacity="0.6"/>
        {/* Left arm */}
        <rect x="6"  y="21" width="8"  height="5"  fill={GN}/>
        <rect x="4"  y="25" width="4"  height="2"  fill={GD}/>
        <rect x="3"  y="25" width="2"  height="5"  fill={CL}/>
        <rect x="5"  y="26" width="2"  height="5"  fill={CL}/>
        <rect x="7"  y="25" width="2"  height="4"  fill={CL}/>
        {/* Tail extending right */}
        <rect x="32" y="28" width="10" height="5"  fill={GN}/>
        <rect x="40" y="30" width="6"  height="4"  fill={GD}/>
        <rect x="44" y="32" width="4"  height="3"  fill={GD}/>
        <rect x="46" y="33" width="2"  height="2"  fill={CL}/>
        {/* Left leg */}
        <rect x="16" y="35" width="6"  height="10" fill={GN}/>
        <rect x="13" y="41" width="10" height="4"  fill={GD}/>
        <rect x="12" y="42" width="2"  height="5"  fill={CL}/>
        <rect x="15" y="43" width="2"  height="5"  fill={CL}/>
        <rect x="18" y="42" width="2"  height="4"  fill={CL}/>
        {/* Right leg */}
        <rect x="26" y="35" width="6"  height="10" fill={GN}/>
        <rect x="25" y="41" width="10" height="4"  fill={GD}/>
        <rect x="25" y="42" width="2"  height="4"  fill={CL}/>
        <rect x="28" y="43" width="2"  height="5"  fill={CL}/>
        <rect x="31" y="42" width="2"  height="5"  fill={CL}/>
      </svg>
    );
  }

  // ── Viltrumite humanoid vars ──────────────────────────────────────────────
  const skin  = skinTone ?? "#e8d5b7";
  const hair  = hairTone ?? "#1a1a2e";
  const WHITE = "#f0f0f0";
  const WL    = "#8ea8b2";
  const SASH  = "#8c9fa6";
  const SASHD = "#6b7d83";

  // ── ROGUE VILTRUMITE ─────────────────────────────────────────────────────
  if (type === "Rogue Viltrumite") {
    return (
      <svg width={s} height={s} viewBox="0 0 48 48" style={{ imageRendering: "pixelated", opacity }} className={cls}>
        {!chopped && <>
          {/* Hair */}
          <rect x="19" y="4"  width="10" height="3"  fill={hair}/>
          <rect x="16" y="6"  width="16" height="3"  fill={hair}/>
          <rect x="14" y="9"  width="20" height="2"  fill={hair}/>
          <rect x="14" y="9"  width="2"  height="5"  fill={hair}/>
          <rect x="32" y="9"  width="2"  height="5"  fill={hair}/>
          {/* Face */}
          <rect x="14" y="9"  width="20" height="14" fill={skin}/>
          <rect x="12" y="13" width="2"  height="6"  fill={skin}/>
          <rect x="34" y="13" width="2"  height="6"  fill={skin}/>
          {/* Left brow */}
          <rect x="16" y="13" width="6"  height="2"  fill="#1a1a2e"/>
          {/* Right brow */}
          <rect x="26" y="13" width="6"  height="2"  fill="#1a1a2e"/>
          {/* Left eye */}
          <rect x="16" y="15" width="6"  height="3"  fill="#f8f8f8"/>
          <rect x="17" y="16" width="3"  height="2"  fill="#74b9ff"/>
          <rect x="18" y="16" width="2"  height="2"  fill="#111"/>
          {/* Right eye */}
          <rect x="26" y="15" width="6"  height="3"  fill="#f8f8f8"/>
          <rect x="27" y="16" width="3"  height="2"  fill="#74b9ff"/>
          <rect x="28" y="16" width="2"  height="2"  fill="#111"/>
          {/* Nose */}
          <rect x="22" y="19" width="4"  height="2"  fill="#c8a07a"/>
          {/* Mouth */}
          <rect x="19" y="21" width="10" height="2"  fill="#922b21"/>
          {/* Neck */}
          <rect x="21" y="23" width="6"  height="4"  fill={skin}/>
        </>}
        {/* White suit torso */}
        <rect x="15" y="27" width="18" height="8"  fill={WHITE}/>
        <rect x="15" y="27" width="18" height="1"  fill={WL}/>
        <rect x="23" y="28" width="2"  height="7"  fill={WL}/>
        {/* Waist band */}
        <rect x="14" y="35" width="20" height="3"  fill={SASH}/>
        {/* Front cloth */}
        <rect x="17" y="38" width="14" height="7"  fill={SASH}/>
        <rect x="23" y="38" width="2"  height="6"  fill={SASHD}/>
        <rect x="14" y="35" width="3"  height="4"  fill={SASHD}/>
        <rect x="31" y="35" width="3"  height="4"  fill={SASHD}/>
        {/* Arms */}
        <rect x="12" y="27" width="3"  height="9"  fill={WHITE}/>
        <rect x="33" y="27" width="3"  height="9"  fill={WHITE}/>
        <rect x="12" y="32" width="3"  height="1"  fill={WL}/>
        <rect x="33" y="32" width="3"  height="1"  fill={WL}/>
        {/* Hands */}
        <rect x="12" y="36" width="3"  height="3"  fill={skin}/>
        <rect x="33" y="36" width="3"  height="3"  fill={skin}/>
        {/* Legs */}
        <rect x="15" y="45" width="7"  height="3"  fill={WHITE}/>
        <rect x="26" y="45" width="7"  height="3"  fill={WHITE}/>
        {damaged && <DamageMarks48/>}
      </svg>
    );
  }

  // ── BATTLE-HARDENED VILTRUMITE ────────────────────────────────────────────
  if (type === "Battle-Hardened Viltrumite") {
    const ARM  = "#7d3c98";
    const ARML = "#9b59b6";
    return (
      <svg width={s} height={s} viewBox="0 0 48 48" style={{ imageRendering: "pixelated", opacity }} className={cls}>
        {!chopped && <>
          {/* Mohawk */}
          <rect x="23" y="2"  width="2"  height="6"  fill={hair}/>
          <rect x="21" y="6"  width="6"  height="4"  fill={hair}/>
          <rect x="19" y="9"  width="10" height="3"  fill={hair}/>
          <rect x="15" y="10" width="3"  height="3"  fill={hair}/>
          <rect x="30" y="10" width="3"  height="3"  fill={hair}/>
          {/* Face */}
          <rect x="14" y="10" width="20" height="14" fill={skin}/>
          <rect x="12" y="14" width="2"  height="6"  fill={skin}/>
          <rect x="34" y="14" width="2"  height="6"  fill={skin}/>
          {/* Battle scar */}
          <rect x="19" y="12" width="2"  height="7"  fill="#c0392b" opacity="0.75"/>
          {/* Left brow (heavy, low) */}
          <rect x="16" y="14" width="6"  height="2"  fill="#1a1a2e"/>
          {/* Right brow */}
          <rect x="26" y="14" width="6"  height="2"  fill="#1a1a2e"/>
          {/* Left eye */}
          <rect x="16" y="16" width="6"  height="3"  fill="#f8f8f8"/>
          <rect x="17" y="17" width="3"  height="2"  fill="#f39c12"/>
          <rect x="18" y="17" width="2"  height="2"  fill="#111"/>
          {/* Right eye */}
          <rect x="26" y="16" width="6"  height="3"  fill="#f8f8f8"/>
          <rect x="27" y="17" width="3"  height="2"  fill="#f39c12"/>
          <rect x="28" y="17" width="2"  height="2"  fill="#111"/>
          {/* Nose */}
          <rect x="22" y="20" width="4"  height="2"  fill="#c8a07a"/>
          {/* Mouth (battle sneer) */}
          <rect x="19" y="22" width="10" height="2"  fill="#922b21"/>
          {/* Neck */}
          <rect x="21" y="24" width="6"  height="4"  fill={skin}/>
        </>}
        {/* White suit */}
        <rect x="15" y="28" width="18" height="7"  fill={WHITE}/>
        <rect x="15" y="28" width="18" height="1"  fill={WL}/>
        <rect x="23" y="29" width="2"  height="6"  fill={WL}/>
        {/* Waist band */}
        <rect x="14" y="35" width="20" height="3"  fill={SASH}/>
        {/* Front cloth */}
        <rect x="17" y="38" width="14" height="7"  fill={SASH}/>
        <rect x="23" y="38" width="2"  height="6"  fill={SASHD}/>
        <rect x="14" y="35" width="3"  height="4"  fill={SASHD}/>
        <rect x="31" y="35" width="3"  height="4"  fill={SASHD}/>
        {/* Purple pauldrons */}
        <rect x="9"  y="25" width="8"  height="10" fill={ARM}/>
        <rect x="31" y="25" width="8"  height="10" fill={ARM}/>
        <rect x="6"  y="23" width="5"  height="8"  fill={ARML}/>
        <rect x="37" y="23" width="5"  height="8"  fill={ARML}/>
        {/* Forearms */}
        <rect x="12" y="35" width="3"  height="7"  fill={skin}/>
        <rect x="33" y="35" width="3"  height="7"  fill={skin}/>
        {/* Gauntlets */}
        <rect x="9"  y="36" width="3"  height="6"  fill={ARM}/>
        <rect x="36" y="36" width="3"  height="6"  fill={ARM}/>
        {/* Legs */}
        <rect x="15" y="45" width="7"  height="3"  fill={WHITE}/>
        <rect x="26" y="45" width="7"  height="3"  fill={WHITE}/>
        {damaged && <DamageMarks48/>}
      </svg>
    );
  }

  // ── LUCAN (scale 32→48 via transform) ────────────────────────────────────
  if (type === "Lucan") {
    const lSkin = skinTone ?? "#8B5E3C";
    return (
      <svg width={s} height={s} viewBox="0 0 48 48" style={{ imageRendering: "pixelated", opacity }} className={cls}>
        <g transform="scale(1.5)">
          {!chopped && <>
            <rect x="10" y="5" width="12" height="10" fill={lSkin}/>
            <rect x="9"  y="7" width="1"  height="7"  fill={lSkin}/>
            <rect x="22" y="7" width="1"  height="7"  fill={lSkin}/>
            <rect x="11" y="10" width="3" height="1" fill="#1a1a2e"/>
            <rect x="18" y="10" width="3" height="1" fill="#1a1a2e"/>
            <rect x="11" y="11" width="3" height="1" fill="#f8f8f8"/>
            <rect x="18" y="11" width="3" height="1" fill="#f8f8f8"/>
            <rect x="12" y="11" width="1" height="1" fill="#e74c3c"/>
            <rect x="19" y="11" width="1" height="1" fill="#e74c3c"/>
            <rect x="13" y="9"  width="1" height="3" fill="#c0392b" opacity="0.7"/>
            <rect x="14" y="14" width="5" height="1" fill="#5a2a00"/>
            <rect x="14" y="15" width="4" height="2" fill={lSkin}/>
          </>}
          <rect x="10" y="17" width="12" height="5" fill={WHITE}/>
          <rect x="10" y="17" width="12" height="1" fill={WL}/>
          <rect x="15" y="18" width="2"  height="4" fill={WL}/>
          <rect x="9"  y="22" width="14" height="2" fill={SASH}/>
          <rect x="12" y="24" width="8"  height="5" fill={SASH}/>
          <rect x="15" y="24" width="2"  height="4" fill={SASHD}/>
          <rect x="9"  y="22" width="3"  height="3" fill={SASHD}/>
          <rect x="20" y="22" width="3"  height="3" fill={SASHD}/>
          <rect x="8"  y="17" width="2"  height="6" fill={WHITE}/>
          <rect x="22" y="17" width="2"  height="6" fill={WHITE}/>
          <rect x="8"  y="20" width="2"  height="1" fill={WL}/>
          <rect x="22" y="20" width="2"  height="1" fill={WL}/>
          <rect x="8"  y="23" width="2"  height="2" fill={lSkin}/>
          <rect x="22" y="23" width="2"  height="2" fill={lSkin}/>
          <rect x="10" y="29" width="4"  height="3" fill={WHITE}/>
          <rect x="18" y="29" width="4"  height="3" fill={WHITE}/>
          {damaged && <>
            <rect x="16" y="9"  width="2" height="4" fill="#8b0000" opacity="0.75"/>
            <rect x="11" y="18" width="3" height="2" fill="#c0392b" opacity="0.85"/>
            <rect x="18" y="20" width="2" height="1" fill="#c0392b" opacity="0.7"/>
          </>}
        </g>
      </svg>
    );
  }

  // ── CONQUEST (scale 32→48) ────────────────────────────────────────────────
  if (type === "Conquest") {
    const cSkin   = skinTone ?? "#d0b89a";
    const HAIR_C  = hairTone ?? "#9e9ea8";
    const W       = "#f0f0f0";
    const WD      = "#c8c8d4";
    const BELT    = "#4a4a5a";
    const CLOTH   = "#c8c8d4";
    const CLOTH_D = "#a0a0b0";
    const BOOT    = "#8a8a98";
    const LOGO    = "#7a7a88";
    const LOGO_D  = "#3a3a48";
    const GOLD    = "#c8a442";
    const GOLD_D  = "#8b6914";
    const GOLD_L  = "#e8c870";
    const BLUE    = "#2980b9";
    const BLUE_L  = "#74b9ff";
    const SCAR    = "#d8c8c8";
    const SCAR_D  = "#c4b0b0";
    const GAUNT   = "#b8a070";
    const GAUNT_D = "#8b7040";
    const GAUNT_L = "#d4c090";
    return (
      <svg width={s} height={s} viewBox="0 0 48 48" style={{ imageRendering: "pixelated", opacity }} className={cls}>
        <g transform="scale(1.5)">
          {!chopped && <>
            {/* Hair sides */}
            <rect x="12" y="2"  width="8"  height="1" fill={HAIR_C}/>
            <rect x="8"  y="3"  width="3"  height="8" fill={HAIR_C}/>
            <rect x="21" y="3"  width="3"  height="8" fill={HAIR_C}/>
            {/* Face */}
            <rect x="10" y="2"  width="12" height="10" fill={cSkin}/>
            <rect x="9"  y="5"  width="1"  height="6"  fill={cSkin}/>
            <rect x="22" y="5"  width="1"  height="6"  fill={cSkin}/>
            {/* Full-head scar — pale, runs across entire scalp */}
            <rect x="9"  y="3"  width="14" height="1"  fill={SCAR}/>
            <rect x="10" y="4"  width="12" height="1"  fill={SCAR_D} opacity="0.7"/>
            <rect x="11" y="5"  width="4"  height="1"  fill={SCAR_D} opacity="0.5"/>
            <rect x="10" y="6"  width="2"  height="1"  fill={SCAR_D} opacity="0.4"/>
            {/* Brows */}
            <rect x="11" y="7" width="2" height="1" fill={HAIR_C}/>
            <rect x="20" y="7" width="2" height="1" fill={HAIR_C}/>
            <rect x="10" y="7" width="2" height="1" fill="#1a1a2e"/>
            <rect x="20" y="7" width="2" height="1" fill="#1a1a2e"/>
            {/* Left eye (viewer's left = character's right) — completely blank/milky white */}
            <rect x="10" y="8" width="3" height="2" fill="#f4f0f0"/>
            {/* Right eye (viewer's right = character's left) — blue pupil */}
            <rect x="19" y="8" width="3" height="2" fill="#f8f8f8"/>
            <rect x="20" y="8" width="1" height="1" fill={BLUE}/>
            <rect x="20" y="9" width="1" height="1" fill={BLUE_L}/>
            {/* Nose & mouth */}
            <rect x="15" y="10" width="2" height="1" fill="#c09070"/>
            <rect x="13" y="11" width="6" height="1" fill="#5a2a00"/>
            {/* Neck */}
            <rect x="14" y="12" width="4" height="3" fill={cSkin}/>
          </>}
          {/* Body — white Viltrumite suit */}
          <rect x="9"  y="15" width="14" height="9"  fill={W}/>
          <rect x="9"  y="15" width="14" height="1"  fill={WD}/>
          <rect x="15" y="15" width="2"  height="9"  fill={WD}/>
          {/* Conquest emblem */}
          <rect x="14" y="16" width="4"  height="1"  fill={LOGO}/>
          <rect x="13" y="17" width="6"  height="1"  fill={LOGO}/>
          <rect x="12" y="18" width="8"  height="1"  fill={LOGO}/>
          <rect x="12" y="19" width="8"  height="1"  fill={LOGO_D}/>
          <rect x="12" y="20" width="8"  height="1"  fill={LOGO}/>
          <rect x="13" y="21" width="6"  height="1"  fill={LOGO}/>
          <rect x="14" y="22" width="4"  height="1"  fill={LOGO}/>
          <rect x="15" y="16" width="2"  height="7"  fill={W}/>
          <rect x="12" y="18" width="1"  height="2"  fill={W}/>
          <rect x="18" y="20" width="2"  height="3"  fill={W}/>
          {/* Left arm (viewer's left = character's right) — normal suit arm + skin hand */}
          <rect x="5"  y="13" width="5"  height="7"  fill={W}/>
          <rect x="5"  y="13" width="5"  height="1"  fill={GOLD}/>
          <rect x="5"  y="14" width="1"  height="6"  fill={GOLD_L}/>
          <rect x="8"  y="20" width="2"  height="5"  fill={cSkin}/>
          <rect x="5"  y="22" width="3"  height="4"  fill={GOLD_D}/>
          <rect x="5"  y="22" width="3"  height="1"  fill={GOLD}/>
          {/* Right arm (viewer's right = character's left) — BRONZE GAUNTLET */}
          <rect x="22" y="13" width="5"  height="7"  fill={W}/>
          <rect x="22" y="13" width="5"  height="1"  fill={GOLD}/>
          <rect x="26" y="14" width="1"  height="6"  fill={GOLD_L}/>
          {/* Gauntlet cuff */}
          <rect x="22" y="20" width="5"  height="2"  fill={GAUNT}/>
          <rect x="22" y="20" width="5"  height="1"  fill={GAUNT_L}/>
          {/* Blue gem on cuff */}
          <rect x="23" y="21" width="2"  height="2"  fill={BLUE}/>
          <rect x="23" y="21" width="1"  height="1"  fill={BLUE_L}/>
          {/* Gauntlet body */}
          <rect x="22" y="22" width="5"  height="3"  fill={GAUNT_D}/>
          <rect x="22" y="22" width="5"  height="1"  fill={GAUNT}/>
          {/* Mechanical fingers */}
          <rect x="22" y="25" width="1"  height="2"  fill={GAUNT}/>
          <rect x="23" y="25" width="1"  height="2"  fill={GAUNT_D}/>
          <rect x="24" y="25" width="1"  height="2"  fill={GAUNT}/>
          <rect x="25" y="25" width="1"  height="2"  fill={GAUNT_D}/>
          <rect x="26" y="24" width="1"  height="2"  fill={GAUNT}/>
          {/* Belt */}
          <rect x="10" y="24" width="12" height="2"  fill={BELT}/>
          <rect x="14" y="24" width="4"  height="2"  fill={GOLD}/>
          {/* Cloth skirt */}
          <rect x="12" y="26" width="8"  height="5"  fill={CLOTH}/>
          <rect x="12" y="26" width="8"  height="1"  fill={CLOTH_D}/>
          <rect x="15" y="26" width="2"  height="5"  fill={CLOTH_D}/>
          {/* Legs */}
          <rect x="10" y="26" width="2"  height="4"  fill={W}/>
          <rect x="20" y="26" width="2"  height="4"  fill={W}/>
          {/* Boots */}
          <rect x="10" y="29" width="4"  height="3"  fill={BOOT}/>
          <rect x="18" y="29" width="4"  height="3"  fill={BOOT}/>
          <rect x="10" y="29" width="4"  height="1"  fill={GOLD}/>
          <rect x="18" y="29" width="4"  height="1"  fill={GOLD}/>
          <rect x="9"  y="31" width="5"  height="1"  fill={BOOT}/>
          <rect x="18" y="31" width="5"  height="1"  fill={BOOT}/>
        </g>
      </svg>
    );
  }

  // ── ALLEN (scale 32→48) ───────────────────────────────────────────────────
  if (type === "Allen") {
    const A_SUIT  = "#1a237e";
    const A_SUIT2 = "#283593";
    const A_TRIM  = "#ffd54f";
    const A_TRIM2 = "#ffca28";
    const A_SKIN  = skinTone ?? "#f5cba7";
    const A_HAIR  = hairTone ?? "#3d2b1f";
    const A_EYE   = "#ff1744";
    return (
      <svg width={s} height={s} viewBox="0 0 48 48" style={{ imageRendering: "pixelated", opacity }} className={cls}>
        <g transform="scale(1.5)">
          {!chopped && <>
            <rect x="13" y="3"  width="6"  height="2" fill={A_HAIR}/>
            <rect x="11" y="5"  width="10" height="2" fill={A_HAIR}/>
            <rect x="10" y="7"  width="12" height="1" fill={A_HAIR}/>
            <rect x="10" y="7"  width="1"  height="4" fill={A_HAIR}/>
            <rect x="21" y="7"  width="1"  height="4" fill={A_HAIR}/>
            <rect x="10" y="7"  width="12" height="8" fill={A_SKIN}/>
            <rect x="9"  y="11" width="1"  height="1" fill={A_SKIN}/>
            <rect x="22" y="11" width="1"  height="1" fill={A_SKIN}/>
            <rect x="11" y="9"  width="4"  height="2" fill="#f8f8f8"/>
            <rect x="17" y="9"  width="4"  height="2" fill="#f8f8f8"/>
            <rect x="11" y="9"  width="3"  height="1" fill="#1a1a2e"/>
            <rect x="18" y="9"  width="3"  height="1" fill="#1a1a2e"/>
            <rect x="12" y="10" width="1"  height="1" fill={A_EYE}/>
            <rect x="19" y="10" width="1"  height="1" fill={A_EYE}/>
            <rect x="15" y="12" width="2"  height="1" fill="#c09070"/>
            <rect x="13" y="14" width="6"  height="1" fill="#922b21"/>
            <rect x="14" y="15" width="4"  height="2" fill={A_SKIN}/>
          </>}
          <rect x="9"  y="17" width="14" height="6"  fill={A_SUIT}/>
          <rect x="9"  y="17" width="14" height="1"  fill={A_SUIT2}/>
          <rect x="9"  y="22" width="14" height="1"  fill={A_TRIM}/>
          <rect x="15" y="17" width="2"  height="6"  fill={A_SUIT2}/>
          <rect x="12" y="20" width="8"  height="2"  fill={A_TRIM}/>
          <rect x="7"  y="16" width="3"  height="7"  fill={A_SUIT}/>
          <rect x="7"  y="16" width="3"  height="1"  fill={A_SUIT2}/>
          <rect x="22" y="16" width="3"  height="7"  fill={A_SUIT}/>
          <rect x="22" y="16" width="3"  height="1"  fill={A_SUIT2}/>
          <rect x="7"  y="20" width="3"  height="1"  fill={A_TRIM2}/>
          <rect x="22" y="20" width="3"  height="1"  fill={A_TRIM2}/>
          <rect x="7"  y="23" width="3"  height="2"  fill={A_SKIN}/>
          <rect x="22" y="23" width="3"  height="2"  fill={A_SKIN}/>
          <rect x="10" y="23" width="12" height="3"  fill={A_TRIM}/>
          <rect x="11" y="26" width="4"  height="5"  fill={A_SUIT}/>
          <rect x="17" y="26" width="4"  height="5"  fill={A_SUIT}/>
          <rect x="11" y="30" width="4"  height="2"  fill={A_TRIM2}/>
          <rect x="17" y="30" width="4"  height="2"  fill={A_TRIM2}/>
        </g>
      </svg>
    );
  }

  // ── TECH JACKET (scale 32→48) ─────────────────────────────────────────────
  if (type === "TechJacket") {
    const TJ_SUIT = "#1b5e20";
    const TJ_DARK = "#0a3d12";
    const TJ_TRIM = "#76ff03";
    const TJ_SKIN = skinTone ?? "#e8d5b7";
    const TJ_HAIR = hairTone ?? "#1a1a2e";
    const TJ_GLOW = "#b2ff59";
    const TJ_SILVER = "#b0bec5";
    const TJ_TECH  = "#37474f";
    return (
      <svg width={s} height={s} viewBox="0 0 48 48" style={{ imageRendering: "pixelated", opacity }} className={cls}>
        <g transform="scale(1.5)">
          {!chopped && <>
            <rect x="13" y="3"  width="6"  height="2" fill={TJ_HAIR}/>
            <rect x="11" y="5"  width="10" height="2" fill={TJ_HAIR}/>
            <rect x="10" y="7"  width="12" height="8" fill={TJ_SKIN}/>
            <rect x="9"  y="11" width="1"  height="1" fill={TJ_SKIN}/>
            <rect x="22" y="11" width="1"  height="1" fill={TJ_SKIN}/>
            <rect x="10" y="7"  width="12" height="1" fill={TJ_HAIR}/>
            <rect x="10" y="7"  width="1"  height="4" fill={TJ_HAIR}/>
            <rect x="21" y="7"  width="1"  height="4" fill={TJ_HAIR}/>
            <rect x="11" y="10" width="3"  height="1" fill="#1a1a2e"/>
            <rect x="18" y="10" width="3"  height="1" fill="#1a1a2e"/>
            <rect x="11" y="11" width="3"  height="1" fill="#f8f8f8"/>
            <rect x="18" y="11" width="3"  height="1" fill="#f8f8f8"/>
            <rect x="12" y="11" width="1"  height="1" fill="#00e5ff"/>
            <rect x="19" y="11" width="1"  height="1" fill="#00e5ff"/>
            <rect x="13" y="14" width="6"  height="1" fill="#922b21"/>
            <rect x="14" y="15" width="4"  height="2" fill={TJ_SKIN}/>
          </>}
          <rect x="9"  y="17" width="14" height="8"  fill={TJ_SUIT}/>
          <rect x="9"  y="17" width="14" height="1"  fill={TJ_DARK}/>
          <rect x="14" y="18" width="4"  height="6"  fill={TJ_TRIM}/>
          <rect x="15" y="18" width="2"  height="5"  fill={TJ_GLOW}/>
          <rect x="11" y="19" width="2"  height="4"  fill={TJ_TECH}/>
          <rect x="19" y="19" width="2"  height="4"  fill={TJ_TECH}/>
          <rect x="11" y="22" width="2"  height="1"  fill={TJ_TRIM}/>
          <rect x="19" y="22" width="2"  height="1"  fill={TJ_TRIM}/>
          <rect x="6"  y="16" width="4"  height="9"  fill={TJ_SUIT}/>
          <rect x="6"  y="16" width="4"  height="1"  fill={TJ_DARK}/>
          <rect x="22" y="16" width="4"  height="9"  fill={TJ_SUIT}/>
          <rect x="22" y="16" width="4"  height="1"  fill={TJ_DARK}/>
          <rect x="6"  y="18" width="1"  height="5"  fill={TJ_TRIM}/>
          <rect x="25" y="18" width="1"  height="5"  fill={TJ_TRIM}/>
          <rect x="5"  y="21" width="3"  height="5"  fill={TJ_SILVER}/>
          <rect x="24" y="21" width="3"  height="5"  fill={TJ_SILVER}/>
          <rect x="5"  y="21" width="3"  height="1"  fill={TJ_GLOW}/>
          <rect x="24" y="21" width="3"  height="1"  fill={TJ_GLOW}/>
          <rect x="5"  y="25" width="3"  height="2"  fill={TJ_SKIN}/>
          <rect x="24" y="25" width="3"  height="2"  fill={TJ_SKIN}/>
          <rect x="10" y="25" width="12" height="2"  fill={TJ_DARK}/>
          <rect x="13" y="27" width="4"  height="1"  fill={TJ_TRIM}/>
          <rect x="11" y="27" width="4"  height="5"  fill={TJ_SUIT}/>
          <rect x="17" y="27" width="4"  height="5"  fill={TJ_SUIT}/>
          <rect x="11" y="31" width="4"  height="1"  fill={TJ_TRIM}/>
          <rect x="17" y="31" width="4"  height="1"  fill={TJ_TRIM}/>
        </g>
      </svg>
    );
  }

  // ── THRAGG (scale 32→48) ──────────────────────────────────────────────────
  if (type === "Thragg") {
    const TH_SKIN = skinTone ?? "#c8a070";
    const TH_HAIR = hairTone ?? "#2c1a0a";
    const SUIT_TH = "#f0f0f0";
    const GOLD_TH = "#d4af37";
    const GOLDD_TH = "#a07c1a";
    const CAPE_TH  = "#8b0000";
    const CAPET_TH = "#6b0000";
    return (
      <svg width={s} height={s} viewBox="0 0 48 48" style={{ imageRendering: "pixelated", opacity }} className={cls}>
        <g transform="scale(1.5)">
          {!chopped && <>
            <rect x="11" y="2"  width="10" height="2" fill={TH_HAIR}/>
            <rect x="9"  y="3"  width="14" height="3" fill={TH_HAIR}/>
            <rect x="7"  y="4"  width="3"  height="8" fill={TH_HAIR}/>
            <rect x="22" y="4"  width="3"  height="8" fill={TH_HAIR}/>
            <rect x="9"  y="5"  width="14" height="9" fill={TH_SKIN}/>
            <rect x="8"  y="7"  width="1"  height="6" fill={TH_SKIN}/>
            <rect x="23" y="7"  width="1"  height="6" fill={TH_SKIN}/>
            <rect x="10" y="8"  width="4"  height="2" fill="#1a1a2e"/>
            <rect x="18" y="8"  width="4"  height="2" fill="#1a1a2e"/>
            <rect x="10" y="9"  width="4"  height="2" fill="#f8f8f8"/>
            <rect x="18" y="9"  width="4"  height="2" fill="#f8f8f8"/>
            <rect x="11" y="9"  width="2"  height="1" fill="#e74c3c"/>
            <rect x="19" y="9"  width="2"  height="1" fill="#e74c3c"/>
            <rect x="15" y="11" width="2"  height="1" fill="#8b5e3c"/>
            <rect x="12" y="13" width="8"  height="1" fill="#3d1a00"/>
            <rect x="13" y="14" width="6"  height="3" fill={TH_SKIN}/>
          </>}
          <rect x="5"  y="14" width="6"  height="14" fill={CAPE_TH}/>
          <rect x="21" y="14" width="6"  height="14" fill={CAPE_TH}/>
          <rect x="5"  y="14" width="6"  height="2"  fill={CAPET_TH}/>
          <rect x="21" y="14" width="6"  height="2"  fill={CAPET_TH}/>
          <rect x="8"  y="16" width="16" height="9"  fill={SUIT_TH}/>
          <rect x="8"  y="16" width="16" height="1"  fill="#d0d0e0"/>
          <rect x="14" y="16" width="4"  height="1"  fill={GOLD_TH}/>
          <rect x="13" y="17" width="6"  height="1"  fill={GOLD_TH}/>
          <rect x="12" y="18" width="8"  height="1"  fill={GOLD_TH}/>
          <rect x="12" y="19" width="8"  height="1"  fill={GOLDD_TH}/>
          <rect x="12" y="20" width="8"  height="1"  fill={GOLD_TH}/>
          <rect x="13" y="21" width="6"  height="1"  fill={GOLD_TH}/>
          <rect x="14" y="22" width="4"  height="1"  fill={GOLD_TH}/>
          <rect x="15" y="16" width="2"  height="7"  fill={SUIT_TH}/>
          <rect x="12" y="18" width="1"  height="2"  fill={SUIT_TH}/>
          <rect x="18" y="20" width="2"  height="3"  fill={SUIT_TH}/>
          <rect x="8"  y="16" width="2"  height="9"  fill={SUIT_TH}/>
          <rect x="22" y="16" width="2"  height="9"  fill={SUIT_TH}/>
          <rect x="7"  y="20" width="2"  height="5"  fill={TH_SKIN}/>
          <rect x="23" y="20" width="2"  height="5"  fill={TH_SKIN}/>
          <rect x="9"  y="25" width="14" height="2"  fill={GOLD_TH}/>
          <rect x="12" y="27" width="8"  height="4"  fill={SUIT_TH}/>
          <rect x="11" y="29" width="4"  height="3"  fill={SUIT_TH}/>
          <rect x="17" y="29" width="4"  height="3"  fill={SUIT_TH}/>
          <rect x="11" y="29" width="4"  height="1"  fill={GOLD_TH}/>
          <rect x="17" y="29" width="4"  height="1"  fill={GOLD_TH}/>
        </g>
      </svg>
    );
  }

  // ── ROGNARR (apex predator redesign — brutal, terrifying) ────────────────
  if (type === "Rognarr") {
    const RO  = "#5c2000";   // dark charred-brown body
    const RL  = "#8c3810";   // lighter scale highlight
    const RD  = "#2a0a00";   // deepest shadow / scales
    const EY  = "#ff7700";   // glowing amber eye
    const TH  = "#e8e4d0";   // ivory tooth
    const CL  = "#b09030";   // claw gold
    const GU  = "#4a0010";   // mouth interior dark red
    const SCAR= "#3a1a00";   // scale marking dark
    return (
      <svg width={s} height={s} viewBox="0 0 48 48" style={{ imageRendering: "pixelated", opacity }} className={cls}>
        {!chopped && <>
          {/* ─ TOP CREST SPINES ─ */}
          <rect x="11" y="0"  width="4" height="6"  fill={RD}/>
          <rect x="19" y="0"  width="5" height="8"  fill={RD}/>
          <rect x="27" y="0"  width="5" height="7"  fill={RD}/>
          <rect x="35" y="0"  width="4" height="6"  fill={RD}/>
          {/* ─ SKULL ─ */}
          <rect x="4"  y="4"  width="40" height="10" fill={RO}/>
          <rect x="2"  y="7"  width="44" height="7"  fill={RO}/>
          <rect x="4"  y="4"  width="40" height="2"  fill={RD}/>
          {/* ─ HEAVY BROW RIDGES ─ (cast shadow over eyes) */}
          <rect x="2"  y="9"  width="18" height="5"  fill={RD}/>
          <rect x="28" y="9"  width="18" height="5"  fill={RD}/>
          {/* ─ LEFT EYE ─ glowing amber slit */}
          <rect x="3"  y="10" width="16" height="7"  fill="#120400"/>
          <rect x="4"  y="11" width="12" height="5"  fill={EY}/>
          <rect x="5"  y="11" width="8"  height="4"  fill="#ffaa33"/>
          <rect x="8"  y="10" width="3"  height="7"  fill="#000"/>   {/* vertical slit pupil */}
          <rect x="4"  y="11" width="3"  height="2"  fill="#ffeeaa"/> {/* glint */}
          {/* ─ RIGHT EYE ─ */}
          <rect x="29" y="10" width="16" height="7"  fill="#120400"/>
          <rect x="32" y="11" width="12" height="5"  fill={EY}/>
          <rect x="33" y="11" width="8"  height="4"  fill="#ffaa33"/>
          <rect x="37" y="10" width="3"  height="7"  fill="#000"/>
          <rect x="41" y="11" width="3"  height="2"  fill="#ffeeaa"/>
          {/* ─ SNOUT / UPPER JAW ─ */}
          <rect x="7"  y="15" width="34" height="7"  fill={RL}/>
          <rect x="7"  y="15" width="34" height="2"  fill={RO}/>
          {/* Nostrils */}
          <rect x="17" y="17" width="5"  height="3"  fill={RD}/>
          <rect x="26" y="17" width="5"  height="3"  fill={RD}/>
          {/* ─ MOUTH GAP ─ dark interior */}
          <rect x="4"  y="21" width="40" height="6"  fill={GU}/>
          {/* ─ UPPER TEETH ─ hanging down into mouth gap */}
          <rect x="6"  y="21" width="5"  height="9"  fill={TH}/>
          <rect x="13" y="21" width="4"  height="7"  fill={TH}/>
          <rect x="19" y="21" width="5"  height="8"  fill={TH}/>
          <rect x="26" y="21" width="4"  height="7"  fill={TH}/>
          <rect x="32" y="21" width="5"  height="9"  fill={TH}/>
          <rect x="39" y="21" width="4"  height="6"  fill={TH}/>
          {/* ─ LOWER JAW ─ */}
          <rect x="2"  y="27" width="44" height="8"  fill={RL}/>
          <rect x="2"  y="27" width="44" height="2"  fill={RO}/>
          {/* ─ LOWER TEETH ─ sticking up */}
          <rect x="9"  y="22" width="4"  height="8"  fill={TH}/>
          <rect x="16" y="22" width="4"  height="6"  fill={TH}/>
          <rect x="22" y="22" width="5"  height="7"  fill={TH}/>
          <rect x="29" y="22" width="4"  height="6"  fill={TH}/>
          <rect x="35" y="22" width="5"  height="8"  fill={TH}/>
          {/* Chin/lower jaw shadow */}
          <rect x="4"  y="33" width="40" height="3"  fill={RD}/>
        </>}
        {/* ─ NECK ─ thick and muscular */}
        <rect x="13" y="34" width="22" height="5"  fill={RO}/>
        <rect x="13" y="34" width="22" height="2"  fill={RD}/>
        <rect x="18" y="35" width="5"  height="2"  fill={SCAR}/>
        <rect x="26" y="35" width="5"  height="2"  fill={SCAR}/>
        {/* ─ BODY ─ barrel-chested */}
        <rect x="7"  y="37" width="34" height="11" fill={RO}/>
        <rect x="7"  y="37" width="34" height="2"  fill={RD}/>
        {/* Belly */}
        <rect x="13" y="39" width="22" height="9"  fill={RL}/>
        {/* Scale markings */}
        <rect x="9"  y="40" width="5"  height="2"  fill={SCAR}/>
        <rect x="34" y="40" width="5"  height="2"  fill={SCAR}/>
        <rect x="9"  y="44" width="5"  height="2"  fill={SCAR}/>
        <rect x="34" y="44" width="5"  height="2"  fill={SCAR}/>
        {/* ─ LEFT ARM ─ long and powerful */}
        <rect x="0"  y="36" width="9"  height="17" fill={RO}/>
        <rect x="0"  y="36" width="9"  height="2"  fill={RD}/>
        <rect x="1"  y="42" width="7"  height="3"  fill={RD}/>
        {/* Left claws (4, large) */}
        <rect x="0"  y="47" width="2"  height="3"  fill={CL}/>
        <rect x="3"  y="47" width="2"  height="4"  fill={CL}/>
        <rect x="6"  y="47" width="2"  height="3"  fill={CL}/>
        {/* ─ RIGHT ARM ─ */}
        <rect x="39" y="36" width="9"  height="17" fill={RO}/>
        <rect x="39" y="36" width="9"  height="2"  fill={RD}/>
        <rect x="40" y="42" width="7"  height="3"  fill={RD}/>
        {/* Right claws */}
        <rect x="40" y="47" width="2"  height="3"  fill={CL}/>
        <rect x="43" y="47" width="2"  height="4"  fill={CL}/>
        <rect x="46" y="47" width="2"  height="3"  fill={CL}/>
        {/* ─ HIP / UPPER LEGS ─ */}
        <rect x="10" y="46" width="28" height="2"  fill={RD}/>
        {/* Left leg */}
        <rect x="10" y="46" width="12" height="3"  fill={RO}/>
        {/* Left foot */}
        <rect x="8"  y="47" width="16" height="2"  fill={RL}/>
        <rect x="7"  y="48" width="3"  height="2"  fill={CL}/>
        <rect x="10" y="48" width="3"  height="2"  fill={CL}/>
        <rect x="14" y="48" width="3"  height="2"  fill={CL}/>
        <rect x="17" y="48" width="3"  height="2"  fill={CL}/>
        {/* Right leg */}
        <rect x="26" y="46" width="12" height="3"  fill={RO}/>
        {/* Right foot */}
        <rect x="24" y="47" width="16" height="2"  fill={RL}/>
        <rect x="24" y="48" width="3"  height="2"  fill={CL}/>
        <rect x="27" y="48" width="3"  height="2"  fill={CL}/>
        <rect x="31" y="48" width="3"  height="2"  fill={CL}/>
        <rect x="34" y="48" width="3"  height="2"  fill={CL}/>
        {/* ─ TAIL ─ thick sweeping right */}
        <rect x="38" y="38" width="10" height="7"  fill={RO}/>
        <rect x="38" y="38" width="10" height="2"  fill={RD}/>
        <rect x="42" y="44" width="6"  height="4"  fill={RL}/>
        <rect x="44" y="46" width="4"  height="3"  fill={RO}/>
        {/* Tail spines */}
        <rect x="40" y="38" width="2"  height="5"  fill={RD}/>
        <rect x="44" y="43" width="2"  height="3"  fill={RD}/>
        <rect x="46" y="45" width="1"  height="2"  fill={RD}/>
      </svg>
    );
  }

  // ── SUPREME VILTRUMITE ────────────────────────────────────────────────────
  if (type === "Supreme Viltrumite") {
    const SUIT  = "#0b0b18";
    const SUIT2 = "#18183a";
    const GOLD  = "#d4af37";
    const GOLDD = "#a07c1a";
    const SVSKIN = skinTone ?? "#c0a070";
    const SVHAIR = hairTone ?? "#1a1a2e";
    const REDSV  = "#aa0000";
    const SCARC  = "#6a3010";
    return (
      <svg width={s} height={s} viewBox="0 0 48 48" style={{ imageRendering: "pixelated", opacity }} className={cls}>
        {!chopped && <>
          {/* ─ HAIR (slicked back, battle-worn) ─ */}
          <rect x="14" y="2"  width="20" height="3"  fill={SVHAIR}/>
          <rect x="10" y="3"  width="4"  height="8"  fill={SVHAIR}/>
          <rect x="34" y="3"  width="4"  height="8"  fill={SVHAIR}/>
          <rect x="14" y="3"  width="20" height="2"  fill={SVHAIR}/>
          {/* ─ FACE ─ wide, square jaw */}
          <rect x="12" y="5"  width="24" height="16" fill={SVSKIN}/>
          <rect x="10" y="8"  width="2"  height="11" fill={SVSKIN}/>
          <rect x="36" y="8"  width="2"  height="11" fill={SVSKIN}/>
          {/* ─ VERY HEAVY BROW ─ angular, menacing */}
          <rect x="12" y="9"  width="10" height="4"  fill={SVHAIR}/>
          <rect x="26" y="9"  width="10" height="4"  fill={SVHAIR}/>
          <rect x="10" y="10" width="2"  height="3"  fill={SVHAIR}/>
          <rect x="36" y="10" width="2"  height="3"  fill={SVHAIR}/>
          {/* ─ COLD RED EYES ─ narrow, angry */}
          <rect x="13" y="13" width="9"  height="3"  fill="#1a0000"/>
          <rect x="14" y="13" width="7"  height="3"  fill={REDSV}/>
          <rect x="14" y="13" width="3"  height="2"  fill="#ee1111"/>
          <rect x="21" y="13" width="1"  height="1"  fill="#fff" opacity="0.6"/>
          <rect x="26" y="13" width="9"  height="3"  fill="#1a0000"/>
          <rect x="27" y="13" width="7"  height="3"  fill={REDSV}/>
          <rect x="27" y="13" width="3"  height="2"  fill="#ee1111"/>
          <rect x="32" y="13" width="1"  height="1"  fill="#fff" opacity="0.6"/>
          {/* ─ SCAR ─ from left brow across cheek */}
          <rect x="11" y="11" width="1"  height="6"  fill={SCARC}/>
          <rect x="12" y="16" width="4"  height="1"  fill={SCARC}/>
          {/* ─ NOSE ─ strong bridge */}
          <rect x="22" y="16" width="4"  height="4"  fill={SCARC}/>
          {/* ─ HARD SCOWL MOUTH ─ thin, downturned */}
          <rect x="16" y="20" width="16" height="2"  fill={SCARC}/>
          <rect x="16" y="21" width="3"  height="1"  fill="#1a0000"/>
          <rect x="29" y="21" width="3"  height="1"  fill="#1a0000"/>
          {/* ─ SQUARE JAW ─ */}
          <rect x="11" y="18" width="26" height="5"  fill={SVSKIN}/>
          <rect x="10" y="17" width="2"  height="5"  fill={SVSKIN}/>
          <rect x="36" y="17" width="2"  height="5"  fill={SVSKIN}/>
          {/* ─ NECK ─ thick */}
          <rect x="20" y="21" width="8"  height="5"  fill={SVSKIN}/>
        </>}
        {/* ─ MASSIVE PAULDRONS ─ */}
        <rect x="4"  y="21" width="10" height="14" fill={SUIT}/>
        <rect x="34" y="21" width="10" height="14" fill={SUIT}/>
        <rect x="4"  y="21" width="10" height="2"  fill={GOLD}/>
        <rect x="34" y="21" width="10" height="2"  fill={GOLD}/>
        <rect x="4"  y="22" width="1"  height="10" fill={GOLD}/>
        <rect x="13" y="22" width="1"  height="10" fill={GOLDD}/>
        <rect x="34" y="22" width="1"  height="10" fill={GOLDD}/>
        <rect x="43" y="22" width="1"  height="10" fill={GOLD}/>
        {/* Pauldron spikes */}
        <rect x="5"  y="19" width="3"  height="3"  fill={GOLDD}/>
        <rect x="9"  y="18" width="3"  height="4"  fill={GOLD}/>
        <rect x="36" y="18" width="3"  height="4"  fill={GOLD}/>
        <rect x="40" y="19" width="3"  height="3"  fill={GOLDD}/>
        {/* ─ CHEST / BODY ─ */}
        <rect x="13" y="25" width="22" height="14" fill={SUIT}/>
        <rect x="13" y="25" width="22" height="2"  fill={SUIT2}/>
        {/* Viltrum circle emblem */}
        <rect x="20" y="27" width="8"  height="1"  fill={GOLD}/>
        <rect x="18" y="28" width="12" height="1"  fill={GOLD}/>
        <rect x="17" y="29" width="14" height="1"  fill={GOLD}/>
        <rect x="17" y="30" width="14" height="1"  fill={GOLDD}/>
        <rect x="17" y="31" width="14" height="1"  fill={GOLD}/>
        <rect x="18" y="32" width="12" height="1"  fill={GOLD}/>
        <rect x="20" y="33" width="8"  height="1"  fill={GOLD}/>
        {/* Center seam */}
        <rect x="23" y="26" width="2"  height="8"  fill={SUIT}/>
        {/* ─ FOREARMS ─ */}
        <rect x="9"  y="34" width="5"  height="9"  fill={SVSKIN}/>
        <rect x="34" y="34" width="5"  height="9"  fill={SVSKIN}/>
        {/* Gold bracers */}
        <rect x="5"  y="34" width="5"  height="9"  fill={GOLDD}/>
        <rect x="38" y="34" width="5"  height="9"  fill={GOLDD}/>
        <rect x="5"  y="34" width="5"  height="2"  fill={GOLD}/>
        <rect x="38" y="34" width="5"  height="2"  fill={GOLD}/>
        <rect x="5"  y="40" width="5"  height="1"  fill={GOLD}/>
        <rect x="38" y="40" width="5"  height="1"  fill={GOLD}/>
        {/* ─ BELT ─ */}
        <rect x="13" y="39" width="22" height="3"  fill={SUIT}/>
        <rect x="19" y="39" width="10" height="3"  fill={GOLD}/>
        <rect x="21" y="39" width="6"  height="3"  fill={GOLDD}/>
        {/* ─ LOWER BODY ─ */}
        <rect x="16" y="42" width="16" height="6"  fill={SUIT}/>
        <rect x="16" y="42" width="16" height="1"  fill={GOLDD}/>
        {/* ─ LEGS ─ */}
        <rect x="13" y="42" width="5"  height="6"  fill={SUIT}/>
        <rect x="30" y="42" width="5"  height="6"  fill={SUIT}/>
        {/* ─ BOOTS ─ */}
        <rect x="12" y="44" width="8"  height="4"  fill={SUIT}/>
        <rect x="28" y="44" width="8"  height="4"  fill={SUIT}/>
        <rect x="12" y="44" width="8"  height="1"  fill={GOLD}/>
        <rect x="28" y="44" width="8"  height="1"  fill={GOLD}/>
        <rect x="11" y="47" width="10" height="1"  fill={GOLDD}/>
        <rect x="27" y="47" width="10" height="1"  fill={GOLDD}/>
        {damaged && <DamageMarks48/>}
      </svg>
    );
  }

  // ── NOLAN (bearded older Viltrumite, dark-red armor) ─────────────────────
  if (type === "Nolan") {
    const NSKIN = skinTone ?? "#a0784a";
    const NHAIR = hairTone ?? "#2a2a2a";
    const NGREY = "#888";
    const NRED  = "#7a0000";
    const NBLK  = "#111";
    return (
      <svg width={s} height={s} viewBox="0 0 48 48" style={{ imageRendering: "pixelated", opacity }} className={cls}>
        <g transform="scale(1.5)">
          {!chopped && <>
            {/* Grey-streaked swept hair */}
            <rect x="10" y="4"  width="12" height="2" fill={NHAIR}/>
            <rect x="11" y="3"  width="6"  height="2" fill={NGREY}/>
            <rect x="8"  y="6"  width="2"  height="6" fill={NHAIR}/>
            <rect x="22" y="6"  width="2"  height="6" fill={NGREY}/>
            {/* Face */}
            <rect x="9"  y="6"  width="14" height="9" fill={NSKIN}/>
            {/* Heavy brow */}
            <rect x="11" y="8"  width="3"  height="1" fill={NHAIR}/>
            <rect x="18" y="8"  width="3"  height="1" fill={NHAIR}/>
            {/* Eyes — cold red */}
            <rect x="11" y="9"  width="3"  height="2" fill="#f0f0f0"/>
            <rect x="12" y="9"  width="1"  height="1" fill="#cc0000"/>
            <rect x="18" y="9"  width="3"  height="2" fill="#f0f0f0"/>
            <rect x="19" y="9"  width="1"  height="1" fill="#cc0000"/>
            {/* Nose */}
            <rect x="15" y="12" width="2"  height="1" fill="#7a5a30"/>
            {/* Goatee / beard */}
            <rect x="13" y="13" width="6"  height="1" fill={NHAIR}/>
            <rect x="12" y="14" width="8"  height="2" fill={NHAIR}/>
            <rect x="14" y="16" width="4"  height="1" fill={NGREY}/>
            {/* Neck */}
            <rect x="15" y="16" width="2"  height="2" fill={NSKIN}/>
          </>}
          {/* Dark-red Viltrumite suit body */}
          <rect x="7"  y="18" width="18" height="8"  fill={NRED}/>
          <rect x="7"  y="18" width="18" height="1"  fill="#aa1111"/>
          {/* Black center stripe */}
          <rect x="15" y="18" width="2"  height="8"  fill={NBLK}/>
          {/* V emblem */}
          <rect x="11" y="20" width="2"  height="1"  fill="#ff4444"/>
          <rect x="12" y="21" width="2"  height="1"  fill="#ff4444"/>
          <rect x="14" y="22" width="2"  height="1"  fill="#ff4444"/>
          <rect x="16" y="21" width="2"  height="1"  fill="#ff4444"/>
          <rect x="18" y="20" width="2"  height="1"  fill="#ff4444"/>
          {/* Shoulders / arms */}
          <rect x="5"  y="17" width="3"  height="9"  fill={NRED}/>
          <rect x="5"  y="17" width="3"  height="1"  fill="#aa1111"/>
          <rect x="24" y="17" width="3"  height="9"  fill={NRED}/>
          <rect x="24" y="17" width="3"  height="1"  fill="#aa1111"/>
          {/* Hands */}
          <rect x="5"  y="25" width="3"  height="2"  fill={NSKIN}/>
          <rect x="24" y="25" width="3"  height="2"  fill={NSKIN}/>
          {/* Belt */}
          <rect x="9"  y="25" width="14" height="1"  fill="#333"/>
          {/* Legs */}
          <rect x="10" y="26" width="5"  height="6"  fill={NBLK}/>
          <rect x="17" y="26" width="5"  height="6"  fill={NBLK}/>
          {/* Boots */}
          <rect x="10" y="31" width="5"  height="2"  fill={NRED}/>
          <rect x="17" y="31" width="5"  height="2"  fill={NRED}/>
          {damaged && <>
            <rect x="15" y="8"  width="2" height="3" fill="#8b0000" opacity="0.7"/>
            <rect x="10" y="19" width="3" height="2" fill="#cc0000" opacity="0.8"/>
          </>}
        </g>
      </svg>
    );
  }

  // ── NOLAN'S ELITE (scale 32→48) ───────────────────────────────────────────
  const ELITE = "#1c2833";
  const RED   = "#c0392b";
  return (
    <svg width={s} height={s} viewBox="0 0 48 48" style={{ imageRendering: "pixelated", opacity }} className={cls}>
      <g transform="scale(1.5)">
        {!chopped && <>
          <rect x="12" y="3" width="9" height="2" fill={hair}/>
          <rect x="10" y="5" width="12" height="2" fill={hair}/>
          <rect x="8"  y="7" width="3" height="7" fill={hair}/>
          <rect x="10" y="7" width="12" height="1" fill={hair}/>
          <rect x="10" y="7" width="12" height="8" fill={skin}/>
          <rect x="9"  y="11" width="1" height="1" fill={skin}/>
          <rect x="22" y="11" width="1" height="1" fill={skin}/>
          <rect x="11" y="10" width="3" height="1" fill="#1a1a2e"/>
          <rect x="18" y="10" width="3" height="1" fill="#1a1a2e"/>
          <rect x="11" y="11" width="3" height="1" fill="#f8f8f8"/>
          <rect x="18" y="11" width="3" height="1" fill="#f8f8f8"/>
          <rect x="12" y="11" width="1" height="1" fill={RED}/>
          <rect x="19" y="11" width="1" height="1" fill={RED}/>
          <rect x="13" y="14" width="6" height="1" fill="#922b21"/>
          <rect x="14" y="15" width="4" height="2" fill={skin}/>
        </>}
        <rect x="7"  y="17" width="18" height="7" fill={ELITE}/>
        <rect x="7"  y="17" width="18" height="1" fill="#2e4053"/>
        <rect x="15" y="17" width="2"  height="7" fill="#2e4053"/>
        <rect x="12" y="19" width="8"  height="2" fill={RED}/>
        <rect x="12" y="21" width="8"  height="1" fill="#8b0000"/>
        <rect x="5"  y="16" width="3"  height="8" fill={ELITE}/>
        <rect x="5"  y="16" width="3"  height="1" fill="#2e4053"/>
        <rect x="24" y="16" width="3"  height="8" fill={ELITE}/>
        <rect x="24" y="16" width="3"  height="1" fill="#2e4053"/>
        <rect x="5"  y="20" width="3"  height="1" fill={RED}/>
        <rect x="24" y="20" width="3"  height="1" fill={RED}/>
        <rect x="5"  y="24" width="3"  height="2" fill={skin}/>
        <rect x="24" y="24" width="3"  height="2" fill={skin}/>
        <rect x="9"  y="24" width="14" height="1" fill={RED}/>
        <rect x="11" y="25" width="4"  height="7" fill={ELITE}/>
        <rect x="17" y="25" width="4"  height="7" fill={ELITE}/>
        <rect x="11" y="31" width="4"  height="1" fill={RED}/>
        <rect x="17" y="31" width="4"  height="1" fill={RED}/>
        {damaged && <>
          <rect x="16" y="9"  width="2" height="4" fill="#8b0000" opacity="0.75"/>
          <rect x="11" y="18" width="3" height="2" fill="#c0392b" opacity="0.85"/>
          <rect x="18" y="20" width="2" height="1" fill="#c0392b" opacity="0.7"/>
        </>}
      </g>
    </svg>
  );
}

// ─── CHOP OVERLAY ────────────────────────────────────────────────────────────
// (uses 32x32 coordinate system internally — purely animation overlay)

export function ChopOverlay({
  skinColor = "#e8d5b7",
  hairColor = "#1a1a2e",
  flipped,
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
      <svg
        className={headCls}
        width={100} height={100}
        viewBox="0 0 32 32"
        style={{ imageRendering: "pixelated", position: "absolute", top: 0, left: 0 }}
      >
        {isRognarr ? <>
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
          <rect x="11" y="13" width="10" height="2"  fill="#c0392b"/>
          <rect x="12" y="15" width="8"  height="1"  fill="#8b0000"/>
        </> : <>
          <rect x="13" y="3" width="6" height="2" fill={hairColor}/>
          <rect x="11" y="5" width="10" height="2" fill={hairColor}/>
          <rect x="10" y="7" width="12" height="1" fill={hairColor}/>
          <rect x="10" y="7" width="1"  height="4" fill={hairColor}/>
          <rect x="21" y="7" width="1"  height="4" fill={hairColor}/>
          <rect x="10" y="7" width="12" height="8" fill={skinColor}/>
          <rect x="9"  y="11" width="1" height="1" fill={skinColor}/>
          <rect x="22" y="11" width="1" height="1" fill={skinColor}/>
          <rect x="11" y="10" width="3" height="1" fill="#1a1a2e"/>
          <rect x="18" y="10" width="3" height="1" fill="#1a1a2e"/>
          <rect x="11" y="11" width="3" height="1" fill="#f8f8f8"/>
          <rect x="18" y="11" width="3" height="1" fill="#f8f8f8"/>
          <rect x="12" y="11" width="1" height="1" fill="#c0392b"/>
          <rect x="19" y="11" width="1" height="1" fill="#c0392b"/>
          <rect x="13" y="14" width="6" height="1" fill="#922b21"/>
          <rect x="11" y="15" width="10" height="2" fill="#c0392b"/>
          <rect x="12" y="17" width="8"  height="1" fill="#8b0000"/>
        </>}
      </svg>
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
  equippedItems?: Partial<Record<EquipSlot, string>>;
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
  equippedItems = {},
}: PlayerAvatarProps) {
  const s = size;
  const skin = skinColor ?? (race ? RACE_DEFAULT_SKIN[race] ?? "#e8d5b7" : "#e8d5b7");
  const hs  = (hairStyle || "mark") as HairStyle;
  const hsd = (hairSides  || "none") as HairSides;

  const baseBt = isEmperor ? "bulky" : bodyType;
  const bx = baseBt === "lean" ? 11 : baseBt === "bulky" ? 9  : 10;
  const bw = baseBt === "lean" ? 10 : baseBt === "bulky" ? 14 : 12;
  const ebx = isEmperor ? bx - 1 : bx;
  const ebw = isEmperor ? bw + 2 : bw;

  const Head = (
    <>
      {(hsd === "long" || hsd === "wavy" || hsd === "curly") && <HairSideLayer sides={hsd} color={hairColor}/>}
      <rect x="10" y="7" width="12" height="8" fill={skin}/>
      <rect x="9"  y="11" width="1" height="1" fill={skin}/>
      <rect x="22" y="11" width="1" height="1" fill={skin}/>
      <HairTop style={hs} color={hairColor}/>
      {hsd === "short" && <HairSideLayer sides={hsd} color={hairColor}/>}
      <rect x="11" y="10" width="3" height="1" fill="#1a1a2e"/>
      <rect x="18" y="10" width="3" height="1" fill="#1a1a2e"/>
      <rect x="11" y="11" width="3" height="1" fill="#f8f8f8"/>
      <rect x="18" y="11" width="3" height="1" fill="#f8f8f8"/>
      <rect x="12" y="11" width="1" height="1" fill={eyeColor}/>
      <rect x="19" y="11" width="1" height="1" fill={eyeColor}/>
      <rect x="15" y="12" width="2" height="1" fill={skin === "#8e44ad" ? "#6c3483" : "#c8a07a"}/>
      <rect x="13" y="14" width="6" height="1" fill="#c0392b"/>
      <rect x="14" y="15" width="4" height="2" fill={skin}/>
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

  // ── Equipment overlay helpers ──────────────────────────────────────────────
  // Rognarr hide: hide-covered shoulder pauldron + tiny rognarr head trophy
  const RognarrShoulder = () => (
    <>
      {/* Tiny rognarr trophy heads on each shoulder */}
      <rect x={ebx - 4} y="12" width="4" height="3" fill="#e67e22"/>
      <rect x={ebx - 4} y="12" width="4" height="1" fill="#a84300"/>
      <rect x={ebx - 3} y="14" width="1" height="1" fill="#f1c40f"/>
      <rect x={ebx - 1} y="14" width="1" height="1" fill="#f1c40f"/>
      <rect x={ebx + ebw - 1} y="12" width="4" height="3" fill="#e67e22"/>
      <rect x={ebx + ebw - 1} y="12" width="4" height="1" fill="#a84300"/>
      <rect x={ebx + ebw}     y="14" width="1" height="1" fill="#f1c40f"/>
      <rect x={ebx + ebw + 2} y="14" width="1" height="1" fill="#f1c40f"/>
      {/* Left shoulder rognarr hide plate */}
      <rect x={ebx - 4} y="16" width="5"  height="6"  fill="#e67e22"/>
      <rect x={ebx - 4} y="16" width="5"  height="1"  fill="#c05c11"/>
      <rect x={ebx - 3} y="17" width="3"  height="1"  fill="#c05c11" opacity="0.5"/>
      <rect x={ebx - 4} y="21" width="5"  height="1"  fill="#a84300"/>
      {/* Right shoulder mirror */}
      <rect x={ebx + ebw - 1} y="16" width="5"  height="6"  fill="#e67e22"/>
      <rect x={ebx + ebw - 1} y="16" width="5"  height="1"  fill="#c05c11"/>
      <rect x={ebx + ebw}     y="17" width="3"  height="1"  fill="#c05c11" opacity="0.5"/>
      <rect x={ebx + ebw - 1} y="21" width="5"  height="1"  fill="#a84300"/>
    </>
  );

  // Viltrum pauldron: gray metal shoulder plates
  const ViltrumPauldron = () => (
    <>
      <rect x={ebx - 4} y="15" width="5"  height="7"  fill="#8c9fa6"/>
      <rect x={ebx - 4} y="15" width="5"  height="1"  fill="#b0c4cc"/>
      <rect x={ebx - 4} y="21" width="5"  height="1"  fill="#6b7d83"/>
      <rect x={ebx + ebw - 1} y="15" width="5"  height="7"  fill="#8c9fa6"/>
      <rect x={ebx + ebw - 1} y="15" width="5"  height="1"  fill="#b0c4cc"/>
      <rect x={ebx + ebw - 1} y="21" width="5"  height="1"  fill="#6b7d83"/>
    </>
  );

  // Battle bracer: dark metal bracer on arms
  const BattleBracer = () => (
    <>
      <rect x={ebx - 2} y="20" width="2"  height="4"  fill="#5d4037"/>
      <rect x={ebx - 2} y="20" width="2"  height="1"  fill="#8d6e63"/>
      <rect x={ebx + ebw} y="20" width="2"  height="4"  fill="#5d4037"/>
      <rect x={ebx + ebw} y="20" width="2"  height="1"  fill="#8d6e63"/>
    </>
  );

  // Hero suit armor: replaces normal outfit with sleek black/yellow hero suit
  const heroSuit = equippedItems?.armor === "hero_suit";
  const shouldersItem = equippedItems?.shoulders;

  // ── VILTRUMITE ──────────────────────────────────────────────────────────────
  if (race === "Viltrumite") {
    const W   = "#f0f0f0";
    const WL  = "#8ea8b2";
    const LG  = "#909090";
    const LGD = "#707070";
    const legsY = isEmperor ? 30 : 29;
    const bodyH = isEmperor ? 6 : 5;
    const BODY_CLR = heroSuit ? "#1e3a8a" : W;
    const BODY_LINE = heroSuit ? "#1e40af" : WL;
    return (
      <svg width={s} height={s} viewBox="0 0 32 32" style={{ imageRendering: "pixelated" }}>
        {!chopped && Head}
        {!chopped && heroSuit && (
          <>
            <rect x="9"  y="9"  width="14" height="5" fill="#facc15"/>
            <rect x="10" y="10" width="4"  height="3" fill="#b45309"/>
            <rect x="10" y="10" width="4"  height="1" fill="#d97706"/>
            <rect x="18" y="10" width="4"  height="3" fill="#b45309"/>
            <rect x="18" y="10" width="4"  height="1" fill="#d97706"/>
            <rect x="14" y="11" width="4"  height="1" fill="#facc15"/>
          </>
        )}
        {/* Bodysuit */}
        <rect x={ebx} y="17" width={ebw} height={bodyH} fill={BODY_CLR}/>
        <rect x={ebx} y="17" width={ebw} height="1" fill={BODY_LINE}/>
        <rect x="15" y="18" width="2" height={bodyH - 1} fill={BODY_LINE}/>
        {heroSuit ? (
          /* Hero "I" logo (yellow) */
          <>
            <rect x="14" y="17" width="4" height="1" fill="#facc15"/>
            <rect x="15" y="18" width="2" height="3" fill="#facc15"/>
            <rect x="14" y="21" width="4" height="1" fill="#facc15"/>
          </>
        ) : (
          /* Normal waist cloth */
          <>
            <rect x="9"  y="22" width="14" height="2" fill="#8c9fa6"/>
            <rect x="12" y="24" width="8"  height="5" fill="#8c9fa6"/>
            <rect x="15" y="24" width="2"  height="4" fill="#6b7d83"/>
            <rect x="9"  y="22" width="3"  height="3" fill="#6b7d83"/>
            <rect x="20" y="22" width="3"  height="3" fill="#6b7d83"/>
          </>
        )}
        {/* Arms */}
        <rect x={ebx - 2} y="17" width="2" height="6" fill={BODY_CLR}/>
        <rect x={ebx + ebw} y="17" width="2" height="6" fill={BODY_CLR}/>
        <rect x={ebx - 2} y="20" width="2" height="1" fill={BODY_LINE}/>
        <rect x={ebx + ebw} y="20" width="2" height="1" fill={BODY_LINE}/>
        {/* Fists */}
        <rect x={ebx - 2} y="23" width="2" height="2" fill={skin}/>
        <rect x={ebx + ebw} y="23" width="2" height="2" fill={skin}/>
        {/* Emperor logo */}
        {isEmperor && <>
          <rect x="14" y="17" width="4" height="1" fill={LG}/>
          <rect x="13" y="18" width="6" height="1" fill={LG}/>
          <rect x="12" y="19" width="8" height="1" fill={LG}/>
          <rect x="12" y="20" width="8" height="1" fill={LGD}/>
          <rect x="12" y="21" width="8" height="1" fill={LG}/>
          <rect x="13" y="22" width="6" height="1" fill={LG}/>
          <rect x="14" y="23" width="4" height="1" fill={LG}/>
          <rect x="15" y="17" width="2" height="7" fill={W}/>
          <rect x="12" y="19" width="1" height="2" fill={W}/>
          <rect x="18" y="21" width="2" height="3" fill={W}/>
        </>}
        {/* Shoulder overlays */}
        {shouldersItem === "rognarr_hide" && <RognarrShoulder/>}
        {shouldersItem === "viltrum_pauldron" && <ViltrumPauldron/>}
        {shouldersItem === "battle_bracer" && <BattleBracer/>}
        {/* Legs */}
        <rect x={ebx + 1}              y={legsY} width={Math.floor(ebw/2) - 1} height="4" fill={heroSuit ? "#1e3a5f" : W}/>
        <rect x={ebx + Math.ceil(ebw/2) + 1} y={legsY} width={Math.floor(ebw/2) - 1} height="4" fill={heroSuit ? "#1e3a5f" : W}/>
      </svg>
    );
  }

  // ── THRAXAN ─────────────────────────────────────────────────────────────────
  if (race === "Thraxan") {
    const P  = "#6c3483";
    const PL = "#9b59b6";
    const PD = "#4a235a";
    return (
      <svg width={s} height={s} viewBox="0 0 32 32" style={{ imageRendering: "pixelated" }}>
        {!chopped && Head}
        <rect x={bx} y="17" width={bw} height="8" fill={P}/>
        <rect x={bx} y="17" width={bw} height="2" fill={PD}/>
        <rect x="15" y="19" width="2" height="6" fill={PL}/>
        <rect x={bx - 2} y="17" width="2" height="7" fill={P}/>
        <rect x={bx + bw} y="17" width="2" height="7" fill={P}/>
        <rect x={bx - 2} y="23" width="2" height="2" fill={skin}/>
        <rect x={bx + bw} y="23" width="2" height="2" fill={skin}/>
        {shouldersItem === "rognarr_hide" && <RognarrShoulder/>}
        {shouldersItem === "viltrum_pauldron" && <ViltrumPauldron/>}
        {shouldersItem === "battle_bracer" && <BattleBracer/>}
        <rect x={bx + 1}            y="25" width={Math.floor(bw/2) - 1} height="6" fill={PD}/>
        <rect x={bx + Math.ceil(bw/2) + 1} y="25" width={Math.floor(bw/2) - 1} height="6" fill={PD}/>
      </svg>
    );
  }

  // ── HALF-VILTRUMITE ─────────────────────────────────────────────────────────
  const SHIRT    = heroSuit ? "#1e3a8a" : "#2563eb";
  const JEANS    = "#1e3a5f";
  const JEANS_DK = "#172a4a";
  return (
    <svg width={s} height={s} viewBox="0 0 32 32" style={{ imageRendering: "pixelated" }}>
      {!chopped && Head}
      {!chopped && heroSuit && (
        <>
          <rect x="9"  y="9"  width="14" height="5" fill="#facc15"/>
          <rect x="10" y="10" width="4"  height="3" fill="#b45309"/>
          <rect x="10" y="10" width="4"  height="1" fill="#d97706"/>
          <rect x="18" y="10" width="4"  height="3" fill="#b45309"/>
          <rect x="18" y="10" width="4"  height="1" fill="#d97706"/>
          <rect x="14" y="11" width="4"  height="1" fill="#facc15"/>
        </>
      )}
      {heroSuit ? (
        /* Hero suit overlay */
        <>
          <rect x={bx} y="17" width={bw} height="7" fill={SHIRT}/>
          {/* Yellow collar trim */}
          <rect x={bx} y="17" width={bw} height="1" fill="#facc15"/>
          {/* Yellow "I" logo */}
          <rect x="14" y="18" width="4" height="1" fill="#facc15"/>
          <rect x="15" y="19" width="2" height="3" fill="#facc15"/>
          <rect x="14" y="22" width="4" height="1" fill="#facc15"/>
          {/* Arms */}
          <rect x={bx - 2} y="17" width="2" height="7" fill={SHIRT}/>
          <rect x={bx + bw} y="17" width="2" height="7" fill={SHIRT}/>
          {/* Yellow arm bands */}
          <rect x={bx - 2} y="20" width="2" height="1" fill="#facc15"/>
          <rect x={bx + bw} y="20" width="2" height="1" fill="#facc15"/>
          <rect x={bx - 2} y="23" width="2" height="2" fill={skin}/>
          <rect x={bx + bw} y="23" width="2" height="2" fill={skin}/>
        </>
      ) : (
        /* Normal blue t-shirt */
        <>
          <rect x={bx} y="17" width={bw} height="7" fill={SHIRT}/>
          <rect x="14" y="17" width="4" height="2" fill={skin}/>
          <rect x="15" y="19" width="2" height="1" fill={skin}/>
          <rect x={bx - 2} y="17" width="2" height="4" fill={SHIRT}/>
          <rect x={bx + bw} y="17" width="2" height="4" fill={SHIRT}/>
          <rect x={bx - 2} y="21" width="2" height="4" fill={skin}/>
          <rect x={bx + bw} y="21" width="2" height="4" fill={skin}/>
        </>
      )}
      {shouldersItem === "rognarr_hide" && <RognarrShoulder/>}
      {shouldersItem === "viltrum_pauldron" && <ViltrumPauldron/>}
      {shouldersItem === "battle_bracer" && <BattleBracer/>}
      <rect x={bx} y="24" width={bw} height="1" fill={JEANS}/>
      <rect x={bx + 1}            y="25" width={Math.floor(bw/2) - 1} height="6" fill={JEANS}/>
      <rect x={bx + Math.ceil(bw/2) + 1} y="25" width={Math.floor(bw/2) - 1} height="6" fill={JEANS}/>
      <rect x={bx} y="24" width={bw} height="1" fill="#5d4037"/>
      <rect x={bx + Math.floor(bw/2)} y="25" width="1" height="6" fill={JEANS_DK}/>
    </svg>
  );
}
