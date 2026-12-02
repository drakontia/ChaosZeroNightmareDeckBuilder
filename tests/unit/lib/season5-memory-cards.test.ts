import { existsSync } from "node:fs";
import { join } from "node:path";

import { act } from "@testing-library/react";
import { describe, expect, it, beforeEach } from "vite-plus/test";

import { useDeckBuilderStore } from "@/hooks/useDeckBuilderStore";
import { CHARACTERS } from "@/lib/characters";
import { calculateFaintMemory } from "@/lib/calculateFaintMemory";
import { getCardInfo } from "@/lib/deck-utils";
import { decodeDeckShare, encodeDeckShare } from "@/lib/deck-share";
import {
  SEASON5_CARD_TRANSLATIONS,
  SEASON5_MEMORY_CARDS,
  SEASON5_SHARED_CARDS,
} from "@/lib/cards/season5-cards";
import jaCards from "@/messages/ja/cards.json";
import enCards from "@/messages/en/cards.json";
import zhCards from "@/messages/zh/cards.json";
import koCards from "@/messages/ko/cards.json";
import { CardCategory, CardStatus, CardType, type Deck, type DeckCard } from "@/types";

function toDeckCard(index: number): DeckCard {
  const card = SEASON5_MEMORY_CARDS[index];
  return {
    ...card,
    deckId: `memory-${index}`,
    selectedHiramekiLevel: 0,
    selectedMemoryLevel: 1,
    godHiramekiType: null,
    godHiramekiEffectId: null,
    selectedHiddenHiramekiId: null,
  };
}

function createDeck(card: DeckCard): Deck {
  return {
    character: CHARACTERS[0],
    equipment: {
      weapon: { item: null, refinement: null, godHammerEquipmentId: null },
      armor: { item: null, refinement: null, godHammerEquipmentId: null },
      pendant: { item: null, refinement: null, godHammerEquipmentId: null },
    },
    cards: [card],
    egoLevel: 0,
    hasPotential: false,
    createdAt: new Date("2026-01-01T00:00:00.000Z"),
    selectedMutationCoreId: null,
    removedCards: new Map(),
    copiedCards: new Map(),
    convertedCards: new Map(),
  };
}

