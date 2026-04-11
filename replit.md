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
- Races: Viltrumite, Thraxan, Half-Viltrumite (with stat bonuses)
- Traits: Agile, Valor, Durable, Unbreakable (rollable, non-wipe)
- Styles: Basic, Berserker, Balanced (rollable, non-wipe)
- Race spinning: requires typing "SPIN" + wipes all progress
- Turn-based combat with 8-bit pixel SVG enemy sprites
- Skill system: Basic Strike, Chop, Viltrumite Strike, Backbreaker
- Race tree unlock (1 SP, Lv.2) gates higher skills
- Chop finisher when enemy HP is low
- Dot-clicking training mini-game for stats (Strength/Defense/Speed)
- Story mode (Lv.5+): Chapter 1 — Train with your Father
- Mission zones by level: Skrawlers/Critters → Rogue Viltrumites → Battle-Hardened → Nolan's Elite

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
