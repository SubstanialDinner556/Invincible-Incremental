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

interface PlayerAvatarProps {
  size?: number;
  race?: string;
  hairStyle?: HairStyle;
  hairSides?: HairSides;
  hairColor?: string;
  eyeColor?: string;
  bodyType?: string;
  skinColor?: string;
  damaged?: boolean;
  chopped?: boolean;
  equippedItems?: Partial<Record<EquipSlot, string>>;
}

function HairTop({ style, color }: { style: HairStyle; color: string }) {
  return <rect x="0" y="0" width="0" height="0" fill={color} data-style={style} />;
}

function HairSideLayer({ sides, color }: { sides: HairSides; color: string }) {
  return <rect x="0" y="0" width="0" height="0" fill={color} data-sides={sides} />;
}

export function ChopOverlay({ skinColor, hairColor, size = 64 }: { skinColor?: string; hairColor?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" style={{ imageRendering: "pixelated" }}>
      <rect x="10" y="7" width="12" height="8" fill={skinColor ?? "#e8d5b7"} />
      <rect x="11" y="4" width="10" height="3" fill={hairColor ?? "#1a1a2e"} />
      <rect x="13" y="14" width="6" height="1" fill="#c0392b" />
    </svg>
  );
}

const RACE_DEFAULT_SKIN: Record<string, string> = {
  Viltrumite: "#e8d5b7",
  Thraxan: "#8e44ad",
  "Half-Viltrumite": "#e8d5b7",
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
  const hs = (hairStyle || "mark") as HairStyle;
  const hsd = (hairSides || "none") as HairSides;
  const baseBt = bodyType;
  const bx = baseBt === "lean" ? 11 : baseBt === "bulky" ? 9 : 10;
  const bw = baseBt === "lean" ? 10 : baseBt === "bulky" ? 14 : 12;
  const ebx = bx;
  const ebw = bw;

  const Head = (
    <>
      {(hsd === "long" || hsd === "wavy" || hsd === "curly") && <HairSideLayer sides={hsd} color={hairColor} />}
      <rect x="10" y="7" width="12" height="8" fill={skin} />
      <rect x="9" y="11" width="1" height="1" fill={skin} />
      <rect x="22" y="11" width="1" height="1" fill={skin} />
      <HairTop style={hs} color={hairColor} />
      {hsd === "short" && <HairSideLayer sides={hsd} color={hairColor} />}
      <rect x="11" y="10" width="3" height="1" fill="#1a1a2e" />
      <rect x="18" y="10" width="3" height="1" fill="#1a1a2e" />
      <rect x="11" y="11" width="3" height="1" fill="#f8f8f8" />
      <rect x="18" y="11" width="3" height="1" fill="#f8f8f8" />
      <rect x="12" y="11" width="1" height="1" fill={eyeColor} />
      <rect x="19" y="11" width="1" height="1" fill={eyeColor} />
      <rect x="15" y="12" width="2" height="1" fill={skin === "#8e44ad" ? "#6c3483" : "#c8a07a"} />
      <rect x="13" y="14" width="6" height="1" fill="#c0392b" />
      <rect x="14" y="15" width="4" height="2" fill={skin} />
      {damaged && (
        <>
          <rect x="17" y="11" width="2" height="3" fill="#8b0000" opacity="0.7" />
          <rect x="14" y="8" width="1" height="2" fill="#c0392b" />
          <rect x="13" y="13" width="2" height="1" fill="#c0392b" opacity="0.8" />
        </>
      )}
    </>
  );

  const RognarrShoulder = () => (
    <>
      <rect x={ebx - 4} y="12" width="4" height="3" fill="#e67e22" />
      <rect x={ebx - 4} y="12" width="4" height="1" fill="#c05c11" />
      <rect x={ebx - 3} y="14" width="1" height="1" fill="#f1c40f" />
      <rect x={ebx - 1} y="14" width="1" height="1" fill="#f1c40f" />
      <rect x={ebx + ebw - 1} y="12" width="4" height="3" fill="#e67e22" />
      <rect x={ebx + ebw - 1} y="12" width="4" height="1" fill="#c05c11" />
      <rect x={ebx + ebw} y="14" width="1" height="1" fill="#f1c40f" />
      <rect x={ebx + ebw + 2} y="14" width="1" height="1" fill="#f1c40f" />
      <rect x={ebx - 4} y="16" width="5" height="6" fill="#e67e22" />
      <rect x={ebx - 4} y="16" width="5" height="1" fill="#c05c11" />
      <rect x={ebx - 3} y="17" width="3" height="1" fill="#c05c11" opacity="0.5" />
      <rect x={ebx - 4} y="21" width="5" height="1" fill="#a84300" />
      <rect x={ebx + ebw - 1} y="16" width="5" height="6" fill="#e67e22" />
      <rect x={ebx + ebw - 1} y="16" width="5" height="1" fill="#c05c11" />
      <rect x={ebx + ebw} y="17" width="3" height="1" fill="#c05c11" opacity="0.5" />
      <rect x={ebx + ebw + 2} y="16" width="5" height="6" fill="#e67e22" />
      <rect x={ebx + ebw + 2} y="16" width="5" height="1" fill="#c05c11" />
      <rect x={ebx + ebw + 3} y="17" width="3" height="1" fill="#c05c11" opacity="0.5" />
      <rect x={ebx + ebw + 2} y="21" width="5" height="1" fill="#a84300" />
      <rect x={ebx - 2} y="20" width="2" height="4" fill="#5d4037" />
      <rect x={ebx - 2} y="20" width="2" height="1" fill="#8d6e63" />
      <rect x={ebx + ebw} y="20" width="2" height="4" fill="#5d4037" />
      <rect x={ebx + ebw} y="20" width="2" height="1" fill="#8d6e63" />
    </>
  );

  if (race === "Viltrumite") {
    const legsY = 29;
    return (
      <svg width={s} height={s} viewBox="0 0 32 32" style={{ imageRendering: "pixelated" }}>
        {!chopped && Head}
        <rect x={ebx} y="17" width={ebw} height="5" fill="#f0f0f0" />
        <rect x={ebx} y="17" width={ebw} height="1" fill="#8ea8b2" />
        <rect x="15" y="18" width="2" height="4" fill="#8ea8b2" />
        <rect x="9" y="22" width="14" height="2" fill="#8c9fa6" />
        <rect x="12" y="24" width="8" height="5" fill="#8c9fa6" />
        <rect x="15" y="24" width="2" height="4" fill="#6b7d83" />
        <rect x="9" y="22" width="3" height="3" fill="#6b7d83" />
        <rect x="20" y="22" width="3" height="3" fill="#6b7d83" />
        <rect x={ebx - 2} y="17" width="2" height="6" fill="#f0f0f0" />
        <rect x={ebx + ebw} y="17" width="2" height="6" fill="#f0f0f0" />
        <rect x={ebx - 2} y="20" width="2" height="1" fill="#8ea8b2" />
        <rect x={ebx + ebw} y="20" width="2" height="1" fill="#8ea8b2" />
        <rect x={ebx - 2} y="23" width="2" height="2" fill={skin} />
        <rect x={ebx + ebw} y="23" width="2" height="2" fill={skin} />
        {shouldersItem === "rognarr_hide" && <RognarrShoulder />}
        <rect x="10" y={legsY} width="5" height="8" fill="#8c9fa6" />
        <rect x="17" y={legsY} width="5" height="8" fill="#8c9fa6" />
        <rect x="9" y={legsY + 6} width="6" height="3" fill="#404048" />
        <rect x="17" y={legsY + 6} width="6" height="3" fill="#404048" />
        {damaged && <DamageMarks48 />}
      </svg>
    );
  }

  if (type === "Rognarr") {
    return (
      <svg width={s} height={s} viewBox="0 0 48 48" style={{ imageRendering: "pixelated" }}>
        <rect x="14" y="6" width="20" height="26" fill="#e07020" />
      </svg>
    );
  }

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

  return null;
}
