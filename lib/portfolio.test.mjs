import assert from "node:assert/strict";
import { existsSync, mkdtempSync, mkdirSync, rmdirSync, unlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { getPortfolio, portfolioFromFilenames, selectHomePortfolio } from "./portfolio.ts";

test("discovers all matching images, including gaps", () => {
  const filenames = Array.from({ length: 80 }, (_, index) => `Tattoo (${index + 2}).jpg`);
  filenames.push("Piercing (1).jpg", "Tattoo (99).png", "Tattoo (3).txt", ".gitkeep");

  const tattoos = portfolioFromFilenames(filenames, "Tattoo");
  assert.equal(tattoos.length, 81);
  assert.match(tattoos[0].src, /Tattoo \(2\)\.jpg$/);
  assert.match(tattoos.at(-1).src, /Tattoo \(99\)\.png$/);
  assert.equal(portfolioFromFilenames(filenames, "Piercing").length, 1);
});

test("sorts portfolio images numerically", () => {
  const filenames = ["Tattoo (44).jpg", "Tattoo (43).jpg", "Tattoo (26).jpg", "Tattoo (25).jpg", "Tattoo (58).jpg", "Tattoo (24).jpg"];
  const tattoos = portfolioFromFilenames(filenames, "Tattoo");

  assert.deepEqual(tattoos.map((piece) => piece.src.split("/").at(-1)), [
    "Tattoo (24).jpg", "Tattoo (25).jpg", "Tattoo (26).jpg",
    "Tattoo (43).jpg", "Tattoo (44).jpg", "Tattoo (58).jpg",
  ]);
  assert.deepEqual(
    portfolioFromFilenames(["Piercing (10).jpg", "Piercing (2).jpg"], "Piercing").map((piece) => piece.alt),
    ["Piercing portfolio image 2 by Paul Doom", "Piercing portfolio image 10 by Paul Doom"],
  );
});

test("refreshes the file list and image URL when a file is replaced or deleted", () => {
  const root = mkdtempSync(join(tmpdir(), "doomfolio-portfolio-"));
  const directories = ["public", "artists", "paul-doom", "portfolio"];
  const directory = join(root, ...directories);
  const file = join(directory, "Tattoo (1).jpg");
  const previousDirectory = process.cwd();

  mkdirSync(directory, { recursive: true });
  try {
    process.chdir(root);
    writeFileSync(file, "first image");
    const first = getPortfolio("Tattoo")[0].src;
    writeFileSync(file, "second image");
    const second = getPortfolio("Tattoo")[0].src;
    assert.notEqual(first, second);
    unlinkSync(file);
    assert.deepEqual(getPortfolio("Tattoo"), []);
  } finally {
    process.chdir(previousDirectory);
    if (existsSync(file)) unlinkSync(file);
    for (let count = directories.length; count > 0; count--) {
      rmdirSync(join(root, ...directories.slice(0, count)));
    }
    rmdirSync(root);
  }
});

test("home selection contains both categories, without duplicates, up to nine", () => {
  const tattoos = portfolioFromFilenames(Array.from({ length: 20 }, (_, i) => `Tattoo (${i + 1}).jpg`), "Tattoo");
  const piercings = portfolioFromFilenames(Array.from({ length: 4 }, (_, i) => `Piercing (${i + 1}).jpg`), "Piercing");

  for (let i = 0; i < 20; i++) {
    const selection = selectHomePortfolio(tattoos, piercings);
    assert.equal(selection.length, 9);
    assert.equal(new Set(selection.map((piece) => piece.src)).size, 9);
    assert.ok(selection.some((piece) => piece.alt.startsWith("Tattoo")));
    assert.ok(selection.some((piece) => piece.alt.startsWith("Piercing")));
  }
  assert.equal(selectHomePortfolio(tattoos.slice(0, 2), []).length, 2);
  assert.deepEqual(selectHomePortfolio([], []), []);
});
