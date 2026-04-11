interface EnemySpriteProps {
  type: string;
  size?: number;
  shake?: boolean;
  dead?: boolean;
}

export function EnemySprite({ type, size = 120, shake = false, dead = false }: EnemySpriteProps) {
  const s = size;
  const opacity = dead ? 0.3 : 1;

  if (type === "Skrawler") {
    return (
      <svg width={s} height={s} viewBox="0 0 32 32" style={{ imageRendering: "pixelated", opacity }}
        className={shake ? "battle-shake" : ""}>
        <rect x="12" y="4" width="8" height="2" fill="#e67e22"/>
        <rect x="10" y="6" width="12" height="2" fill="#e67e22"/>
        <rect x="8" y="8" width="16" height="10" fill="#e67e22"/>
        <rect x="10" y="9" width="4" height="4" fill="#c0392b"/>
        <rect x="18" y="9" width="4" height="4" fill="#c0392b"/>
        <rect x="11" y="10" width="2" height="2" fill="#f39c12"/>
        <rect x="19" y="10" width="2" height="2" fill="#f39c12"/>
        <rect x="12" y="15" width="8" height="2" fill="#d35400"/>
        <rect x="14" y="17" width="4" height="2" fill="#e67e22"/>
        <rect x="6" y="10" width="2" height="6" fill="#e67e22"/>
        <rect x="4" y="8" width="2" height="2" fill="#d35400"/>
        <rect x="24" y="10" width="2" height="6" fill="#e67e22"/>
        <rect x="26" y="8" width="2" height="2" fill="#d35400"/>
        <rect x="8" y="18" width="2" height="4" fill="#e67e22"/>
        <rect x="12" y="19" width="2" height="4" fill="#e67e22"/>
        <rect x="18" y="19" width="2" height="4" fill="#e67e22"/>
        <rect x="22" y="18" width="2" height="4" fill="#e67e22"/>
        <rect x="2" y="6" width="2" height="2" fill="#f39c12"/>
        <rect x="28" y="6" width="2" height="2" fill="#f39c12"/>
        <rect x="14" y="13" width="4" height="2" fill="#922b21"/>
        <rect x="15" y="14" width="2" height="1" fill="#f39c12"/>
      </svg>
    );
  }

  if (type === "Critter") {
    return (
      <svg width={s} height={s} viewBox="0 0 32 32" style={{ imageRendering: "pixelated", opacity }}
        className={shake ? "battle-shake" : ""}>
        <rect x="12" y="8" width="8" height="8" fill="#27ae60"/>
        <rect x="10" y="10" width="12" height="6" fill="#2ecc71"/>
        <rect x="11" y="11" width="3" height="3" fill="#c0392b"/>
        <rect x="18" y="11" width="3" height="3" fill="#c0392b"/>
        <rect x="12" y="12" width="1" height="1" fill="#f1c40f"/>
        <rect x="19" y="12" width="1" height="1" fill="#f1c40f"/>
        <rect x="13" y="15" width="6" height="2" fill="#27ae60"/>
        <rect x="14" y="17" width="1" height="2" fill="#1e8449"/>
        <rect x="17" y="17" width="1" height="2" fill="#1e8449"/>
        <rect x="6" y="10" width="4" height="2" fill="#2ecc71"/>
        <rect x="4" y="9" width="2" height="2" fill="#27ae60"/>
        <rect x="22" y="10" width="4" height="2" fill="#2ecc71"/>
        <rect x="26" y="9" width="2" height="2" fill="#27ae60"/>
        <rect x="7" y="13" width="3" height="2" fill="#2ecc71"/>
        <rect x="22" y="13" width="3" height="2" fill="#2ecc71"/>
        <rect x="8" y="16" width="3" height="2" fill="#27ae60"/>
        <rect x="21" y="16" width="3" height="2" fill="#27ae60"/>
        <rect x="9" y="19" width="2" height="4" fill="#2ecc71"/>
        <rect x="12" y="20" width="2" height="4" fill="#2ecc71"/>
        <rect x="18" y="20" width="2" height="4" fill="#2ecc71"/>
        <rect x="21" y="19" width="2" height="4" fill="#2ecc71"/>
        <rect x="14" y="13" width="4" height="1" fill="#196f3d"/>
      </svg>
    );
  }

  if (type === "Rogue Viltrumite") {
    return (
      <svg width={s} height={s} viewBox="0 0 32 32" style={{ imageRendering: "pixelated", opacity }}
        className={shake ? "battle-shake" : ""}>
        <rect x="12" y="2" width="8" height="2" fill="#7f8c8d"/>
        <rect x="10" y="4" width="12" height="2" fill="#95a5a6"/>
        <rect x="12" y="6" width="8" height="8" fill="#e8d5b7"/>
        <rect x="10" y="7" width="2" height="6" fill="#e8d5b7"/>
        <rect x="20" y="7" width="2" height="6" fill="#e8d5b7"/>
        <rect x="12" y="10" width="3" height="2" fill="#2c3e50"/>
        <rect x="17" y="10" width="3" height="2" fill="#2c3e50"/>
        <rect x="13" y="11" width="2" height="1" fill="#3498db"/>
        <rect x="18" y="11" width="2" height="1" fill="#3498db"/>
        <rect x="13" y="13" width="6" height="2" fill="#c0392b"/>
        <rect x="14" y="14" width="4" height="1" fill="#922b21"/>
        <rect x="10" y="15" width="12" height="8" fill="#c0392b"/>
        <rect x="10" y="15" width="12" height="2" fill="#922b21"/>
        <rect x="8" y="16" width="2" height="6" fill="#e8d5b7"/>
        <rect x="22" y="16" width="2" height="6" fill="#e8d5b7"/>
        <rect x="6" y="16" width="2" height="6" fill="#95a5a6"/>
        <rect x="24" y="16" width="2" height="6" fill="#95a5a6"/>
        <rect x="12" y="23" width="4" height="6" fill="#7f8c8d"/>
        <rect x="16" y="23" width="4" height="6" fill="#7f8c8d"/>
        <rect x="10" y="22" width="2" height="2" fill="#c0392b"/>
        <rect x="20" y="22" width="2" height="2" fill="#c0392b"/>
        <rect x="9" y="4" width="2" height="2" fill="#7f8c8d"/>
        <rect x="21" y="4" width="2" height="2" fill="#7f8c8d"/>
      </svg>
    );
  }

  if (type === "Battle-Hardened Viltrumite") {
    return (
      <svg width={s} height={s} viewBox="0 0 32 32" style={{ imageRendering: "pixelated", opacity }}
        className={shake ? "battle-shake" : ""}>
        <rect x="11" y="1" width="10" height="2" fill="#8e44ad"/>
        <rect x="9" y="3" width="14" height="2" fill="#9b59b6"/>
        <rect x="7" y="5" width="2" height="3" fill="#9b59b6"/>
        <rect x="23" y="5" width="2" height="3" fill="#9b59b6"/>
        <rect x="11" y="5" width="10" height="8" fill="#d5d8dc"/>
        <rect x="9" y="6" width="2" height="6" fill="#d5d8dc"/>
        <rect x="21" y="6" width="2" height="6" fill="#d5d8dc"/>
        <rect x="11" y="9" width="3" height="3" fill="#8e44ad"/>
        <rect x="18" y="9" width="3" height="3" fill="#8e44ad"/>
        <rect x="12" y="10" width="2" height="2" fill="#f39c12"/>
        <rect x="19" y="10" width="2" height="2" fill="#f39c12"/>
        <rect x="13" y="12" width="6" height="2" fill="#8e44ad"/>
        <rect x="14" y="13" width="4" height="1" fill="#6c3483"/>
        <rect x="9" y="14" width="14" height="9" fill="#9b59b6"/>
        <rect x="9" y="14" width="14" height="2" fill="#7d3c98"/>
        <rect x="7" y="15" width="2" height="7" fill="#d5d8dc"/>
        <rect x="23" y="15" width="2" height="7" fill="#d5d8dc"/>
        <rect x="5" y="14" width="2" height="8" fill="#9b59b6"/>
        <rect x="25" y="14" width="2" height="8" fill="#9b59b6"/>
        <rect x="3" y="15" width="2" height="4" fill="#8e44ad"/>
        <rect x="27" y="15" width="2" height="4" fill="#8e44ad"/>
        <rect x="11" y="23" width="4" height="7" fill="#7d3c98"/>
        <rect x="17" y="23" width="4" height="7" fill="#7d3c98"/>
        <rect x="9" y="22" width="2" height="2" fill="#9b59b6"/>
        <rect x="21" y="22" width="2" height="2" fill="#9b59b6"/>
        <rect x="15" y="16" width="2" height="6" fill="#6c3483"/>
      </svg>
    );
  }

  // Nolan's Elite
  return (
    <svg width={s} height={s} viewBox="0 0 32 32" style={{ imageRendering: "pixelated", opacity }}
      className={shake ? "battle-shake" : ""}>
      <rect x="11" y="1" width="10" height="2" fill="#1a1a2e"/>
      <rect x="9" y="3" width="14" height="3" fill="#16213e"/>
      <rect x="7" y="4" width="2" height="4" fill="#0f3460"/>
      <rect x="23" y="4" width="2" height="4" fill="#0f3460"/>
      <rect x="11" y="6" width="10" height="8" fill="#c8a97a"/>
      <rect x="9" y="7" width="2" height="6" fill="#c8a97a"/>
      <rect x="21" y="7" width="2" height="6" fill="#c8a97a"/>
      <rect x="11" y="10" width="3" height="3" fill="#1a1a2e"/>
      <rect x="18" y="10" width="3" height="3" fill="#1a1a2e"/>
      <rect x="12" y="11" width="2" height="2" fill="#e74c3c"/>
      <rect x="19" y="11" width="2" height="2" fill="#e74c3c"/>
      <rect x="13" y="13" width="6" height="2" fill="#0f3460"/>
      <rect x="14" y="14" width="4" height="1" fill="#c0392b"/>
      <rect x="9" y="15" width="14" height="10" fill="#16213e"/>
      <rect x="9" y="15" width="14" height="2" fill="#0f3460"/>
      <rect x="7" y="16" width="2" height="8" fill="#c8a97a"/>
      <rect x="23" y="16" width="2" height="8" fill="#c8a97a"/>
      <rect x="5" y="15" width="2" height="9" fill="#16213e"/>
      <rect x="25" y="15" width="2" height="9" fill="#16213e"/>
      <rect x="3" y="16" width="2" height="5" fill="#e74c3c"/>
      <rect x="27" y="16" width="2" height="5" fill="#e74c3c"/>
      <rect x="1" y="17" width="2" height="3" fill="#0f3460"/>
      <rect x="29" y="17" width="2" height="3" fill="#0f3460"/>
      <rect x="11" y="25" width="4" height="6" fill="#0f3460"/>
      <rect x="17" y="25" width="4" height="6" fill="#0f3460"/>
      <rect x="9" y="24" width="2" height="2" fill="#16213e"/>
      <rect x="21" y="24" width="2" height="2" fill="#16213e"/>
      <rect x="15" y="17" width="2" height="8" fill="#e74c3c"/>
      <rect x="13" y="20" width="6" height="2" fill="#c0392b"/>
    </svg>
  );
}

