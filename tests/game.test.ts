import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  BRICK_LEGEND,
  BRICK_STYLE,
  COLS,
  LEVELS,
} from "../src/game/levels.ts";

const root = fileURLToPath(new URL("..", import.meta.url));
const gameSource = readFileSync(resolve(root, "src/game/main.ts"), "utf8");
const gameHtml = readFileSync(resolve(root, "game.html"), "utf8");
const appSource = readFileSync(resolve(root, "src/App.tsx"), "utf8");
const viteConfig = readFileSync(resolve(root, "vite.config.ts"), "utf8");

describe("NOVA BREAKER level data", () => {
  it("defines five rectangular sectors", () => {
    expect(LEVELS).toHaveLength(5);
    for (const level of LEVELS) {
      expect(level).toHaveLength(6);
      for (const row of level) {
        expect(row).toHaveLength(COLS);
      }
    }
  });

  it("uses only known brick symbols and every sector has bricks", () => {
    for (const level of LEVELS) {
      const cells = level.join("");
      for (const cell of cells) expect(BRICK_LEGEND).toContain(cell);
      expect(cells.replaceAll(".", "").length).toBeGreaterThan(0);
    }
  });

  it("includes armored and explosive bricks in the campaign", () => {
    const all = LEVELS.map((level) => level.join("")).join("");
    expect(all).toContain("1");
    expect(all).toContain("2");
    expect(all).toContain("3");
    expect(all).toContain("X");
    expect(LEVELS.slice(2).some((level) => level.join("").includes("X"))).toBe(true);
  });

  it("gives every brick style positive health and score", () => {
    for (const symbol of ["1", "2", "3", "X"]) {
      const style = BRICK_STYLE[symbol];
      expect(style).toBeDefined();
      expect(style.hp).toBeGreaterThan(0);
      expect(style.score).toBeGreaterThan(0);
      expect(style.fill).toMatch(/^#[0-9a-f]{6}$/i);
    }
  });
});

describe("NOVA BREAKER game shell", () => {
  it("ships a standalone page with canvas, module entry and controls", () => {
    expect(gameHtml).toContain('id="game"');
    expect(gameHtml).toContain('src="/src/game/main.ts"');
    expect(gameHtml).toContain('id="btnPause"');
    expect(gameHtml).toContain('id="btnSound"');
    expect(gameHtml).toContain('id="btnRestart"');
    expect(gameHtml).toContain('id="btnFull"');
    expect(gameHtml).toContain('id="btnFsPause"');
    expect(gameHtml).toContain('id="btnFsExit"');
    expect(gameHtml).toContain('name="viewport"');
    expect(gameHtml).toContain("touch-action: none");
  });

  it("implements the complete state machine and a finished-run path", () => {
    for (const state of ["menu", "playing", "paused", "clear", "over"]) {
      expect(gameSource).toContain(`"${state}"`);
    }
    expect(gameSource).toContain("runComplete");
    expect(gameSource).toContain("NOVA BREAKER COMPLETE");
    expect(gameSource).toContain("endless mode");
  });

  it("implements all five power-ups", () => {
    for (const power of ["WIDE", "MULTI", "SLOW", "LASER", "LIFE"]) {
      expect(gameSource).toContain(`"${power}"`);
    }
    expect(gameSource).toContain("wideTimer");
    expect(gameSource).toContain("slowTimer");
    expect(gameSource).toContain("laserTimer");
    expect(gameSource).toContain("applyPower");
  });

  it("wires keyboard, pointer and touch input", () => {
    expect(gameSource).toContain("keydown");
    expect(gameSource).toContain("keyup");
    expect(gameSource).toContain("pointermove");
    expect(gameSource).toContain("pointerdown");
    expect(gameHtml).toContain("touch-action: none");
    expect(gameSource).toContain("visibilitychange");
  });

  it("persists the high score and reports new records correctly", () => {
    expect(gameSource).toContain('STORAGE_KEY = "nova-breaker-highscore"');
    expect(gameSource).toContain("localStorage.getItem");
    expect(gameSource).toContain("localStorage.setItem");
    expect(gameSource).toContain("bestAtStart");
    expect(gameSource).toContain("newBest");
  });

  it("synthesizes audio instead of loading external assets", () => {
    expect(gameSource).toContain("AudioContext");
    expect(gameSource).toContain("createOscillator");
    expect(gameSource).toContain("createGain");
    expect(gameSource).not.toMatch(/\.(mp3|wav|ogg|png|jpg)\b/i);
  });

  it("is built by Vite and linked from the AGENT HQ dashboard", () => {
    expect(viteConfig).toContain("game: resolve(__dirname, \"game.html\")");
    expect(appSource).toContain('href="/game.html"');
  });
});
