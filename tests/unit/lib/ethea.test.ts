import { describe, it, expect } from "vite-plus/test";
import { CardStatus, CardCategory, CardType, JobType, ElementType } from "@/types";
import { CHARACTERS } from "@/lib/characters";
import { CHARACTER_CARDS } from "@/lib/character-cards";

describe("Ethea character", () => {
  it("Ethea exists in CHARACTERS", () => {
    const char = CHARACTERS.find((c) => c.id === "ethea");
    expect(char).toBeDefined();
    expect(char?.job).toBe(JobType.CONTROLLER);
    expect(char?.element).toBe(ElementType.VOID);
    expect(char?.rarity).toBe("★5");
  });

  it("Ethea has 4 starting cards and 4 hirameki cards", () => {
    const char = CHARACTERS.find((c) => c.id === "ethea");
    expect(char?.startingCards).toHaveLength(4);
    expect(char?.hiramekiCards).toHaveLength(4);
  });

  describe("starting cards", () => {
    const startingIds = [
      "ethea_starting_1",
      "ethea_starting_2",
      "ethea_starting_3",
      "ethea_starting_4",
    ];

    it.each(startingIds)("%s exists in CHARACTER_CARDS", (id) => {
      const card = CHARACTER_CARDS.find((c) => c.id === id);
      expect(card).toBeDefined();
      expect(card?.type).toBe(CardType.CHARACTER);
      expect(card?.isStartingCard).toBe(true);
    });

    it("automatic shot and emergency repair cards are basic", () => {
      const shot = CHARACTER_CARDS.find((c) => c.id === "ethea_starting_1");
      const repair1 = CHARACTER_CARDS.find((c) => c.id === "ethea_starting_2");
      const repair2 = CHARACTER_CARDS.find((c) => c.id === "ethea_starting_3");

      expect(shot?.category).toBe(CardCategory.ATTACK);
      expect(shot?.isBasicCard).toBe(true);
      expect(repair1?.category).toBe(CardCategory.SKILL);
      expect(repair1?.isBasicCard).toBe(true);
      expect(repair2?.category).toBe(CardCategory.SKILL);
      expect(repair2?.isBasicCard).toBe(true);
    });

    it("collection time card has six hirameki variations", () => {
      const card = CHARACTER_CARDS.find((c) => c.id === "ethea_starting_4");
      expect(card?.isBasicCard).toBe(false);
      expect(card?.hiramekiVariations).toHaveLength(6);
      expect(card?.hiramekiVariations.map((variation) => variation.level)).toEqual([0, 1, 2, 3, 4, 5]);
    });
  });

  describe("hirameki cards", () => {
    const hiramekiIds = [
      "ethea_hirameki_1",
      "ethea_hirameki_2",
      "ethea_hirameki_3",
      "ethea_hirameki_4",
    ];

    it.each(hiramekiIds)("%s exists in CHARACTER_CARDS", (id) => {
      const card = CHARACTER_CARDS.find((c) => c.id === id);
      expect(card).toBeDefined();
      expect(card?.type).toBe(CardType.CHARACTER);
    });

    it("inspection protocol is UNIQUE and INITIATION", () => {
      const card = CHARACTER_CARDS.find((c) => c.id === "ethea_hirameki_1");
      expect(card?.statuses).toContain(CardStatus.UNIQUE);
      expect(card?.statuses).toContain(CardStatus.INITIATION);
    });

    it("survival protocol has only Lv0", () => {
      const card = CHARACTER_CARDS.find((c) => c.id === "ethea_hirameki_4");
      expect(card?.statuses).toContain(CardStatus.UNIQUE);
      expect(card?.statuses).toContain(CardStatus.RETAIN);
      expect(card?.hiramekiVariations).toHaveLength(1);
      expect(card?.hiramekiVariations[0].level).toBe(0);
    });

    it("bracketed statuses are excluded from descriptions", () => {
      const charge = CHARACTER_CARDS.find((c) => c.id === "ethea_hirameki_2");
      const today = CHARACTER_CARDS.find((c) => c.id === "ethea_hirameki_3");

      expect(charge?.hiramekiVariations.find((v) => v.level === 4)?.description).not.toMatch(/消滅/);
      expect(charge?.hiramekiVariations.find((v) => v.level === 5)?.description).not.toMatch(/唯一/);
      expect(today?.hiramekiVariations.find((v) => v.level === 2)?.description).not.toMatch(/消滅3/);
      expect(today?.hiramekiVariations.find((v) => v.level === 5)?.description).not.toMatch(/保存/);
    });

    it("EXHAUST3 status is available", () => {
      expect(CardStatus.EXHAUST3).toBe("exhaust3");
    });
  });
});