export function PlayerAvatar({ size = 120, race }: { size?: number; race?: string }) {
  const s = size;
  const skinColor = race === "Thraxan" ? "#8e44ad" : race === "Viltrumite" ? "#c0392b" : "#e8d5b7";
  const hairColor = "#2c3e50";
  const suitColor = race === "Viltrumite" ? "#c0392b" : race === "Thraxan" ? "#8e44ad" : "#2980b9";

  return (
    <svg width={s} height={s} viewBox="0 0 32 32" style={{ imageRendering: "pixelated" }}>
      <rect x="12" y="3" width="8" height="2" fill={hairColor}/>
      <rect x="10" y="5" width="12" height="2" fill={hairColor}/>
      <rect x="10" y="7" width="12" height="8" fill={skinColor}/>
      <rect x="8" y="8" width="2" height="6" fill={skinColor}/>
      <rect x="22" y="8" width="2" height="6" fill={skinColor}/>
      <rect x="11" y="10" width="3" height="3" fill="#1a1a2e"/>
      <rect x="18" y="10" width="3" height="3" fill="#1a1a2e"/>
      <rect x="12" y="11" width="2" height="2" fill="#74b9ff"/>
      <rect x="19" y="11" width="2" height="2" fill="#74b9ff"/>
      <rect x="13" y="14" width="6" height="2" fill={skinColor}/>
      <rect x="14" y="15" width="4" height="1" fill="#c0392b"/>
      <rect x="10" y="16" width="12" height="9" fill={suitColor}/>
      <rect x="10" y="16" width="12" height="2" fill={race === "Viltrumite" ? "#922b21" : "#1a6da0"}/>
      <rect x="8" y="17" width="2" height="7" fill={skinColor}/>
      <rect x="22" y="17" width="2" height="7" fill={skinColor}/>
      <rect x="6" y="16" width="2" height="7" fill={suitColor}/>
      <rect x="24" y="16" width="2" height="7" fill={suitColor}/>
      <rect x="12" y="25" width="4" height="6" fill={suitColor}/>
      <rect x="16" y="25" width="4" height="6" fill={suitColor}/>
      <rect x="10" y="24" width="2" height="2" fill={suitColor}/>
      <rect x="20" y="24" width="2" height="2" fill={suitColor}/>
      <rect x="9" y="5" width="2" height="2" fill={hairColor}/>
      <rect x="21" y="5" width="2" height="2" fill={hairColor}/>
      <rect x="15" y="18" width="2" height="7" fill={race === "Viltrumite" ? "#f39c12" : "#74b9ff"}/>
    </svg>
  );
}