describe("Season 5 shared and memory cards", () => {
  beforeEach(() => {
    act(() => useDeckBuilderStore.getState().reset());
  });

  it("registers ten ordinary shared cards", () => {
    expect(SEASON5_SHARED_CARDS).toHaveLength(10);
    expect(SEASON5_SHARED_CARDS.every((card) => card.type === CardType.SHARED)).toBe(true);
  });

  it("uses available season 5 artwork for each shared card and memory theme", () => {
    const cards = [...SEASON5_SHARED_CARDS, ...SEASON5_MEMORY_CARDS];
    const imagePaths = [
      ...new Set(
        cards
          .map((card) => card.imgUrl)
          .filter((imagePath): imagePath is string => Boolean(imagePath)),
      ),
    ];

    expect(cards.every((card) => Boolean(card.imgUrl))).toBe(true);
    expect(imagePaths).toHaveLength(21);
    for (const imagePath of imagePaths) {
      expect(imagePath).toMatch(/^\/images\/cards\/season5\//);
      expect(existsSync(join(process.cwd(), "public", imagePath.slice(1)))).toBe(true);
    }
  });

  it("keeps season 5 names and descriptions aligned across all locales", () => {
    const localeMessages = {
      ja: jaCards.cards,
      en: enCards.cards,
      zh: zhCards.cards,
      ko: koCards.cards,
    };

    for (const [locale, exportedCards] of Object.entries(SEASON5_CARD_TRANSLATIONS)) {
      const messages = localeMessages[locale as keyof typeof localeMessages];
      for (const [cardId, translation] of Object.entries(exportedCards)) {
        const message = Object.entries(messages).find(([id]) => id === cardId)?.[1];
        expect(message, `${locale}:${cardId}`).toBeDefined();
        if (
          !message ||
          typeof message !== "object" ||
          !("name" in message) ||
          !("descriptions" in message)
        ) {
          throw new Error(`Missing season 5 translation: ${locale}:${cardId}`);
        }
        expect(message.name).toBe(translation.name);
        expect(message.descriptions).toEqual(translation.descriptions);
      }
    }
  });

  it("registers 44 memory choices with four levels and the required status", () => {
    expect(SEASON5_MEMORY_CARDS).toHaveLength(44);
    expect(new Set(SEASON5_MEMORY_CARDS.map((card) => card.id)).size).toBe(44);

    for (const card of SEASON5_MEMORY_CARDS) {
      expect(card.type).toBe(CardType.SHARED);
      expect(card.category).toBe(CardCategory.UPGRADE);
      expect(card.isMemoryCard).toBe(true);
      expect(card.statuses).toEqual([CardStatus.MEMORY, CardStatus.PREMIERE]);
      expect(card.memoryLevelVariations?.map(({ level }) => level)).toEqual([1, 2, 3, 4]);
    }
  });

  it("includes the Promise memory card with all four effects and levels", () => {
    const promiseCards = SEASON5_MEMORY_CARDS.filter((card) =>
      card.id.startsWith("season5_memory_promise_"),
    );

    expect(promiseCards.map((card) => card.id)).toEqual([
      "season5_memory_promise_self_attack",
      "season5_memory_promise_self_damage",
      "season5_memory_promise_allied_attack",
      "season5_memory_promise_allied_damage",
    ]);

    const expectedAmounts = {
      self_attack: [7, 8, 9, 10],
      self_damage: [9, 11, 13, 15],
      allied_attack: [3, 4, 5, 6],
      allied_damage: [5, 6, 7, 8],
    } as const;

    for (const card of promiseCards) {
      const effectId = card.id.replace(
        "season5_memory_promise_",
        "",
      ) as keyof typeof expectedAmounts;
      expect(card.name).toBe("記憶：約束");
      expect(card.imgUrl).toBe("/images/cards/season5/memory_promise.png");
      expect(card.memoryLevelVariations).toHaveLength(4);
      for (const variation of card.memoryLevelVariations ?? []) {
        expect(variation.description).toContain(
          `${expectedAmounts[effectId][variation.level - 1]}%`,
        );
        expect(variation.description).toContain(
          "味方の正義属性攻撃カード会心ダメージ+15%(重複不可)",
        );
      }
    }
  });

  it("does not award Faint Memory points for a memory card", () => {
    expect(calculateFaintMemory(createDeck(toDeckCard(0)))).toBe(0);
  });

  it("uses the selected level's cost and description", () => {
    const card = { ...toDeckCard(0), selectedMemoryLevel: 4 as const };
    const info = getCardInfo(card);

    expect(info.cost).toBe(0);
    expect(info.description).toBe(card.memoryLevelVariations?.[3].description);
  });

  it("rejects a second memory card and copying an existing memory card", () => {
    const first = toDeckCard(0);
    const second = toDeckCard(1);
    act(() => {
      useDeckBuilderStore.getState().setCharacter(CHARACTERS[0]);
      useDeckBuilderStore.getState().addCard(first);
      useDeckBuilderStore.getState().addCard(second);
      useDeckBuilderStore.getState().copyCard(first.deckId);
    });

    const memoryCards =
      useDeckBuilderStore.getState().deck?.cards.filter((card) => card.isMemoryCard) ?? [];
    expect(memoryCards).toHaveLength(1);
  });

  it("rejects restoring a memory card when another is already active", () => {
    const first = toDeckCard(0);
    const second = toDeckCard(1);
    act(() => {
      useDeckBuilderStore.getState().setCharacter(CHARACTERS[0]);
      useDeckBuilderStore.getState().addCard(first);
      useDeckBuilderStore.getState().removeCard(first.deckId);
      useDeckBuilderStore.getState().addCard(second);
      useDeckBuilderStore.getState().restoreCard(first);
    });

    const memoryCards =
      useDeckBuilderStore.getState().deck?.cards.filter((card) => card.isMemoryCard) ?? [];
    expect(memoryCards).toHaveLength(1);
    expect(memoryCards[0].id).toBe(second.id);
  });

  it("rejects shared links containing multiple memory cards", () => {
    const deck = createDeck(toDeckCard(0));
    deck.cards.push(toDeckCard(1));

    expect(decodeDeckShare(encodeDeckShare(deck))).toBeNull();
  });

  it("preserves the selected memory level in a shared deck", () => {
    const card = { ...toDeckCard(0), selectedMemoryLevel: 4 as const };
    const decoded = decodeDeckShare(encodeDeckShare(createDeck(card)));

    expect(decoded?.cards[0].selectedMemoryLevel).toBe(4);
  });

  it("does not award Faint Memory points for removed or converted memory cards", () => {
    const card = toDeckCard(0);
    const removedDeck = createDeck(card);
    removedDeck.cards = [];
    removedDeck.removedCards.set(card.id, {
      count: 1,
      type: CardType.SHARED,
      isMemoryCard: true,
    });
    const convertedDeck = createDeck(card);
    convertedDeck.cards = [];
    convertedDeck.convertedCards.set(card.id, {
      convertedToId: "season5_frozen_revelation",
      originalType: CardType.SHARED,
      isMemoryCard: true,
    });

    expect(calculateFaintMemory(removedDeck)).toBe(0);
    expect(calculateFaintMemory(convertedDeck)).toBe(0);
  });
});
