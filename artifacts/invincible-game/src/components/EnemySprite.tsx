import type { HairStyle, HairSides, EquipSlot } from "@/types/game";
import thraggSpriteUrl from "@assets/Untitled(2)_1776035547797.png";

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
            {/* Mustache */}
            <rect x="12" y="13" width="3" height="1" fill="#3a1a00"/>
            <rect x="17" y="13" width="3" height="1" fill="#3a1a00"/>
            <rect x="14" y="15" width="4" height="2" fill={lSkin}/>
          </>}
          {/* Bulkier body */}
          <rect x="8"  y="17" width="16" height="5" fill={WHITE}/>
          <rect x="8"  y="17" width="16" height="1" fill={WL}/>
          <rect x="15" y="18" width="2"  height="4" fill={WL}/>
          <rect x="8"  y="22" width="16" height="2" fill={SASH}/>
          <rect x="11" y="24" width="10" height="5" fill={SASH}/>
          <rect x="15" y="24" width="2"  height="4" fill={SASHD}/>
          <rect x="8"  y="22" width="3"  height="3" fill={SASHD}/>
          <rect x="21" y="22" width="3"  height="3" fill={SASHD}/>
          {/* Wider arms */}
          <rect x="5"  y="17" width="3"  height="6" fill={WHITE}/>
          <rect x="24" y="17" width="3"  height="6" fill={WHITE}/>
          <rect x="5"  y="20" width="3"  height="1" fill={WL}/>
          <rect x="24" y="20" width="3"  height="1" fill={WL}/>
          <rect x="5"  y="23" width="3"  height="2" fill={lSkin}/>
          <rect x="24" y="23" width="3"  height="2" fill={lSkin}/>
          <rect x="10" y="29" width="5"  height="3" fill={WHITE}/>
          <rect x="17" y="29" width="5"  height="3" fill={WHITE}/>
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
    const cSkinD  = "#b89a7a";
    const HAIR_C  = hairTone ?? "#9e9ea8";
    const W       = "#f0f0f0";
    const WL      = "#8ea8b2";
    const SASH_C  = "#8c9fa6";
    const SASH_D  = "#6b7d83";
    const BELT_C  = "#5a6a72";
    const BOOT_C  = "#8c9fa6";
    const GAUNT   = "#c8a84a";
    const GAUNT_D = "#8b7320";
    const GAUNT_L = "#e8cc70";
    const GAUNT_B = "#3a5a8a";
    const SCAR_C  = "#c47a7a";
    return (
      <svg width={s} height={s} viewBox="0 0 48 48" style={{ imageRendering: "pixelated", opacity }} className={cls}>
        <g transform="translate(0,3) scale(1.05)">
          {!chopped && <>
            {/* messy top hair — wider, same height */}
            <rect x="12" y="1"  width="8"  height="1" fill={HAIR_C}/>
            <rect x="13" y="0"  width="2"  height="1" fill={HAIR_C}/>
            <rect x="17" y="0"  width="2"  height="1" fill={HAIR_C}/>
            <rect x="11" y="1"  width="1"  height="1" fill={HAIR_C} opacity="0.6"/>
            <rect x="20" y="1"  width="1"  height="1" fill={HAIR_C} opacity="0.6"/>
            {/* side hair */}
            <rect x="8"  y="3"  width="3"  height="6" fill={HAIR_C}/>
            <rect x="21" y="3"  width="3"  height="6" fill={HAIR_C}/>
            <rect x="8"  y="9"  width="2"  height="2" fill={HAIR_C} opacity="0.5"/>
            <rect x="22" y="9"  width="2"  height="2" fill={HAIR_C} opacity="0.5"/>
            {/* head */}
            <rect x="10" y="2"  width="12" height="11" fill={cSkin}/>
            <rect x="9"  y="5"  width="1"  height="7"  fill={cSkin}/>
            <rect x="22" y="5"  width="1"  height="7"  fill={cSkin}/>
            {/* brow ridge */}
            <rect x="10" y="7"  width="5"  height="1" fill={cSkinD}/>
            <rect x="17" y="7"  width="5"  height="1" fill={cSkinD}/>
            {/* left eye - BLANK (scarred/blind) */}
            <rect x="11" y="8"  width="3"  height="2" fill="#e8e0d8"/>
            <rect x="11" y="8"  width="3"  height="1" fill="#d0c8c0"/>
            {/* right eye - normal */}
            <rect x="18" y="8"  width="3"  height="2" fill="#f8f8f8"/>
            <rect x="19" y="8"  width="1"  height="1" fill="#2980b9"/>
            <rect x="19" y="9"  width="1"  height="1" fill="#74b9ff"/>
            {/* scar - starts under left eye, goes straight up, curves to right side top of head */}
            <rect x="12" y="10" width="1"  height="1" fill={SCAR_C} opacity="0.9"/>
            <rect x="12" y="9"  width="1"  height="1" fill={SCAR_C} opacity="0.9"/>
            <rect x="12" y="8"  width="1"  height="1" fill={SCAR_C} opacity="0.85"/>
            <rect x="12" y="7"  width="1"  height="1" fill={SCAR_C} opacity="0.8"/>
            <rect x="12" y="6"  width="1"  height="1" fill={SCAR_C} opacity="0.75"/>
            <rect x="13" y="5"  width="1"  height="1" fill={SCAR_C} opacity="0.7"/>
            <rect x="14" y="4"  width="1"  height="1" fill={SCAR_C} opacity="0.65"/>
            <rect x="15" y="3"  width="1"  height="1" fill={SCAR_C} opacity="0.6"/>
            <rect x="17" y="2"  width="2"  height="1" fill={SCAR_C} opacity="0.55"/>
            <rect x="19" y="2"  width="2"  height="1" fill={SCAR_C} opacity="0.5"/>
            {/* mustache */}
            <rect x="13" y="10" width="2"  height="1" fill={HAIR_C}/>
            <rect x="17" y="10" width="2"  height="1" fill={HAIR_C}/>
            {/* nose */}
            <rect x="15" y="10" width="2"  height="1" fill="#c09070"/>
            {/* mouth */}
            <rect x="13" y="11" width="6"  height="1" fill="#5a2a00"/>
            {/* thick neck */}
            <rect x="12" y="13" width="8"  height="3" fill={cSkin}/>
          </>}
          {/* white suit torso with grey accent lines */}
          <rect x="7"  y="16" width="18" height="12" fill={W}/>
          <rect x="7"  y="16" width="18" height="1"  fill={WL}/>
          <rect x="15" y="17" width="2"  height="11" fill={WL}/>
          <rect x="7"  y="21" width="3"  height="1"  fill={WL}/>
          <rect x="22" y="21" width="3"  height="1"  fill={WL}/>
          <rect x="10" y="24" width="4"  height="1"  fill={WL}/>
          <rect x="18" y="24" width="4"  height="1"  fill={WL}/>
          {/* shoulder pads — white with grey trim, wider */}
          <rect x="2"  y="14" width="6"  height="8"  fill={W}/>
          <rect x="2"  y="14" width="6"  height="1"  fill={WL}/>
          <rect x="2"  y="15" width="1"  height="7"  fill={WL}/>
          <rect x="24" y="14" width="6"  height="8"  fill={W}/>
          <rect x="24" y="14" width="6"  height="1"  fill={WL}/>
          <rect x="29" y="15" width="1"  height="7"  fill={WL}/>
          {/* arms — white suit, wider (3px) */}
          <rect x="2"  y="17" width="3"  height="6"  fill={W}/>
          <rect x="27" y="17" width="3"  height="6"  fill={W}/>
          <rect x="2"  y="20" width="3"  height="1"  fill={WL}/>
          <rect x="27" y="20" width="3"  height="1"  fill={WL}/>
          {/* right hand — skin */}
          <rect x="26" y="23" width="4"  height="5"  fill={cSkin}/>
          {/* LEFT HAND — big bronze/gold gauntlet */}
          <rect x="0"  y="22" width="7"  height="8"  fill={GAUNT}/>
          <rect x="0"  y="22" width="7"  height="1"  fill={GAUNT_L}/>
          <rect x="0"  y="23" width="1"  height="6"  fill={GAUNT_L}/>
          <rect x="6"  y="23" width="1"  height="6"  fill={GAUNT_D}/>
          <rect x="0"  y="29" width="7"  height="1"  fill={GAUNT_D}/>
          <rect x="1"  y="24" width="1"  height="1"  fill={GAUNT_L}/>
          <rect x="5"  y="24" width="1"  height="1"  fill={GAUNT_D}/>
          {/* gauntlet blue gem */}
          <rect x="2"  y="24" width="3"  height="2"  fill={GAUNT_B}/>
          <rect x="2"  y="24" width="2"  height="1"  fill="#5a8abf"/>
          {/* gauntlet knuckle plates */}
          <rect x="0"  y="28" width="2"  height="1"  fill={GAUNT_L}/>
          <rect x="2"  y="28" width="3"  height="1"  fill={GAUNT_L}/>
          <rect x="5"  y="28" width="2"  height="1"  fill={GAUNT_L}/>
          {/* waist belt — dark grey with buckle */}
          <rect x="9"  y="28" width="14" height="2"  fill={BELT_C}/>
          <rect x="14" y="28" width="4"  height="2"  fill={SASH_C}/>
          {/* front sash/cloth — covers legs */}
          <rect x="9"  y="30" width="14" height="8"  fill={SASH_C}/>
          <rect x="15" y="30" width="2"  height="7"  fill={SASH_D}/>
          <rect x="9"  y="30" width="14" height="1"  fill={SASH_D}/>
          {/* legs peek out at bottom */}
          <rect x="9"  y="37" width="3"  height="1"  fill={W}/>
          <rect x="20" y="37" width="3"  height="1"  fill={W}/>
          {/* boots */}
          <rect x="8"  y="38" width="5"  height="4"  fill={BOOT_C}/>
          <rect x="19" y="38" width="5"  height="4"  fill={BOOT_C}/>
          <rect x="8"  y="38" width="5"  height="1"  fill={WL}/>
          <rect x="19" y="38" width="5"  height="1"  fill={WL}/>
          <rect x="7"  y="41" width="6"  height="1"  fill={BOOT_C}/>
          <rect x="19" y="41" width="6"  height="1"  fill={BOOT_C}/>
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

  // ── THRAGG (custom pixel art) ──────────────────────────────────────────────
  if (type === "Thragg") {
    return (
      <img
        src={thraggSpriteUrl}
        alt="Thragg"
        width={s}
        height={s}
        style={{ imageRendering: "pixelated", opacity, display: "block" }}
        className={cls}
      />
    );
  }

  // ── ROGNARR (complete redesign at 48x48) ──────────────────────────────────
  if (type === "Rognarr") {
    const RO  = "#e67e22";
    const RS  = "#c05c11";
    const RD  = "#a84300";
    const EY  = "#f1c40f";
    const TH  = "#f5f5f5";
    const CL  = "#d4b483";
    const BL  = "#5a1e00";
    return (
      <svg width={s} height={s} viewBox="0 0 48 48" style={{ imageRendering: "pixelated", opacity }} className={cls}>
        {!chopped && <>
          {/* Dorsal spines */}
          <rect x="14" y="2"  width="3"  height="6"  fill={BL}/>
          <rect x="20" y="1"  width="4"  height="8"  fill={BL}/>
          <rect x="27" y="1"  width="4"  height="8"  fill={BL}/>
          <rect x="33" y="2"  width="3"  height="6"  fill={BL}/>
          {/* Skull (wide) */}
          <rect x="8"  y="7"  width="32" height="10" fill={RO}/>
          <rect x="6"  y="9"  width="36" height="7"  fill={RO}/>
          {/* Skull top ridge */}
          <rect x="10" y="7"  width="28" height="2"  fill={RD}/>
          {/* Heavy brow ridges */}
          <rect x="6"  y="11" width="12" height="2"  fill={RD}/>
          <rect x="30" y="11" width="12" height="2"  fill={RD}/>
          {/* Left eye (big yellow) */}
          <rect x="7"  y="10" width="11" height="7"  fill="#fff9d0"/>
          <rect x="7"  y="10" width="11" height="7"  fill={EY}   opacity="0.9"/>
          <rect x="9"  y="11" width="6"  height="5"  fill="#111"/>
          <rect x="9"  y="11" width="2"  height="2"  fill="#333"/>
          {/* Right eye */}
          <rect x="30" y="10" width="11" height="7"  fill="#fff9d0"/>
          <rect x="30" y="10" width="11" height="7"  fill={EY}   opacity="0.9"/>
          <rect x="33" y="11" width="6"  height="5"  fill="#111"/>
          <rect x="37" y="11" width="2"  height="2"  fill="#333"/>
          {/* Upper snout */}
          <rect x="12" y="16" width="24" height="7"  fill={RO}/>
          <rect x="12" y="16" width="24" height="2"  fill={RS}/>
          {/* Nostrils */}
          <rect x="17" y="18" width="4"  height="2"  fill={RD}/>
          <rect x="27" y="18" width="4"  height="2"  fill={RD}/>
          {/* Lower jaw */}
          <rect x="12" y="22" width="24" height="6"  fill={RS}/>
          {/* Upper teeth */}
          <rect x="14" y="22" width="4"  height="6"  fill={TH}/>
          <rect x="20" y="22" width="3"  height="5"  fill={TH}/>
          <rect x="25" y="22" width="3"  height="5"  fill={TH}/>
          <rect x="30" y="22" width="4"  height="6"  fill={TH}/>
          {/* Lower teeth */}
          <rect x="17" y="24" width="3"  height="4"  fill={TH}/>
          <rect x="22" y="25" width="3"  height="3"  fill={TH}/>
          <rect x="28" y="24" width="2"  height="4"  fill={TH}/>
        </>}
        {/* Neck */}
        <rect x="16" y="27" width="16" height="5"  fill={RO}/>
        <rect x="16" y="27" width="16" height="2"  fill={RD}/>
        {/* Body (barrel) */}
        <rect x="10" y="29" width="28" height="14" fill={RO}/>
        <rect x="10" y="29" width="28" height="2"  fill={RD}/>
        {/* Belly shading */}
        <rect x="16" y="31" width="16" height="12" fill={RS}/>
        {/* Left arm (short T-rex) */}
        <rect x="4"  y="29" width="8"  height="9"  fill={RO}/>
        <rect x="4"  y="29" width="8"  height="2"  fill={RD}/>
        {/* Left claws */}
        <rect x="3"  y="37" width="2"  height="6"  fill={CL}/>
        <rect x="6"  y="37" width="2"  height="7"  fill={CL}/>
        <rect x="9"  y="37" width="2"  height="5"  fill={CL}/>
        {/* Right arm */}
        <rect x="36" y="29" width="8"  height="9"  fill={RO}/>
        <rect x="36" y="29" width="8"  height="2"  fill={RD}/>
        {/* Right claws */}
        <rect x="37" y="37" width="2"  height="5"  fill={CL}/>
        <rect x="40" y="37" width="2"  height="7"  fill={CL}/>
        <rect x="43" y="37" width="2"  height="6"  fill={CL}/>
        {/* Hip section */}
        <rect x="12" y="42" width="24" height="3"  fill={RS}/>
        {/* Left leg (massive) */}
        <rect x="11" y="43" width="12" height="4"  fill={RO}/>
        {/* Left foot */}
        <rect x="9"  y="45" width="16" height="2"  fill={RS}/>
        <rect x="8"  y="46" width="2"  height="2"  fill={CL}/>
        <rect x="11" y="46" width="2"  height="2"  fill={CL}/>
        <rect x="14" y="46" width="2"  height="2"  fill={CL}/>
        <rect x="17" y="46" width="2"  height="2"  fill={CL}/>
        {/* Right leg */}
        <rect x="25" y="43" width="12" height="4"  fill={RO}/>
        {/* Right foot */}
        <rect x="23" y="45" width="16" height="2"  fill={RS}/>
        <rect x="23" y="46" width="2"  height="2"  fill={CL}/>
        <rect x="26" y="46" width="2"  height="2"  fill={CL}/>
        <rect x="29" y="46" width="2"  height="2"  fill={CL}/>
        <rect x="32" y="46" width="2"  height="2"  fill={CL}/>
        {/* Tail (sweeping right-down) */}
        <rect x="37" y="33" width="11" height="6"  fill={RO}/>
        <rect x="37" y="33" width="11" height="2"  fill={RD}/>
        <rect x="40" y="38" width="8"  height="5"  fill={RO}/>
        <rect x="42" y="42" width="6"  height="4"  fill={RS}/>
        <rect x="44" y="45" width="4"  height="3"  fill={RD}/>
        {/* Tail spines */}
        <rect x="39" y="33" width="1"  height="5"  fill={BL}/>
        <rect x="43" y="37" width="1"  height="3"  fill={BL}/>
        <rect x="45" y="41" width="1"  height="2"  fill={BL}/>
      </svg>
    );
  }

  // ── SUPREME VILTRUMITE ────────────────────────────────────────────────────
  if (type === "Supreme Viltrumite") {
    const SUIT  = "#0d0d1a";
    const SUIT2 = "#1a1a3a";
    const GOLD  = "#d4af37";
    const GOLDD = "#a07c1a";
    const SVSKIN = skinTone ?? "#c0a888";
    const SVHAIR = hairTone ?? "#1a1a2e";
    const REDSV  = "#7b0000";
    return (
      <svg width={s} height={s} viewBox="0 0 48 48" style={{ imageRendering: "pixelated", opacity }} className={cls}>
        {!chopped && <>
          {/* Swept hair */}
          <rect x="16" y="3"  width="16" height="3"  fill={SVHAIR}/>
          <rect x="12" y="4"  width="4"  height="8"  fill={SVHAIR}/>
          <rect x="32" y="4"  width="4"  height="8"  fill={SVHAIR}/>
          {/* Face */}
          <rect x="14" y="5"  width="20" height="15" fill={SVSKIN}/>
          <rect x="12" y="8"  width="2"  height="10" fill={SVSKIN}/>
          <rect x="34" y="8"  width="2"  height="10" fill={SVSKIN}/>
          {/* Heavy brows */}
          <rect x="16" y="10" width="8"  height="2"  fill={SVHAIR}/>
          <rect x="24" y="10" width="8"  height="2"  fill={SVHAIR}/>
          {/* Cold red eyes */}
          <rect x="16" y="12" width="7"  height="4"  fill="#e8e8e8"/>
          <rect x="17" y="12" width="3"  height="3"  fill={REDSV}/>
          <rect x="25" y="12" width="7"  height="4"  fill="#e8e8e8"/>
          <rect x="26" y="12" width="3"  height="3"  fill={REDSV}/>
          {/* Nose */}
          <rect x="22" y="17" width="4"  height="2"  fill="#9a8060"/>
          {/* Hard jaw */}
          <rect x="14" y="19" width="20" height="1"  fill="#9a7050"/>
          {/* Neck */}
          <rect x="21" y="21" width="6"  height="4"  fill={SVSKIN}/>
        </>}
        {/* Dark suit body */}
        <rect x="13" y="25" width="22" height="13" fill={SUIT}/>
        {/* Gold top trim */}
        <rect x="13" y="25" width="22" height="1"  fill={GOLD}/>
        {/* Center seam */}
        <rect x="23" y="25" width="2"  height="13" fill={GOLDD}/>
        {/* Gold circle emblem (scaled up) */}
        <rect x="21" y="26" width="6"  height="1"  fill={GOLD}/>
        <rect x="19" y="27" width="10" height="1"  fill={GOLD}/>
        <rect x="18" y="28" width="12" height="1"  fill={GOLD}/>
        <rect x="18" y="29" width="12" height="1"  fill={GOLDD}/>
        <rect x="18" y="30" width="12" height="1"  fill={GOLD}/>
        <rect x="19" y="31" width="10" height="1"  fill={GOLD}/>
        <rect x="21" y="32" width="6"  height="1"  fill={GOLD}/>
        {/* Center vertical cut */}
        <rect x="23" y="26" width="2"  height="7"  fill={SUIT}/>
        {/* Left notch */}
        <rect x="18" y="28" width="2"  height="3"  fill={SUIT}/>
        {/* Right cut */}
        <rect x="28" y="30" width="3"  height="5"  fill={SUIT}/>
        {/* Heavy pauldrons */}
        <rect x="6"  y="22" width="8"  height="12" fill={SUIT}/>
        <rect x="34" y="22" width="8"  height="12" fill={SUIT}/>
        <rect x="6"  y="22" width="8"  height="1"  fill={GOLD}/>
        <rect x="34" y="22" width="8"  height="1"  fill={GOLD}/>
        <rect x="6"  y="23" width="1"  height="8"  fill={GOLD}/>
        <rect x="13" y="23" width="1"  height="8"  fill={GOLDD}/>
        <rect x="34" y="23" width="1"  height="8"  fill={GOLDD}/>
        <rect x="41" y="23" width="1"  height="8"  fill={GOLD}/>
        {/* Forearms */}
        <rect x="11" y="34" width="4"  height="8"  fill={SVSKIN}/>
        <rect x="33" y="34" width="4"  height="8"  fill={SVSKIN}/>
        {/* Gold bracers */}
        <rect x="7"  y="34" width="4"  height="8"  fill={GOLDD}/>
        <rect x="37" y="34" width="4"  height="8"  fill={GOLDD}/>
        <rect x="7"  y="34" width="4"  height="1"  fill={GOLD}/>
        <rect x="37" y="34" width="4"  height="1"  fill={GOLD}/>
        {/* Dark belt w/ gold buckle */}
        <rect x="14" y="38" width="20" height="3"  fill={SUIT}/>
        <rect x="20" y="38" width="8"  height="3"  fill={GOLD}/>
        <rect x="22" y="38" width="4"  height="3"  fill={GOLDD}/>
        {/* Dark waist cloth */}
        <rect x="17" y="41" width="14" height="6"  fill={SUIT}/>
        <rect x="17" y="41" width="14" height="1"  fill={GOLDD}/>
        <rect x="23" y="41" width="2"  height="6"  fill={GOLDD}/>
        {/* Legs */}
        <rect x="14" y="41" width="4"  height="6"  fill={SUIT}/>
        <rect x="30" y="41" width="4"  height="6"  fill={SUIT}/>
        {/* Boots */}
        <rect x="14" y="44" width="7"  height="4"  fill={SUIT}/>
        <rect x="27" y="44" width="7"  height="4"  fill={SUIT}/>
        <rect x="14" y="44" width="7"  height="1"  fill={GOLD}/>
        <rect x="27" y="44" width="7"  height="1"  fill={GOLD}/>
        <rect x="13" y="47" width="9"  height="1"  fill={GOLDD}/>
        <rect x="26" y="47" width="9"  height="1"  fill={GOLDD}/>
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
            {/* Bigger swept hair with volume */}
            <rect x="9"  y="2"  width="14" height="2" fill={NHAIR}/>
            <rect x="8"  y="3"  width="16" height="3" fill={NHAIR}/>
            <rect x="10" y="3"  width="8"  height="2" fill={NGREY}/>
            <rect x="7"  y="5"  width="3"  height="8" fill={NHAIR}/>
            <rect x="22" y="5"  width="3"  height="8" fill={NGREY}/>
            <rect x="9"  y="4"  width="2"  height="2" fill={NHAIR}/>
            <rect x="21" y="4"  width="2"  height="2" fill={NGREY}/>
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
            {/* Full beard */}
            <rect x="11" y="13" width="10" height="1" fill={NHAIR}/>
            <rect x="10" y="14" width="12" height="2" fill={NHAIR}/>
            <rect x="11" y="16" width="10" height="1" fill={NHAIR}/>
            <rect x="12" y="17" width="8"  height="1" fill={NGREY}/>
            <rect x="13" y="18" width="6"  height="1" fill={NGREY}/>
            {/* Mustache accent */}
            <rect x="12" y="13" width="3"  height="1" fill={NGREY}/>
            <rect x="17" y="13" width="3"  height="1" fill={NGREY}/>
            {/* Neck */}
            <rect x="15" y="18" width="2"  height="1" fill={NSKIN}/>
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

function EnemyHead({ type, skinColor, hairColor }: { type?: string; skinColor: string; hairColor: string }) {
  if (type === "Battle-Hardened Viltrumite") {
    return (
      <>
        <rect x="15" y="1" width="2" height="3" fill={hairColor}/>
        <rect x="14" y="3" width="4" height="2" fill={hairColor}/>
        <rect x="13" y="5" width="6" height="2" fill={hairColor}/>
        <rect x="10" y="7" width="12" height="8" fill={skinColor}/>
        <rect x="9" y="9" width="1" height="4" fill={skinColor}/>
        <rect x="22" y="9" width="1" height="4" fill={skinColor}/>
        <rect x="13" y="8" width="1" height="4" fill="#c0392b" opacity="0.75"/>
        <rect x="11" y="9" width="4" height="1" fill="#1a1a2e"/>
        <rect x="17" y="9" width="4" height="1" fill="#1a1a2e"/>
        <rect x="11" y="10" width="3" height="2" fill="#f8f8f8"/>
        <rect x="12" y="11" width="1" height="1" fill="#f39c12"/>
        <rect x="18" y="10" width="3" height="2" fill="#f8f8f8"/>
        <rect x="19" y="11" width="1" height="1" fill="#f39c12"/>
        <rect x="15" y="13" width="2" height="1" fill="#c8a07a"/>
        <rect x="13" y="14" width="6" height="1" fill="#922b21"/>
        <rect x="11" y="15" width="10" height="2" fill="#c0392b"/>
        <rect x="12" y="17" width="8" height="1" fill="#8b0000"/>
      </>
    );
  }
  if (type === "Lucan") {
    const lSkin = skinColor || "#8B5E3C";
    return (
      <>
        <rect x="10" y="5" width="12" height="10" fill={lSkin}/>
        <rect x="9" y="7" width="1" height="7" fill={lSkin}/>
        <rect x="22" y="7" width="1" height="7" fill={lSkin}/>
        <rect x="11" y="10" width="3" height="1" fill="#1a1a2e"/>
        <rect x="18" y="10" width="3" height="1" fill="#1a1a2e"/>
        <rect x="11" y="11" width="3" height="1" fill="#f8f8f8"/>
        <rect x="18" y="11" width="3" height="1" fill="#f8f8f8"/>
        <rect x="12" y="11" width="1" height="1" fill="#e74c3c"/>
        <rect x="19" y="11" width="1" height="1" fill="#e74c3c"/>
        <rect x="13" y="9" width="1" height="3" fill="#c0392b" opacity="0.7"/>
        <rect x="12" y="13" width="3" height="1" fill="#3a1a00"/>
        <rect x="17" y="13" width="3" height="1" fill="#3a1a00"/>
        <rect x="14" y="14" width="5" height="1" fill="#5a2a00"/>
        <rect x="14" y="15" width="4" height="2" fill="#c0392b"/>
        <rect x="13" y="17" width="6" height="1" fill="#8b0000"/>
      </>
    );
  }
  if (type === "Conquest") {
    const cSkin = skinColor || "#d0b89a";
    const cHair = hairColor || "#9e9ea8";
    return (
      <>
        <rect x="12" y="1" width="8" height="1" fill={cHair}/>
        <rect x="13" y="0" width="2" height="1" fill={cHair}/>
        <rect x="17" y="0" width="2" height="1" fill={cHair}/>
        <rect x="8" y="3" width="3" height="6" fill={cHair}/>
        <rect x="21" y="3" width="3" height="6" fill={cHair}/>
        <rect x="10" y="2" width="12" height="11" fill={cSkin}/>
        <rect x="9" y="5" width="1" height="7" fill={cSkin}/>
        <rect x="22" y="5" width="1" height="7" fill={cSkin}/>
        <rect x="10" y="7" width="5" height="1" fill="#b89a7a"/>
        <rect x="17" y="7" width="5" height="1" fill="#b89a7a"/>
        <rect x="11" y="8" width="3" height="2" fill="#e8e0d8"/>
        <rect x="18" y="8" width="3" height="2" fill="#f8f8f8"/>
        <rect x="19" y="8" width="1" height="1" fill="#2980b9"/>
        <rect x="12" y="10" width="1" height="1" fill="#c47a7a" opacity="0.9"/>
        <rect x="12" y="7" width="1" height="3" fill="#c47a7a" opacity="0.8"/>
        <rect x="13" y="5" width="1" height="2" fill="#c47a7a" opacity="0.7"/>
        <rect x="15" y="3" width="2" height="2" fill="#c47a7a" opacity="0.6"/>
        <rect x="13" y="10" width="2" height="1" fill={cHair}/>
        <rect x="17" y="10" width="2" height="1" fill={cHair}/>
        <rect x="13" y="11" width="6" height="1" fill="#5a2a00"/>
        <rect x="12" y="13" width="8" height="2" fill="#c0392b"/>
        <rect x="13" y="15" width="6" height="1" fill="#8b0000"/>
      </>
    );
  }
  if (type === "Allen") {
    const aSkin = skinColor || "#f5cba7";
    const aHair = hairColor || "#3d2b1f";
    return (
      <>
        <rect x="13" y="3" width="6" height="2" fill={aHair}/>
        <rect x="11" y="5" width="10" height="2" fill={aHair}/>
        <rect x="10" y="7" width="12" height="1" fill={aHair}/>
        <rect x="10" y="7" width="1" height="4" fill={aHair}/>
        <rect x="21" y="7" width="1" height="4" fill={aHair}/>
        <rect x="10" y="7" width="12" height="8" fill={aSkin}/>
        <rect x="11" y="9" width="3" height="1" fill="#1a1a2e"/>
        <rect x="18" y="9" width="3" height="1" fill="#1a1a2e"/>
        <rect x="11" y="10" width="3" height="1" fill="#f8f8f8"/>
        <rect x="18" y="10" width="3" height="1" fill="#f8f8f8"/>
        <rect x="12" y="10" width="1" height="1" fill="#ff1744"/>
        <rect x="19" y="10" width="1" height="1" fill="#ff1744"/>
        <rect x="15" y="12" width="2" height="1" fill="#c09070"/>
        <rect x="13" y="14" width="6" height="1" fill="#922b21"/>
        <rect x="14" y="15" width="4" height="2" fill="#c0392b"/>
        <rect x="13" y="17" width="6" height="1" fill="#8b0000"/>
      </>
    );
  }
  if (type === "TechJacket") {
    const tSkin = skinColor || "#e8d5b7";
    const tHair = hairColor || "#1a1a2e";
    return (
      <>
        <rect x="13" y="3" width="6" height="2" fill={tHair}/>
        <rect x="11" y="5" width="10" height="2" fill={tHair}/>
        <rect x="10" y="7" width="12" height="1" fill={tHair}/>
        <rect x="10" y="7" width="1" height="4" fill={tHair}/>
        <rect x="21" y="7" width="1" height="4" fill={tHair}/>
        <rect x="10" y="7" width="12" height="8" fill={tSkin}/>
        <rect x="11" y="10" width="3" height="1" fill="#1a1a2e"/>
        <rect x="18" y="10" width="3" height="1" fill="#1a1a2e"/>
        <rect x="11" y="11" width="3" height="1" fill="#f8f8f8"/>
        <rect x="18" y="11" width="3" height="1" fill="#f8f8f8"/>
        <rect x="12" y="11" width="1" height="1" fill="#00e5ff"/>
        <rect x="19" y="11" width="1" height="1" fill="#00e5ff"/>
        <rect x="13" y="14" width="6" height="1" fill="#922b21"/>
        <rect x="14" y="15" width="4" height="2" fill="#c0392b"/>
        <rect x="13" y="17" width="6" height="1" fill="#8b0000"/>
      </>
    );
  }
  if (type === "Nolan") {
    const nSkin = skinColor || "#a0784a";
    const nHair = hairColor || "#2a2a2a";
    return (
      <>
        <rect x="9" y="2" width="14" height="2" fill={nHair}/>
        <rect x="8" y="3" width="16" height="3" fill={nHair}/>
        <rect x="10" y="3" width="8" height="2" fill="#888"/>
        <rect x="7" y="5" width="3" height="6" fill={nHair}/>
        <rect x="22" y="5" width="3" height="6" fill="#888"/>
        <rect x="9" y="6" width="14" height="9" fill={nSkin}/>
        <rect x="11" y="8" width="3" height="1" fill={nHair}/>
        <rect x="18" y="8" width="3" height="1" fill={nHair}/>
        <rect x="11" y="9" width="3" height="2" fill="#f0f0f0"/>
        <rect x="12" y="9" width="1" height="1" fill="#cc0000"/>
        <rect x="18" y="9" width="3" height="2" fill="#f0f0f0"/>
        <rect x="19" y="9" width="1" height="1" fill="#cc0000"/>
        <rect x="11" y="13" width="10" height="1" fill={nHair}/>
        <rect x="10" y="14" width="12" height="2" fill={nHair}/>
        <rect x="12" y="13" width="3" height="1" fill="#888"/>
        <rect x="17" y="13" width="3" height="1" fill="#888"/>
        <rect x="14" y="16" width="4" height="2" fill="#c0392b"/>
        <rect x="13" y="18" width="6" height="1" fill="#8b0000"/>
      </>
    );
  }
  if (type === "Nolan's Elite") {
    return (
      <>
        <rect x="12" y="3" width="9" height="2" fill={hairColor}/>
        <rect x="10" y="5" width="12" height="2" fill={hairColor}/>
        <rect x="8" y="7" width="3" height="5" fill={hairColor}/>
        <rect x="10" y="7" width="12" height="1" fill={hairColor}/>
        <rect x="10" y="7" width="12" height="8" fill={skinColor}/>
        <rect x="9" y="11" width="1" height="1" fill={skinColor}/>
        <rect x="22" y="11" width="1" height="1" fill={skinColor}/>
        <rect x="11" y="10" width="3" height="1" fill="#1a1a2e"/>
        <rect x="18" y="10" width="3" height="1" fill="#1a1a2e"/>
        <rect x="11" y="11" width="3" height="1" fill="#f8f8f8"/>
        <rect x="18" y="11" width="3" height="1" fill="#f8f8f8"/>
        <rect x="12" y="11" width="1" height="1" fill="#c0392b"/>
        <rect x="19" y="11" width="1" height="1" fill="#c0392b"/>
        <rect x="13" y="14" width="6" height="1" fill="#922b21"/>
        <rect x="14" y="15" width="4" height="2" fill="#c0392b"/>
        <rect x="13" y="17" width="6" height="1" fill="#8b0000"/>
      </>
    );
  }
  return (
    <>
      <rect x="13" y="3" width="6" height="2" fill={hairColor}/>
      <rect x="11" y="5" width="10" height="2" fill={hairColor}/>
      <rect x="10" y="7" width="12" height="1" fill={hairColor}/>
      <rect x="10" y="7" width="1" height="4" fill={hairColor}/>
      <rect x="21" y="7" width="1" height="4" fill={hairColor}/>
      <rect x="10" y="7" width="12" height="8" fill={skinColor}/>
      <rect x="9" y="11" width="1" height="1" fill={skinColor}/>
      <rect x="22" y="11" width="1" height="1" fill={skinColor}/>
      <rect x="11" y="10" width="3" height="1" fill="#1a1a2e"/>
      <rect x="18" y="10" width="3" height="1" fill="#1a1a2e"/>
      <rect x="11" y="11" width="3" height="1" fill="#f8f8f8"/>
      <rect x="18" y="11" width="3" height="1" fill="#f8f8f8"/>
      <rect x="12" y="11" width="1" height="1" fill="#c0392b"/>
      <rect x="19" y="11" width="1" height="1" fill="#c0392b"/>
      <rect x="13" y="14" width="6" height="1" fill="#922b21"/>
      <rect x="11" y="15" width="10" height="2" fill="#c0392b"/>
      <rect x="12" y="17" width="8" height="1" fill="#8b0000"/>
    </>
  );
}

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
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 20, overflow: "visible" }}>
      <svg
        className={headCls}
        width={100} height={100}
        viewBox="0 0 32 32"
        style={{ imageRendering: "pixelated", position: "absolute", top: 0, left: 0 }}
      >
        <EnemyHead type={enemyType} skinColor={skinColor} hairColor={hairColor}/>
      </svg>
      <svg
        width={100} height={100}
        viewBox="0 0 32 32"
        style={{ imageRendering: "pixelated", position: "absolute", top: 0, left: 0, overflow: "visible" }}
      >
        {[
          { x: 10, delay: 0,   size: 3, dark: false },
          { x: 13, delay: 60,  size: 2, dark: true  },
          { x: 16, delay: 120, size: 3, dark: false },
          { x: 11, delay: 180, size: 2, dark: false },
          { x: 15, delay: 30,  size: 2, dark: true  },
          { x: 19, delay: 100, size: 3, dark: false },
          { x: 9,  delay: 150, size: 2, dark: false },
          { x: 14, delay: 220, size: 2, dark: true  },
          { x: 12, delay: 280, size: 3, dark: false },
          { x: 18, delay: 10,  size: 2, dark: false },
          { x: 17, delay: 200, size: 4, dark: true  },
          { x: 10, delay: 320, size: 3, dark: false },
          { x: 20, delay: 90,  size: 2, dark: true  },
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
        {[
          { x: 12, delay: 50,  size: 2 },
          { x: 15, delay: 200, size: 3 },
          { x: 18, delay: 350, size: 2 },
          { x: 11, delay: 500, size: 2 },
          { x: 16, delay: 100, size: 3 },
        ].map(({ x, delay, size }, i) => (
          <rect
            key={`trail-${i}`}
            x={x} y={14}
            width={size} height={size + 2}
            fill="#8b0000"
            className="blood-trail"
            style={{ animationDelay: `${delay}ms` }}
          />
        ))}
      </svg>
    </div>
  );
}

// ─── CHEST PUNCH OVERLAY ─────────────────────────────────────────────────────

const SPURT_ANIMS = [
  "bloodSpurtUp", "bloodSpurtUpLeft", "bloodSpurtUpRight",
  "bloodSpurtDown", "bloodSpurtLeft", "bloodSpurtRight",
];

export function ChestPunchOverlay({ size = 100 }: { size?: number }) {
  const spurts = [
    { x: 42, y: 52, anim: 0, delay: 0,   sz: 5 },
    { x: 48, y: 50, anim: 2, delay: 80,  sz: 4 },
    { x: 55, y: 54, anim: 1, delay: 160, sz: 5 },
    { x: 45, y: 56, anim: 3, delay: 50,  sz: 4 },
    { x: 50, y: 48, anim: 0, delay: 200, sz: 3 },
    { x: 38, y: 55, anim: 4, delay: 120, sz: 4 },
    { x: 56, y: 52, anim: 5, delay: 240, sz: 3 },
    { x: 46, y: 58, anim: 3, delay: 300, sz: 5 },
    { x: 52, y: 46, anim: 1, delay: 100, sz: 4 },
    { x: 40, y: 50, anim: 4, delay: 180, sz: 3 },
  ];
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 25, overflow: "visible" }}>
      <svg width={size} height={size} viewBox="0 0 100 100" style={{ position: "absolute", top: 0, left: 0 }}>
        <rect x="40" y="55" width="20" height="14" fill="#1a0000" opacity="0.9" rx="1"/>
        <rect x="42" y="57" width="16" height="10" fill="#0a0000"/>
        <rect x="38" y="57" width="4" height="8" fill="#8b0000" opacity="0.7"/>
        <rect x="58" y="57" width="4" height="8" fill="#8b0000" opacity="0.7"/>
        <rect x="42" y="69" width="16" height="4" fill="#c0392b" opacity="0.5"/>
        <rect x="44" y="73" width="12" height="3" fill="#8b0000" opacity="0.3"/>
      </svg>
      <svg width={size} height={size} viewBox="0 0 100 100" style={{ position: "absolute", top: 0, left: 0 }}>
        <rect x="37" y="30" width="10" height="4" fill="#ddd" rx="1" opacity="0.85"/>
        <rect x="53" y="30" width="10" height="4" fill="#ddd" rx="1" opacity="0.85"/>
        <rect x="39" y="31" width="3" height="2" fill="#bbb"/>
        <rect x="55" y="31" width="3" height="2" fill="#bbb"/>
      </svg>
      <div style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        {spurts.map((s, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: s.sz,
              height: s.sz,
              backgroundColor: i % 2 === 0 ? "#c0392b" : "#8b0000",
              borderRadius: 1,
              animation: `${SPURT_ANIMS[s.anim]} 0.7s ease-out ${s.delay}ms infinite`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

export function BloodyFistOverlay({ size = 100, flipped }: { size?: number; flipped?: boolean }) {
  const handX = flipped ? "18%" : "72%";
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 25 }}>
      <div style={{
        position: "absolute",
        left: handX,
        top: "58%",
        width: 14,
        height: 10,
        backgroundColor: "#c0392b",
        borderRadius: 2,
        opacity: 0.85,
      }}/>
      <div style={{
        position: "absolute",
        left: `calc(${handX} + 2px)`,
        top: "68%",
        width: 6,
        height: 8,
        backgroundColor: "#8b0000",
        borderRadius: 1,
        opacity: 0.6,
      }}/>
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
  equippedItems = {},
}: PlayerAvatarProps) {
  const s = size;
  const skin = skinColor ?? (race ? RACE_DEFAULT_SKIN[race] ?? "#e8d5b7" : "#e8d5b7");
  const hs  = (hairStyle || "mark") as HairStyle;
  const hsd = (hairSides  || "none") as HairSides;

  const baseBt = bodyType;
  const bx = baseBt === "lean" ? 11 : baseBt === "bulky" ? 9  : 10;
  const bw = baseBt === "lean" ? 10 : baseBt === "bulky" ? 14 : 12;
  const ebx = bx;
  const ebw = bw;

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
    const legsY = 29;
    const bodyH = 5;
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
