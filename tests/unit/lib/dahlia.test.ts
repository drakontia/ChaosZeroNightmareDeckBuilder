import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, it, expect } from "vite-plus/test";
import { CardCategory, CardStatus, CardType, ElementType, JobType } from "@/types";
import { CHARACTERS } from "@/lib/characters";
import { CHARACTER_CARDS } from "@/lib/character-cards";

describe("Dahlia character", () => {
  it("keeps status labels out of Dahlia card descriptions", () => {
    const character = CHARACTERS.find((candidate) => candidate.id === "dahlia");
    const cardIds = [...(character?.startingCards ?? []), ...(character?.hiramekiCards ?? [])];

    for (const id of cardIds) {
      const card = CHARACTER_CARDS.find((candidate) => candidate.id === id);
      for (const variation of card?.hiramekiVariations ?? []) {
        expect(variation.description).not.toMatch(/^\[(?:明暗|唯一|終極|粉砕|開戦|開幕|主導|保存)/);
      }
    }
  });

  it("dahlia exists in CHARACTERS", () => {
    const character = CHARACTERS.find((candidate) => candidate.id === "dahlia");

    expect(character).toBeDefined();
    expect(character?.job).toBe(JobType.HUNTER);
    expect(character?.element).toBe(ElementType.JUSTICE);
    expect(character?.rarity).toBe("★5");
  });

  it("dahlia has 4 starting cards and 4 hirameki cards", () => {
    const character = CHARACTERS.find((candidate) => candidate.id === "dahlia");

    expect(character?.startingCards).toHaveLength(4);
    expect(character?.hiramekiCards).toHaveLength(4);
  });

  it("resolves every Dahlia card image to an existing public asset", () => {
    const character = CHARACTERS.find((candidate) => candidate.id === "dahlia");
    const cardIds = [...(character?.startingCards ?? []), ...(character?.hiramekiCards ?? [])];

    expect(cardIds).toHaveLength(8);
    for (const id of cardIds) {
      const card = CHARACTER_CARDS.find((candidate) => candidate.id === id);
      expect(card?.imgUrl).toBeTruthy();
      expect(existsSync(join(process.cwd(), "public", card?.imgUrl ?? "")), id).toBe(true);
    }
  });

  describe("starting cards", () => {
    const startingIds = [
      "dahlia_starting_1",
      "dahlia_starting_2",
      "dahlia_starting_3",
      "dahlia_starting_4",
    ];

    it.each(startingIds)("%s exists in CHARACTER_CARDS", (id) => {
      const card = CHARACTER_CARDS.find((candidate) => candidate.id === id);

      expect(card).toBeDefined();
      expect(card?.type).toBe(CardType.CHARACTER);
      expect(card?.isStartingCard).toBe(true);
    });

    it("ブルームショット cards are basic ATTACK cards", () => {
      for (const id of ["dahlia_starting_1", "dahlia_starting_2"]) {
        const card = CHARACTER_CARDS.find((candidate) => candidate.id === id);

        expect(card?.category).toBe(CardCategory.ATTACK);
        expect(card?.isBasicCard).toBe(true);
        expect(card?.hiramekiVariations).toHaveLength(1);
      }
    });

    it("ペタルガード is a basic SKILL card", () => {
      const card = CHARACTER_CARDS.find((candidate) => candidate.id === "dahlia_starting_3");

      expect(card?.category).toBe(CardCategory.SKILL);
      expect(card?.isBasicCard).toBe(true);
    });

    it("ブルームチャージ is UPGRADE with PREMIERE and UNIQUE statuses and Lv1-Lv5 variations", () => {
      const card = CHARACTER_CARDS.find((candidate) => candidate.id === "dahlia_starting_4");

      expect(card?.category).toBe(CardCategory.UPGRADE);
      expect(card?.isBasicCard).toBe(false);
      expect(card?.statuses).not.toContain(CardStatus.INITIATION);
      expect(card?.statuses).toContain(CardStatus.PREMIERE);
      expect(card?.statuses).toContain(CardStatus.UNIQUE);
      expect(card?.hiramekiVariations).toHaveLength(6);

      for (let level = 0; level <= 5; level += 1) {
        expect(card?.hiramekiVariations.some((variation) => variation.level === level)).toBe(true);
      }
    });
  });

  describe("hirameki cards", () => {
    const hiramekiIds = [
      "dahlia_hirameki_1",
      "dahlia_hirameki_2",
      "dahlia_hirameki_3",
      "dahlia_hirameki_4",
    ];

    it.each(hiramekiIds)("%s exists in CHARACTER_CARDS", (id) => {
      const card = CHARACTER_CARDS.find((candidate) => candidate.id === id);

      expect(card).toBeDefined();
      expect(card?.type).toBe(CardType.CHARACTER);
      expect(card?.isStartingCard).toBeFalsy();
    });

    it("ブラストブーケ is ATTACK with PULVERIZE and 5 hirameki levels", () => {
      const card = CHARACTER_CARDS.find((candidate) => candidate.id === "dahlia_hirameki_1");

      expect(card?.category).toBe(CardCategory.ATTACK);
      expect(card?.statuses).toContain(CardStatus.PULVERIZE);
      expect(card?.hiramekiVariations).toHaveLength(6);
    });

    it("ブルームブースター is ATTACK and 5 hirameki levels", () => {
      const card = CHARACTER_CARDS.find((candidate) => candidate.id === "dahlia_hirameki_2");

      expect(card?.category).toBe(CardCategory.ATTACK);
      expect(card?.hiramekiVariations).toHaveLength(6);
    });

    it("ワイルドフラワー is UNIQUE SKILL and 5 hirameki levels", () => {
      const card = CHARACTER_CARDS.find((candidate) => candidate.id === "dahlia_hirameki_3");

      expect(card?.category).toBe(CardCategory.SKILL);
      expect(card?.statuses).toContain(CardStatus.UNIQUE);
      expect(card?.hiramekiVariations).toHaveLength(6);
      expect(
        card?.hiramekiVariations.map((variation) => variation.category ?? card.category),
      ).toEqual([
        CardCategory.SKILL,
        CardCategory.SKILL,
        CardCategory.UPGRADE,
        CardCategory.UPGRADE,
        CardCategory.UPGRADE,
        CardCategory.UPGRADE,
      ]);
    });

    it("プロミスVOW is ATTACK with PULVERIZE, BIND, and RETAIN and only Lv0", () => {
      const card = CHARACTER_CARDS.find((candidate) => candidate.id === "dahlia_hirameki_4");

      expect(card?.category).toBe(CardCategory.ATTACK);
      expect(card?.statuses).toContain(CardStatus.PULVERIZE);
      expect(card?.statuses).toContain(CardStatus.BIND);
      expect(card?.statuses).toContain(CardStatus.RETAIN);
      expect(card?.hiramekiVariations).toHaveLength(1);
      expect(card?.hiramekiVariations[0].level).toBe(0);
    });
  });
});
