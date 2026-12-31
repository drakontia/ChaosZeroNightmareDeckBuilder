import { describe, expect, it, vi } from "vite-plus/test";
import { render } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";

import { DeckDisplay } from "@/components/DeckDisplay";
import { CardCategory, CardType, type DeckCard } from "@/types";

const { sortDeckCards } = vi.hoisted(() => ({
  sortDeckCards: vi.fn((cards: DeckCard[]) => [...cards]),
}));

vi.mock("@/lib/deck-utils", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/deck-utils")>();
  return {
    ...actual,
    sortDeckCards,
  };
});

vi.mock("@/components/CardFrame", () => ({
  CardFrame: () => <div data-testid="card-frame" />,
}));

vi.mock("@/components/HiramekiControls", () => ({
  HiramekiControls: () => null,
}));

vi.mock("@/components/CardActionsMenu", () => ({
  CardActionsMenu: () => null,
}));

vi.mock("@/components/ui/card", () => ({
  Card: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

describe("DeckDisplay performance", () => {
  it("memoizes deck sorting while the card array is unchanged", () => {
    sortDeckCards.mockClear();
    const card: DeckCard = {
      id: "test-card",
      deckId: "deck-1",
      name: "Test Card",
      type: CardType.SHARED,
      category: CardCategory.ATTACK,
      statuses: [],
      hiramekiVariations: [
        {
          level: 0,
          cost: 1,
          description: "Test",
        },
      ],
      selectedHiramekiLevel: 0,
      godHiramekiType: null,
      godHiramekiEffectId: null,
      selectedHiddenHiramekiId: null,
      isBasicCard: false,
      isCopied: false,
    };
    const cards = [card];
    const handlers = {
      onRemoveCard: vi.fn(),
      onUndoCard: vi.fn(),
      onCopyCard: vi.fn(),
      onConvertCard: vi.fn(),
      onUpdateHirameki: vi.fn(),
      onSetGodHirameki: vi.fn(),
      onSetGodHiramekiEffect: vi.fn(),
      onSetHiddenHirameki: vi.fn(),
      onSetPersonaEngravings: vi.fn(),
      onUpdateSeasonLevel: vi.fn(),
      onUpdateSeasonStatuses: vi.fn(),
      onUpdateMemoryLevel: vi.fn(),
    };

    const renderWithIntl = (egoLevel: number) =>
      (
        <NextIntlClientProvider
          locale="en"
          messages={{
            category: { attack: "Attack" },
            cards: {
              "test-card": {
                name: "Test Card",
                descriptions: { 0: "Test" },
              },
            },
          }}
        >
          <DeckDisplay
            cards={cards}
            egoLevel={egoLevel}
            hasPotential={false}
            {...handlers}
          />
        </NextIntlClientProvider>
      );

    const view = render(renderWithIntl(0));
    view.rerender(renderWithIntl(1));

    expect(sortDeckCards).toHaveBeenCalledTimes(1);
  });
});
