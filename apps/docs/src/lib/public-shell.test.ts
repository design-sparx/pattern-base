import { describe, expect, it } from "vitest";

import { blocks, getBlocksByUseCase } from "@/data/blocks";
import { patterns } from "@/data/patterns";
import {
  getNavCategories,
  getNavUseCases,
  isBlocksPath,
  isHomePath,
  isPatternsPath,
  isScreensPath,
} from "@/lib/public-shell";

describe("public shell nav helpers", () => {
  it("builds nav categories with live counts and hrefs", () => {
    const cats = getNavCategories();

    expect(cats).toHaveLength(5);
    for (const cat of cats) {
      expect(cat.count).toBeGreaterThan(0);
      expect(cat.href).toBe(`/patterns/${cat.id}`);
      expect(cat.description.length).toBeGreaterThan(0);
    }
    const total = cats.reduce((sum, cat) => sum + cat.count, 0);
    expect(total).toBe(patterns.length);
    expect(cats[0]).toMatchObject({
      id: "prompt-actions",
      name: "Prompt Actions",
    });
  });

  it("isHomePath matches only the root", () => {
    expect(isHomePath("/")).toBe(true);
    expect(isHomePath("/patterns")).toBe(false);
    expect(isHomePath("/patterns/tuners/parameter-control")).toBe(false);
  });

  it("isPatternsPath matches any patterns route but not the root", () => {
    expect(isPatternsPath("/patterns")).toBe(true);
    expect(isPatternsPath("/patterns/tuners")).toBe(true);
    expect(isPatternsPath("/patterns/tuners/parameter-control")).toBe(true);
    expect(isPatternsPath("/")).toBe(false);
    expect(isPatternsPath("/about")).toBe(false);
  });

  it("builds nav use cases with live counts, hiding empty ones", () => {
    const useCases = getNavUseCases();

    expect(useCases.length).toBeGreaterThan(0);
    for (const useCase of useCases) {
      expect(useCase.count).toBe(getBlocksByUseCase(useCase.id).length);
      expect(useCase.count).toBeGreaterThan(0);
      expect(useCase.href).toBe(`/blocks/use-case/${useCase.id}`);
    }
    expect(useCases.reduce((sum, u) => sum + u.count, 0)).toBe(blocks.length);
  });

  it("isBlocksPath matches any blocks route", () => {
    expect(isBlocksPath("/blocks")).toBe(true);
    expect(isBlocksPath("/blocks/chat-composer")).toBe(true);
    expect(isBlocksPath("/blocks/use-case/agent")).toBe(true);
    expect(isBlocksPath("/patterns")).toBe(false);
  });

  it("isScreensPath matches any screens route", () => {
    expect(isScreensPath("/screens")).toBe(true);
    expect(isScreensPath("/screens/chat-assistant")).toBe(true);
    expect(isScreensPath("/blocks")).toBe(false);
    expect(isScreensPath("/screenshots")).toBe(false);
  });
});
