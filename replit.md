# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Contains the **Invincible Incremental** browser game built with React + Vite.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5 (api-server artifact, unused by game)
- **Frontend**: React + Vite + Tailwind CSS v4
- **State/Persistence**: localStorage (no backend needed)

## Artifacts

### invincible-game (main game — `/`)
A heavily UI-based incremental RPG game inspired by the Invincible universe.

**Features:**
- 3 save slots with wipe/delete (wipe keeps race, delete removes everything)
- Character creation: custom name + race spinning
- Races: Viltrumite, Thraxan, Half-Viltrumite (stat multipliers scaling with level)
- Traits: rollable, non-wipe, bonuses shown as % multipliers
- Styles: rollable, non-wipe, bonuses shown as % multipliers
- Race spinning: requires typing "SPIN" + wipes all progress
- Turn-based combat with 8-bit pixel SVG enemy sprites
- Skill system: Basic Strike → Iron Fist → Viltrumite Strike (evolution chain), Chop, Indomitable Will (nerfed STR boost)
- **Rebirth system**: at level 30+, rebirth resets progress but keeps identity; grants +10% XP and +5% stats per rebirth
- **Effective stats formula**: `(base + trained) × (1 + totalMult × levelScale) × rebirthMult`
- Race tree unlock (1 SP, Lv.2) gates higher skills
- Chop finisher when enemy HP is low
- Dot-clicking training mini-game for stats (Strength/Defense/Speed)
- Story mode: 5 chapters (ch1-ch5), ch5 boss is Thragg with HP-ratio defense scaling
- Thragg dialogue SFX: audio clips play during ch5 dialogue with gated advance
- Thragg half-health taunt: when player drops below 50% HP vs Thragg, plays "You're fucking hopeless!" voice line, Thragg sprite bulges to 1.35x then snaps back, player gets persistent battered blood/bruise overlay; custom sprite image (`@assets/Untitled(2)_1776035547797.png`)
- Grunt sub-missions fully removed (UI, state, gating logic, victory screen all cleaned up)
- beard/isEmperor player properties fully removed from types, storage, components, and all pages
- Mission zones by level: Skrawlers/Critters (1-5) → Rogue Viltrumites (5-10) → Battle-Hardened (10-20) → Rognarrs (20-30)
- Planets: Earth, Viltrum, Thraxa (Space removed)
- Auto-train with burnout: faster idle timeout if recently leveled
- Save migration: handles removed skills, items, planets, mission tiers from old saves

**Files:**
- `src/types/game.ts` — all TypeScript types
- `src/lib/gameData.ts` — races, traits, styles, skills, enemies, story data
- `src/lib/storage.ts` — localStorage save/load/wipe logic
- `src/lib/battleEngine.ts` — combat calculations, stat computation
- `src/pages/MainMenu.tsx` — slot selection screen
- `src/pages/CharacterCreate.tsx` — character creation flow
- `src/pages/Hub.tsx` — main game hub with tabs
- `src/pages/Battle.tsx` — turn-based combat screen
- `src/pages/Training.tsx` — dot mini-game
- `src/pages/SkillTree.tsx` — skill unlock tree
- `src/pages/Story.tsx` — story mode chapters
- `src/components/EnemySprite.tsx` — 8-bit SVG sprites + player avatar
- `src/components/StatBar.tsx` — HP/XP progress bars

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm --filter @workspace/invincible-game run dev` — run game locally
