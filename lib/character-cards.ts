import { withOrganizedCardImage } from "@/lib/card-image-paths";
import { CznCard, CardType, CardCategory, CardStatus } from "@/types";

/**
 * Character Cards
 *
 * Note: Card names and descriptions are displayed using translations from messages/*.json files.
 * - Card name: t(`cards.${card.id}.name`)
 * - Card description: t(`cards.${card.id}.descriptions.${level}`)
 *
 * The name and description fields below serve as fallback values when translations are not available.
 */
export const CHARACTER_CARDS: CznCard[] = (
  [
    // TODO: エーテアのカード数値・カテゴリ・多言語訳は要確認。
    // Ethea
    {
      id: "ethea_starting_1",
      name: "自動射撃",
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/ethea_starting_1.png",
      hiramekiVariations: [{ level: 0, cost: 1, description: "防御依存ダメージ100%" }],
    },
    {
      id: "ethea_starting_2",
      name: "応急修理",
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/ethea_starting_2.png",
      hiramekiVariations: [{ level: 0, cost: 1, description: "治癒100%" }],
    },
    {
      id: "ethea_starting_3",
      name: "応急修理",
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/ethea_starting_3.png",
      hiramekiVariations: [{ level: 0, cost: 1, description: "治癒100%" }],
    },
    {
      id: "ethea_starting_4",
      name: "採集の時間ですよ",
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      isBasicCard: false,
      isStartingCard: true,
      imgUrl: "/images/cards/ethea_starting_4.png",
      hiramekiVariations: [
        { level: 0, cost: 1, description: "防御依存ダメージ100%\n山札にやんちゃモードを2枚生成\n連続：コスト1減少" },
        { level: 1, cost: 1, description: "防御依存ダメージ100%\n山札にやんちゃモードを3枚生成\n連続：コスト1減少" },
        { level: 2, cost: 1, description: "防御依存ダメージ100%\n山札にやんちゃモードを2枚生成\nそのカードコスト2減少\n連続：コスト1減少" },
        { level: 3, cost: 1, description: "防御依存ダメージ100%\nやんちゃモードを2枚生成\n連続：コスト1減少" },
        { level: 4, cost: 1, description: "防御依存ダメージ80% × 2\nごほうびシール状態なら、ダメージ量2倍、このカード1回さらに起動" },
        { level: 5, cost: 1, description: "防御依存ダメージ100%\nやんちゃモードを1枚生成\nそのカードコスト3増加\n連続：コスト1減少" },
      ],
    },
    {
      id: "ethea_hirameki_1",
      name: "検査プロトコル",
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [CardStatus.UNIQUE, CardStatus.INITIATION],
      isBasicCard: false,
      isStartingCard: false,
      imgUrl: "/images/cards/ethea_hirameki_1.png",
      hiramekiVariations: [
        { level: 0, cost: 0, description: "鑑別2ターン開始時、鑑別1\n自分の状態異常カード使用時、そのカードのコストに応じてアクションポイント1獲得（各ターン1回）", statuses: [CardStatus.UNIQUE, CardStatus.INITIATION] },
        { level: 1, cost: 0, description: "鑑別3\nターン開始時、鑑別1\n状態異常カード使用時、そのカードのコストに応じてアクションポイント1獲得（各ターン2回）", statuses: [CardStatus.UNIQUE, CardStatus.INITIATION] },
        { level: 2, cost: 0, description: "鑑別2\nターン開始時、鑑別1\n毎ターン、最初に使用する8枚の味方の状態異常または状態異常から変更されたカードのコスト1減少", statuses: [CardStatus.UNIQUE, CardStatus.INITIATION] },
        { level: 3, cost: 0, description: "鑑別2\n味方の攻撃カード使用時、山札にやんちゃモードを1枚生成（各ターン2回）", statuses: [CardStatus.UNIQUE, CardStatus.INITIATION] },
        { level: 4, cost: 0, description: "鑑別2\nターン開始時、鑑別1\nごほうびシール獲得時、味方の基本攻撃カードダメージ量+20%（最大10重複）", statuses: [CardStatus.UNIQUE, CardStatus.INITIATION] },
        { level: 5, cost: 0, description: "鑑別2\nターン開始時、鑑別1\n味方の結束カード重複時、1ターンの間、空虚属性戦闘員のダメージ量10%増加（最大4重複）", statuses: [CardStatus.UNIQUE, CardStatus.INITIATION] },
      ],
    },
    {
      id: "ethea_hirameki_2",
      name: "チャージタイム",
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      isBasicCard: false,
      isStartingCard: false,
      imgUrl: "/images/cards/ethea_hirameki_2.png",
      hiramekiVariations: [
        { level: 0, cost: 0, description: "ドロー2\nやんちゃモードを1枚生成" },
        { level: 1, cost: 0, description: "ドロー2\nやんちゃモードを1枚生成、そのカードに連携付与" },
        { level: 2, cost: 0, description: "スキルカードドロー2\n山札にやんちゃモードを1枚生成" },
        { level: 3, cost: 0, description: "鑑別3\n次の1回の鑑別効果発動時、ごほうびシール3（重複不可）" },
        { level: 4, cost: 0, description: "消滅\nドロー2\nカードを3枚まで破棄\n破棄した数に応じて抽出カートリッジを1枚生成", statuses: [CardStatus.EXHAUST] },
        { level: 5, cost: 4, description: "唯一\nドロー2\nアクションポイント2獲得\n抽出カートリッジ発動時、このカード発動時までコスト1減少", statuses: [CardStatus.UNIQUE] },
      ],
    },
    {
      id: "ethea_hirameki_3",
      name: "今日の当番は",
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      isBasicCard: false,
      isStartingCard: false,
      imgUrl: "/images/cards/ethea_hirameki_3.png",
      hiramekiVariations: [
        { level: 0, cost: 1, description: "手札のコストが最も高いカードのコストに応じて治癒100%\n連続：コスト1減少、自分のカードドロー1" },
        { level: 1, cost: 1, description: "手札のコストが最も高いカードのコストに応じて治癒150%\n連続：コスト1減少、自分のカードドロー2" },
        { level: 2, cost: 0, description: "消滅3\nすべての札置き場の状態異常カード5枚消滅", statuses: [CardStatus.EXHAUST3] },
        { level: 3, cost: 1, description: "すべての札置き場から状態異常カードを1枚まで選択\n手札に移動後、自分の抽出カートリッジに変更\n連続：コスト1減少" },
        { level: 4, cost: 0, description: "手札の最も高いコストの状態異常カード1枚消滅\nそのカードのコストに応じてごほうびシール2" },
        { level: 5, cost: 0, description: "保存\n手札から状態異常カードを2枚まで選択して自分の抽出カートリッジに変更\nそのカードの合計コストに応じて1ターンの間、空虚属性戦闘員のダメージ量10%増加（最大6重複）", statuses: [CardStatus.RETAIN] },
      ],
    },
    {
      id: "ethea_hirameki_4",
      name: "生存プロトコル",
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [CardStatus.UNIQUE, CardStatus.RETAIN],
      isBasicCard: false,
      isStartingCard: false,
      imgUrl: "/images/cards/ethea_hirameki_4.png",
      hiramekiVariations: [
        { level: 0, cost: 1, description: "シールド300%\n手札と山札からやんちゃモードを6枚まで起動", statuses: [CardStatus.UNIQUE, CardStatus.RETAIN] },
      ],
    },
    // TODO: 英語・中国語・韓国語のカード名と説明は仮訳のため要確認。
    // Dahlia
    {
      id: "dahlia_starting_1",
      name: "ブルームショット",
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/dahlia_starting_1.png",
      hiramekiVariations: [{ level: 0, cost: 1, description: "ダメージ100%" }],
    },
    {
      id: "dahlia_starting_2",
      name: "ブルームショット",
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/dahlia_starting_2.png",
      hiramekiVariations: [{ level: 0, cost: 1, description: "ダメージ100%" }],
    },
    {
      id: "dahlia_starting_3",
      name: "ペタルガード",
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/dahlia_starting_3.png",
      hiramekiVariations: [{ level: 0, cost: 1, description: "シールド100%" }],
    },
    {
      id: "dahlia_starting_4",
      name: "ブルームチャージ",
      type: CardType.CHARACTER,
      category: CardCategory.UPGRADE,
      statuses: [CardStatus.UNIQUE, CardStatus.PREMIERE],
      isBasicCard: false,
      isStartingCard: true,
      imgUrl: "/images/cards/dahlia_starting_4.png",
      hiramekiVariations: [
        { level: 0, cost: 0, description: "ブルームエナジーを除く自分のカード発動時、または味方が結束を重複した後、山札にブルームエナジーを1枚生成", statuses: [CardStatus.UNIQUE, CardStatus.PREMIERE] },
        { level: 1, cost: 0, description: "ブルームエナジー：高揚を除く自分のカード発動時、または味方が結束を重複した後、山札にブルームエナジー：高揚を1枚生成", statuses: [CardStatus.UNIQUE, CardStatus.PREMIERE] },
        { level: 2, cost: 0, description: "味方がブルームエナジー：高揚を除く結束を重複時、山札にブルームエナジー：高揚を1枚生成", statuses: [CardStatus.UNIQUE, CardStatus.PREMIERE] },
        { level: 3, cost: 0, description: "ブルームエナジー：追撃を除く攻撃カード発動時、山札にブルームエナジー：追撃を1枚生成、そのカードが粉砕カードの場合、代わりに2枚生成", statuses: [CardStatus.UNIQUE, CardStatus.PREMIERE] },
        { level: 4, cost: 0, description: "消費したアクションポイント数に応じて山札にブルームエナジー：満開を1枚生成", statuses: [CardStatus.UNIQUE, CardStatus.PREMIERE] },
        { level: 5, cost: 0, description: "ブルームエナジー：高揚を除く正義カード発動時、山札にブルームエナジー：高揚を2枚生成", statuses: [CardStatus.UNIQUE, CardStatus.PREMIERE] },
      ],
    },
    {
      id: "dahlia_hirameki_1",
      name: "ブラストブーケ",
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [CardStatus.PULVERIZE],
      imgUrl: "/images/cards/dahlia_hirameki_1.png",
      hiramekiVariations: [
        { level: 0, cost: 1, description: "ダメージ240%\n会心ダメージ+50%\n待望2", statuses: [CardStatus.PULVERIZE] },
        { level: 1, cost: 1, description: "ダメージ360%\n会心ダメージ+50%\n待望3", statuses: [CardStatus.PULVERIZE] },
        { level: 2, cost: 1, description: "ダメージ240%\n待望3\n純粋：会心ダメージ+50%、ヒット数1回追加", statuses: [CardStatus.PULVERIZE] },
        { level: 3, cost: 2, description: "ダメージ480%\n会心ダメージ+50%\n待望3\nシールド破壊：追加攻撃400%", statuses: [CardStatus.PULVERIZE] },
        { level: 4, cost: 2, description: "ダメージ360%\n会心ダメージ+50%\n待望2\n発動時までブルームエナジーカードダメージ量50%増加(最大3重複)", statuses: [CardStatus.PULVERIZE, CardStatus.CELESTIAL] },
        { level: 5, cost: 2, description: "敵全体にダメージ480%\n対象の数に応じてダメージ量10%減少\n待望1", statuses: [CardStatus.PULVERIZE] },
      ],
    },
    {
      id: "dahlia_hirameki_2",
      name: "ブルームブースター",
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/dahlia_hirameki_2.png",
      hiramekiVariations: [
        { level: 0, cost: 1, description: "敵全体にダメージ140%\nランデブー2" },
        { level: 1, cost: 1, description: "敵全体にダメージ210%\nランデブー2\n純粋：ランデブー1" },
        { level: 2, cost: 1, description: "敵全体にダメージ210%\n会心ダメージ+50%\nランデブー2" },
        { level: 3, cost: 2, description: "敵全体にダメージ280%\nヒットした対象数に応じてランデブー1", statuses: [CardStatus.PULVERIZE] },
        { level: 4, cost: 3, description: "敵全体にダメージ360%\nランデブー3\n効率：コスト1減少", statuses: [CardStatus.LEAD] },
        { level: 5, cost: 1, description: "敵全体にダメージ210%\nランデブー2\nこのターン味方が結束カードを重複した数に応じて基本ダメージ量+10%(最大200%)", statuses: [CardStatus.RETAIN] },
      ],
    },
    {
      id: "dahlia_hirameki_3",
      name: "ワイルドフラワー",
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [CardStatus.UNIQUE],
      imgUrl: "/images/cards/dahlia_hirameki_3.png",
      hiramekiVariations: [
        { level: 0, cost: 0, description: "次に発動する1枚のブルームエナジーカードの結束最大重複3増加、その数に応じて結束の重複増加", statuses: [CardStatus.UNIQUE] },
        { level: 1, cost: 0, description: "次に発動する1枚のブルームエナジーカードの結束最大重複5増加、その数に応じて結束の重複増加", statuses: [CardStatus.UNIQUE] },
        { level: 2, cost: 1, category: CardCategory.UPGRADE, description: "ブルームエナジーカードの結束が最大重複時、その数に応じて次に発動する1枚のプロミスカード基本ダメージ量+25%(最大10重複)", statuses: [CardStatus.UNIQUE, CardStatus.LEAD] },
        { level: 3, cost: 1, category: CardCategory.UPGRADE, description: "プロミスLUVの結束が最大重複時、次に発動する1枚のブルームエナジーカードの結束最大重複4増加、その数に応じて結束の重複増加", statuses: [CardStatus.UNIQUE, CardStatus.RETAIN] },
        { level: 4, cost: 1, category: CardCategory.UPGRADE, description: "プロミスカード発動時、次に発動する1枚のブルームエナジーカードダメージ量40%増加", statuses: [CardStatus.UNIQUE] },
        { level: 5, cost: 1, category: CardCategory.UPGRADE, description: "プロミスカード発動時、そのカードの結束重複数に応じて待望1(各ターン1回)", statuses: [CardStatus.UNIQUE] },
      ],
    },
    {
      id: "dahlia_hirameki_4",
      name: "プロミスVOW",
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [CardStatus.PULVERIZE, CardStatus.BIND, CardStatus.RETAIN],
      isBasicCard: true,
      imgUrl: "/images/cards/dahlia_hirameki_4.png",
      hiramekiVariations: [
        { level: 0, cost: 1, description: "追加攻撃300%\n結束の重複数に応じて基本ダメージ量+300%\n発動時までプロミスLUV ダメージ量30%増加", statuses: [CardStatus.PULVERIZE, CardStatus.BIND, CardStatus.RETAIN] },
      ],
    },
    {
      id: "blazebell_starting_1",
      name: "緋炎",
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/blazebell_starting_1.png",
      hiramekiVariations: [{ level: 0, cost: 1, description: "防御依存ダメージ100%" }],
    },
    {
      id: "blazebell_starting_2",
      name: "碧炎",
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [CardStatus.BIND],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/blazebell_starting_2.png",
      hiramekiVariations: [
        {
          level: 0,
          cost: 1,
          description: "治癒60%\nこのカード結束重複時、治癒60%",
        },
      ],
    },
    {
      id: "blazebell_starting_3",
      name: "碧炎",
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [CardStatus.BIND],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/blazebell_starting_3.png",
      hiramekiVariations: [
        {
          level: 0,
          cost: 1,
          description: "治癒60%\nこのカード結束重複時、治癒60%",
        },
      ],
    },
    {
      id: "blazebell_starting_4",
      name: "舞い散る炎",
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      isBasicCard: false,
      isStartingCard: true,
      imgUrl: "/images/cards/blazebell_starting_4.png",
      hiramekiVariations: [
        {
          level: 0,
          cost: 0,
          description: "アクションポイント1獲得\n純粋：ドロー1",
        },
        {
          level: 1,
          cost: 0,
          description: "アクションポイント1獲得\nドロー1",
          statuses: [CardStatus.UNIQUE, CardStatus.RETAIN],
        },
        {
          level: 2,
          cost: 0,
          description: "アクションポイント1獲得\n1ターンの間、味方の正義カードダメージ量40%増加",
        },
        {
          level: 3,
          cost: 0,
          description: "アクションポイント1獲得\n治癒150%\n純粋：ドロー1",
          statuses: [CardStatus.UNIQUE],
        },
        {
          level: 4,
          cost: 0,
          description: "アクションポイント1獲得\n1ターンの間、次に発動するカードのコスト1減少",
        },
        {
          level: 5,
          cost: 0,
          description: "アクションポイント1獲得\n碧炎を2枚生成",
        },
      ],
    },
    {
      id: "blazebell_hirameki_1",
      name: "炎の手招き",
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: false,
      isStartingCard: false,
      imgUrl: "/images/cards/blazebell_hirameki_1.png",
      hiramekiVariations: [
        { level: 0, cost: 1, description: "融解1\n防御依存ダメージ150%" },
        { level: 1, cost: 1, description: "融解1\n防御依存ダメージ250%" },
        { level: 2, cost: 1, description: "敵全体に融解1\n防御依存ダメージ200%" },
        { level: 3, cost: 1, description: "融解1\n防御依存ダメージ150%\n碧炎を1枚生成" },
        { level: 4, cost: 0, description: "融解1\n防御依存ダメージ100%" },
        {
          level: 5,
          cost: 1,
          description: "ターン開始時、HPが最も高い敵に融解1\n碧炎を1枚生成",
          category: CardCategory.UPGRADE,
          statuses: [CardStatus.UNIQUE, CardStatus.INITIATION],
        },
      ],
    },
    {
      id: "blazebell_hirameki_2",
      name: "フレイヤの祝福",
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      isBasicCard: false,
      isStartingCard: false,
      imgUrl: "/images/cards/blazebell_hirameki_2.png",
      hiramekiVariations: [
        { level: 0, cost: 1, description: "治癒150%\n連続：碧炎を2枚生成" },
        { level: 1, cost: 1, description: "治癒200%\n碧炎を2枚生成" },
        {
          level: 2,
          cost: 0,
          description: "治癒150%\n1ターンの間、味方の結束カードダメージ量・治癒量30%増加",
        },
        { level: 3, cost: 1, description: "治癒200%\n敵全体に融解1" },
        {
          level: 4,
          cost: 1,
          description:
            "治癒200%\n手札のカードから任意の枚数を選び破棄\n攻撃カードを1枚ドロー\nそのカードは1ターンの間、発動時までダメージ量+100%",
          statuses: [CardStatus.EXHAUST],
        },
        {
          level: 5,
          cost: 1,
          description: "治癒100%\n碧炎を3枚生成\n味方のストレス5減少",
          statuses: [CardStatus.UNIQUE],
        },
      ],
    },
    {
      id: "blazebell_hirameki_3",
      name: "共鳴する炎",
      type: CardType.CHARACTER,
      category: CardCategory.UPGRADE,
      statuses: [CardStatus.UNIQUE, CardStatus.INITIATION],
      isBasicCard: false,
      isStartingCard: false,
      imgUrl: "/images/cards/blazebell_hirameki_3.png",
      hiramekiVariations: [
        {
          level: 0,
          cost: 2,
          description: "碧炎を3枚生成\nターン開始時、碧炎を1枚生成",
        },
        {
          level: 1,
          cost: 3,
          description: "碧炎を3枚生成\n他の戦闘員が結束重複時、碧炎を1枚生成（各ターン4回）",
        },
        {
          level: 2,
          cost: 1,
          description: "碧炎を3枚生成\n2枚選択し、ドロー",
          statuses: [CardStatus.UNIQUE, CardStatus.EXHAUST],
        },
        {
          level: 3,
          cost: 1,
          description: "碧炎を3枚生成\nターン開始時、碧炎を1枚生成",
        },
        {
          level: 4,
          cost: 1,
          description:
            "碧炎を3枚生成\nターン開始時、1ターンの間、ランダムなカード1枚の発動時までコスト1減少",
        },
        {
          level: 5,
          cost: 2,
          description:
            "碧炎を2枚生成\nターン開始時、碧炎を2枚生成\n1ターンの間、次に発動する結束カードのコスト1減少",
        },
      ],
    },
    {
      id: "blazebell_hirameki_4",
      name: "炎の残影",
      type: CardType.CHARACTER,
      category: CardCategory.UPGRADE,
      statuses: [CardStatus.UNIQUE, CardStatus.RETAIN],
      isBasicCard: false,
      isStartingCard: false,
      imgUrl: "/images/cards/blazebell_hirameki_4.png",
      hiramekiVariations: [
        {
          level: 0,
          cost: 1,
          description:
            "1ターンの間、味方のダメージ量20%増加\n味方の正義カードダメージ量20%増加",
        },
      ],
    },
    {
      id: "rossweisse_starting_1",
      name: "剣撃",
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/rossweisse_starting_1.png", // TODO: ロスヴァイセのカード画像追加
      hiramekiVariations: [{ level: 0, cost: 1, description: "ダメージ100%" }],
    },
    {
      id: "rossweisse_starting_2",
      name: "剣撃",
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/rossweisse_starting_1.png", // TODO: ロスヴァイセのカード画像追加
      hiramekiVariations: [{ level: 0, cost: 1, description: "ダメージ100%" }],
    },
    {
      id: "rossweisse_starting_3",
      name: "立剣",
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/rossweisse_starting_3.png", // TODO: ロスヴァイセのカード画像追加
      hiramekiVariations: [{ level: 0, cost: 1, description: "シールド100%" }],
    },
    {
      id: "rossweisse_starting_4",
      name: "明滅の剣",
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [CardStatus.EQUILUX, CardStatus.UNIQUE],
      isBasicCard: false,
      isStartingCard: true,
      imgUrl: "/images/cards/rossweisse_starting_4.png", // TODO: ロスヴァイセのカード画像追加
      hiramekiVariations: [
        {
          level: 0,
          cost: 0,
          description: "ダメージ400%\n分裂時、片鱗：明、片鱗：暗に分裂",
          statuses: [CardStatus.EQUILUX, CardStatus.UNIQUE],
        },
        {
          level: 1,
          cost: 0,
          description: "ダメージ600%\n分裂時、片鱗：明(強化)、片鱗：暗(強化)に分裂",
          statuses: [CardStatus.EQUILUX, CardStatus.UNIQUE],
        },
        {
          level: 2,
          cost: 0,
          description: "ダメージ600%\n分裂時、片鱗：明(循環)、片鱗：暗(循環)に分裂",
          statuses: [CardStatus.EQUILUX, CardStatus.UNIQUE],
        },
        {
          level: 3,
          cost: 0,
          description: "ダメージ400%\nダメージ依存シールド20%\n分裂時、片鱗：明(守護)、片鱗：暗(守護)に分裂",
          statuses: [CardStatus.EQUILUX, CardStatus.UNIQUE],
        },
        {
          level: 4,
          cost: 0,
          description: "ダメージ600%\n分裂時、片鱗：明(閃撃)、片鱗：暗(閃撃)に分裂",
          statuses: [CardStatus.EQUILUX, CardStatus.UNIQUE],
        },
        {
          level: 5,
          cost: "X",
          description: "ダメージ400%\nXの分基本ダメージ量+120%\n分裂時、片鱗：明(無限)、片鱗：暗(無限)に分裂",
          statuses: [CardStatus.EQUILUX, CardStatus.UNIQUE, CardStatus.FINALE],
        },
      ],
    },
    {
      id: "rossweisse_hirameki_1",
      name: "剣の共鳴",
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      isBasicCard: false,
      isStartingCard: false,
      imgUrl: "/images/cards/rossweisse_hirameki_1.png", // TODO: ロスヴァイセのカード画像追加
      hiramekiVariations: [
        { level: 0, cost: 1, description: "剣穂を3枚生成" },
        { level: 1, cost: 1, description: "剣穂を3枚生成\nランダムな明・暗カード1枚の効果発動" },
        { level: 2, cost: 1, description: "剣穂を3枚生成\n自分のカードドロー1" },
        {
          level: 3,
          cost: 0,
          description: "手札のすべての明・暗カードに回収付与",
          statuses: [CardStatus.UNIQUE],
        },
        {
          level: 4,
          cost: 1,
          description: "剣穂を3枚生成\n次の明暗カード結合時、そのカードに粉砕付与",
        },
        {
          level: 5,
          cost: 1,
          description: "手札のすべての明・暗カードの効果発動",
          statuses: [CardStatus.UNIQUE],
        },
      ],
    },
    {
      id: "rossweisse_hirameki_2",
      name: "光の剣筋",
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: false,
      isStartingCard: false,
      imgUrl: "/images/cards/rossweisse_hirameki_2.png", // TODO: ロスヴァイセのカード画像追加
      hiramekiVariations: [
        {
          level: 0,
          cost: 1,
          description: "ダメージ200%\n手札のカードを1枚まで破棄、破棄したなら、ダメージ150%",
        },
        {
          level: 1,
          cost: 1,
          description: "ダメージ300%\n手札のカードを2枚まで破棄、その数×ダメージ200%",
        },
        {
          level: 2,
          cost: 0,
          description: "ダメージ200%\n破棄1、そのカードが明・暗カードなら、起動後、手札に移動",
        },
        {
          level: 3,
          cost: 1,
          description: "ダメージ300%\n手札のカードを1枚まで破棄\n次の明・暗カード2枚発動時まで、コスト2減少",
        },
        {
          level: 4,
          cost: 1,
          description: "ダメージ300%\nこのターン結束カード重複時、基本ダメージ量+50%(最大500%)",
          statuses: [CardStatus.UNIQUE],
        },
        {
          level: 5,
          cost: 1,
          description: "手札の正義カード数に応じて1ターンの間、自分のダメージ量15%増加(最大75%)",
          statuses: [CardStatus.UNIQUE],
        },
      ],
    },
    {
      id: "rossweisse_hirameki_3",
      name: "循環の刃",
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: false,
      isStartingCard: false,
      imgUrl: "/images/cards/rossweisse_hirameki_3.png", // TODO: ロスヴァイセのカード画像追加
      hiramekiVariations: [
        { level: 0, cost: 1, description: "ダメージ200%\n循環の烙印4" },
        { level: 1, cost: 1, description: "ダメージ300%\n循環の烙印6" },
        {
          level: 2,
          cost: 1,
          description: "ダメージ300%\n循環の烙印2\n純粋：剣穂を2枚生成\n※純粋：手札に他の属性カードがない場合、効果有効化",
        },
        {
          level: 3,
          cost: 1,
          description: "ダメージ200%\n循環の烙印4\n自分のカードドロー1、1ターンの間、そのカードコスト1減少",
        },
        {
          level: 4,
          cost: 1,
          description: "ダメージ300%\n手札の正義カード数に応じて循環の烙印1",
        },
        {
          level: 5,
          cost: 2,
          description: "ダメージ500%\n循環の烙印4\nこのカードでシールド破壊時、効果1回さらに発動(各ターン1回)",
          statuses: [CardStatus.PULVERIZE],
        },
      ],
    },
    {
      id: "rossweisse_hirameki_4",
      name: "キルケンの使徒",
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [CardStatus.UNIQUE, CardStatus.INITIATION],
      isBasicCard: false,
      isStartingCard: false,
      imgUrl: "/images/cards/rossweisse_hirameki_4.png", // TODO: ロスヴァイセのカード画像追加
      hiramekiVariations: [
        {
          level: 0,
          cost: 0,
          description: "ドロー2\nキルケンの加護1",
          statuses: [CardStatus.UNIQUE, CardStatus.INITIATION],
        },
      ],
    },
    // Anika's cards (temporary implementation)
    {
      id: "anika_starting_1",
      name: "ブラスタースイング",
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/anika_starting_1.png", // TODO: アニカ画像追加
      hiramekiVariations: [{ level: 0, cost: 1, description: "ダメージ100%" }],
    },
    {
      id: "anika_starting_2",
      name: "ブラスタースイング",
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/anika_starting_1.png", // TODO: アニカ画像追加
      hiramekiVariations: [{ level: 0, cost: 1, description: "ダメージ100%" }],
    },
    {
      id: "anika_starting_3",
      name: "ポジションホールド",
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/anika_starting_3.png", // TODO: アニカ画像追加
      hiramekiVariations: [{ level: 0, cost: 1, description: "シールド100%" }],
    },
    {
      id: "anika_starting_4",
      name: "イグニッションスラッシュ",
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [CardStatus.LEAD],
      isBasicCard: false,
      isStartingCard: true,
      imgUrl: "/images/cards/anika_starting_4.png", // TODO: アニカ画像追加
      hiramekiVariations: [
        { level: 0, cost: 2, description: "ダメージ400%\n強靱度ダメージ2\n効率：アクションポイント1獲得", statuses: [CardStatus.LEAD] },
        {
          level: 1,
          cost: 2,
          description: "ダメージ550%\n強靱度ダメージ2\n効率：アクションポイント1獲得",
          statuses: [CardStatus.LEAD, CardStatus.WEAKNESS_ATTACK],
        },
        {
          level: 2,
          cost: 2,
          description: "ダメージ450%\n強靱度ダメージ2\n大破：アクションポイント2獲得",
          statuses: [CardStatus.LEAD],
        },
        {
          level: 3,
          cost: 3,
          description: "ダメージ500%\n強靱度ダメージ2\nすべての主導カード数に応じてダメージ量+80%",
          statuses: [CardStatus.LEAD],
        },
        {
          level: 4,
          cost: 2,
          description: "ダメージ400%\nアクションポイント1獲得\n効率：コスト2以上のカードドロー1、そのカード1ターンの間、保存",
          statuses: [CardStatus.LEAD, CardStatus.RETAIN],
        },
        {
          level: 5,
          cost: 1,
          description: "基本攻撃カード発動時、対象に挟み撃ち100%\n強靱度ダメージ1",
          statuses: [CardStatus.UNIQUE, CardStatus.INITIATION],
        },
      ],
    },
    {
      id: "anika_hirameki_1",
      name: "ショックガン",
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [CardStatus.BULLET, CardStatus.LEAD],
      isBasicCard: false,
      isStartingCard: false,
      imgUrl: "/images/cards/anika_hirameki_1.png", // TODO: アニカ画像追加
      hiramekiVariations: [
        { level: 0, cost: 1, description: "ダメージ150%\nショックウェーブ1\n効率：強靱度ダメージ1", statuses: [CardStatus.BULLET, CardStatus.LEAD] },
        { level: 1, cost: 1, description: "ダメージ220%\nショックウェーブ1\n効率：強靱度ダメージ2", statuses: [CardStatus.BULLET, CardStatus.LEAD] },
        { level: 2, cost: 2, description: "敵全体にダメージ200%\nショックウェーブ1\n効率：強靱度ダメージ1", statuses: [CardStatus.BULLET, CardStatus.LEAD] },
        { level: 3, cost: 1, description: "ダメージ150%\nショックウェーブ1\n強靱度ダメージ2", statuses: [CardStatus.BULLET, CardStatus.COMBO] },
        { level: 4, cost: 2, description: "ショックウェーブ3", statuses: [CardStatus.LEAD, CardStatus.EXHAUST] },
        { level: 5, cost: 1, description: "ダメージ200%\n効率：手札にあるすべての弾丸カードがそれぞれ50%の確率で1ターンの間、発動時までコスト1減少", statuses: [CardStatus.BULLET, CardStatus.LEAD] },
      ],
    },
    {
      id: "anika_hirameki_2",
      name: "リロード",
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [CardStatus.FINALE],
      isBasicCard: false,
      isStartingCard: false,
      imgUrl: "/images/cards/anika_hirameki_2.png", // TODO: アニカ画像追加
      hiramekiVariations: [
        { level: 0, cost: 0, description: "次のターン開始時、主導カードドロー2", statuses: [CardStatus.FINALE] },
        { level: 1, cost: 0, description: "次のターン開始時、自分の主導カードドロー2\nそのカード1ターンの間、発動時までコスト1減少", statuses: [CardStatus.FINALE] },
        { level: 2, cost: 1, description: "ターン終了時、手札の主導カード1枚につき次のターン、主導カードドロー", statuses: [CardStatus.FINALE] },
        { level: 3, cost: 0, description: "次のターン開始時、主導カードドロー1\n大破時、手札に移動", statuses: [CardStatus.FINALE] },
        { level: 4, cost: 0, description: "次のターン開始時、自分のカードドロー5\n1ターンの間、手札封鎖", statuses: [CardStatus.FINALE] },
        { level: 5, cost: 0, description: "次のターン開始時、自分のカードドロー5\n1ターンの間、手札封鎖", statuses: [CardStatus.FINALE] },
      ],
    },
    {
      id: "anika_hirameki_3",
      name: "ウォーミングアップ",
      type: CardType.CHARACTER,
      category: CardCategory.UPGRADE,
      statuses: [CardStatus.LEAD, CardStatus.RETAIN],
      isBasicCard: false,
      isStartingCard: false,
      imgUrl: "/images/cards/anika_hirameki_3.png", // TODO: アニカ画像追加
      hiramekiVariations: [
        { level: 0, cost: 1, description: "1ターンの間、次に発動する自分のカードコスト1減少\n効率：自分の主導攻撃カードドロー1", statuses: [CardStatus.LEAD, CardStatus.RETAIN] },
        { level: 1, cost: 1, description: "1ターンの間、次に発動する自分のカードコスト2減少\n効率：自分の主導攻撃カードドロー1", statuses: [CardStatus.LEAD, CardStatus.RETAIN] },
        { level: 2, cost: 1, description: "1ターンの間、次に発動する自分の基本コスト2以上の攻撃カードダメージ量50%増加\n効率：効果2倍適用", statuses: [CardStatus.LEAD, CardStatus.RETAIN] },
        { level: 3, cost: 1, description: "1ターンの間、次に発動する自分のカードコスト1減少\n保存：自分の主導カードドロー1", statuses: [CardStatus.LEAD, CardStatus.RETAIN] },
        { level: 4, cost: 2, description: "手札の自分の攻撃カード数に応じて攻撃カードダメージ量25%増加\n効率：手札の自分の攻撃カード1ターンの間、コスト1減少", statuses: [CardStatus.LEAD, CardStatus.RETAIN] },
        { level: 5, cost: 1, description: "味方がそれぞれ1ターンの間、次に発動する主導カードコスト1減少", statuses: [CardStatus.UNIQUE, CardStatus.LEAD] },
      ],
    },
    {
      id: "anika_hirameki_4",
      name: "ランページトリガー",
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [CardStatus.WEAKNESS_ATTACK],
      isBasicCard: true,
      isStartingCard: false,
      imgUrl: "/images/cards/anika_hirameki_4.png", // TODO: アニカ画像追加
      hiramekiVariations: [{ level: 0, cost: 2, description: "ダメージ100%×4\n破壊：ダメージ量+100%", statuses: [CardStatus.WEAKNESS_ATTACK] }],
    },
    // Olga's starting cards (temporary implementation)
    {
      id: "olga_starting_1",
      name: "引き斬り",
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/olga_starting_1.png",
      hiramekiVariations: [{ level: 0, cost: 1, description: "ダメージ100%" }],
    },
    {
      id: "olga_starting_2",
      name: "引き斬り",
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/olga_starting_1.png",
      hiramekiVariations: [{ level: 0, cost: 1, description: "ダメージ100%" }],
    },
    {
      id: "olga_starting_3",
      name: "渇きの解消",
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/olga_starting_3.png",
      hiramekiVariations: [{ level: 0, cost: 1, description: "治癒100%" }],
    },
    {
      id: "olga_starting_4",
      name: "断絶の裂け目",
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: false,
      isStartingCard: true,
      imgUrl: "/images/cards/olga_starting_4.png",
      hiramekiVariations: [
        // TODO: 亀裂を表す専用CardStatusと正確な効果値を確認
        { level: 0, cost: 1, description: "ダメージ80%\n亀裂2\n自分の亀裂発動" },
        { level: 1, cost: 1, description: "ダメージ140%\n亀裂3\n自分の亀裂発動" },
        { level: 2, cost: 1, description: "ダメージ80%\n亀裂2\n味方の亀裂発動" },
        { level: 3, cost: 1, description: "ダメージ80%\n亀裂2\n自分の亀裂2回発動" },
        {
          level: 4,
          cost: 1,
          description: "ダメージ100%\n亀裂1\n対象のデバフ種類数に応じて亀裂1(最大3)\n自分の亀裂発動",
        },
        {
          level: 5,
          cost: 1,
          description: "ダメージ100%\n亀裂2\n自分の亀裂発動\nターン終了時、亀裂1追加(最大3)",
        },
      ],
    },
    // Olga's hirameki cards (temporary implementation)
    {
      id: "olga_hirameki_1",
      name: "飛散した欲望",
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/olga_hirameki_1.png",
      hiramekiVariations: [
        // TODO: 苦痛・灼熱を表す専用CardStatusと正確な効果値を確認
        { level: 0, cost: 1, description: "ダメージ80%\n苦痛4\n自分の苦痛発動" },
        { level: 1, cost: 1, description: "ダメージ140%\n苦痛6\n自分の苦痛発動" },
        { level: 2, cost: 1, description: "ダメージ80%\n苦痛5\n味方の苦痛発動" },
        { level: 3, cost: 1, description: "ダメージ80%\n苦痛5\n自分の苦痛2回発動" },
        {
          level: 4,
          cost: 1,
          description: "ダメージ80%\n苦痛4\n灼熱3\n自分の苦痛発動\n味方の灼熱発動",
        },
        {
          level: 5,
          cost: 1,
          description: "ダメージ100%\n苦痛4\n自分の苦痛発動\nターン終了時、苦痛1追加(最大4)",
        },
      ],
    },
    {
      id: "olga_hirameki_2",
      name: "分裂と修復",
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/olga_hirameki_2.png",
      hiramekiVariations: [
        // TODO: 苦痛・亀裂の烙印を表す専用CardStatusを確認
        { level: 0, cost: 1, description: "苦痛の烙印1\nHPが最も高い敵に苦痛4" },
        { level: 1, cost: 0, description: "苦痛の烙印1\nHPが最も高い敵に苦痛4" },
        { level: 2, cost: 0, description: "亀裂の烙印1\nHPが最も高い敵に亀裂2" },
        {
          level: 3,
          cost: 0,
          description: "亀裂の烙印2\n苦痛の烙印2\nHPが最も高い敵に亀裂3、苦痛6",
          statuses: [CardStatus.EXHAUST],
        },
        {
          level: 4,
          cost: 0,
          description: "断絶の裂け目を1枚手札に移動、\n回収付与",
          statuses: [CardStatus.UNIQUE],
        },
        {
          level: 5,
          cost: 2,
          description: "亀裂の烙印2\n苦痛の烙印2\nターン開始時、\n亀裂の烙印1\nまたは\n苦痛の烙印1",
          statuses: [CardStatus.UNIQUE, CardStatus.INITIATION, CardStatus.LEAD],
          category: CardCategory.UPGRADE,
        },
      ],
    },
    {
      id: "olga_hirameki_3",
      name: "終わりなき渇望",
      type: CardType.CHARACTER,
      category: CardCategory.UPGRADE,
      statuses: [CardStatus.UNIQUE],
      imgUrl: "/images/cards/olga_hirameki_3.png",
      hiramekiVariations: [
        { level: 0, cost: 1, description: "ターゲティングカードで亀裂または苦痛発動時、対象に亀裂2\n苦痛3（各ターン3回）" },
        { level: 1, cost: 0, description: "ターゲティングカードで亀裂または苦痛発動時、対象に亀裂2\n苦痛3（各ターン3回）", statuses: [CardStatus.UNIQUE, CardStatus.INITIATION] },
        { level: 2, cost: 1, description: "ターゲティングカードで亀裂または苦痛発動時、対象に亀裂2\n苦痛3（各ターン4回）" },
        { level: 3, cost: 1, description: "ターゲティングカードで亀裂または苦痛付与時、対象に亀裂1\n苦痛2（各ターン7回）" },
        { level: 4, cost: 1, description: "ターン開始時、敵全体に灼熱3\nターン終了時、敵全体の灼熱排除、\nその数に応じてHPが最も高い敵に亀裂付与（最大7）" },
        { level: 5, cost: 1, description: "能力でデバフ付与時、1ターンの間、ダメージ量1%増加（最大30%）" },
      ],
    },
    {
      id: "olga_hirameki_4",
      name: "処断の宣告",
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [CardStatus.UNIQUE, CardStatus.RAPACITY],
      imgUrl: "/images/cards/olga_hirameki_4.png",
      hiramekiVariations: [
        {
          level: 0,
          cost: 1,
          description: "破片化2\nダメージ200%\n亀裂2\n苦痛4\nこのカード発動時、処断の執行に変更",
        },
      ],
    },
    // Hilde's starting cards (temporary implementation)
    {
      id: "hilde_starting_1",
      name: "マルチショット",
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/hilde_starting_1.png",
      hiramekiVariations: [{ level: 0, cost: 1, description: "敵全体にダメージ60%" }],
    },
    {
      id: "hilde_starting_2",
      name: "マルチショット",
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/hilde_starting_1.png",
      hiramekiVariations: [{ level: 0, cost: 1, description: "敵全体にダメージ60%" }],
    },
    {
      id: "hilde_starting_3",
      name: "ボウガード",
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/hilde_starting_3.png",
      hiramekiVariations: [{ level: 0, cost: 1, description: "シールド100%" }],
    },
    {
      id: "hilde_starting_4",
      name: "クイバーロード",
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [CardStatus.LEAD],
      isBasicCard: false,
      isStartingCard: true,
      imgUrl: "/images/cards/hilde_starting_4.png",
      hiramekiVariations: [
        // TODO: Lv0/Lv1/Lv4/Lv5の正確な効果文とコストを確認
        { level: 0, cost: 1, description: "山札にホーミングアローを3枚生成" },
        {
          level: 1,
          cost: 1,
          description: "山札にホーミングアローを4枚生成、\nそのカードのうち1枚ドロー",
        },
        { level: 2, cost: 1, description: "山札にホーミングアロー(亀裂)を3枚生成" },
        { level: 3, cost: 1, description: "山札にホーミングアロー(特大)を1枚生成" },
        {
          level: 4,
          cost: 1,
          category: CardCategory.UPGRADE,
          description:
            "山札にホーミングアローを2枚生成\n敵を倒した時、山札にホーミングアローを2枚生成(各ターン5回)",
          statuses: [CardStatus.UNIQUE, CardStatus.LEAD],
        },
        {
          level: 5,
          cost: 1,
          category: CardCategory.UPGRADE,
          description:
            "ターン開始時、山札にホーミングアローを3枚生成\nホーミングアローがターンドロー対象にならない",
          statuses: [CardStatus.UNIQUE, CardStatus.INITIATION],
        },
      ],
    },
    // Hilde's hirameki cards (temporary implementation)
    {
      id: "hilde_hirameki_1",
      name: "プラズマレイン",
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/hilde_hirameki_1.png",
      hiramekiVariations: [
        // TODO: 画像から再確認して効果文・コストを確定
        { level: 0, cost: 1, description: "敵全体にダメージ60%、イオン化2" },
        {
          level: 1,
          cost: 1,
          description: "敵全体にダメージ100%、イオン化2\n感応：ランダムな敵にイオン化2",
          statuses: [CardStatus.LEAD],
        },
        {
          level: 2,
          cost: 1,
          category: CardCategory.SKILL,
          description: "敵全体にイオン化3\nドロー1",
          statuses: [CardStatus.LEAD],
        },
        {
          level: 3,
          cost: 1,
          description: "敵全体にダメージ100%、イオン化3\n撃破：敵全体に亀裂3(最大1回)",
        },
        {
          level: 4,
          cost: 3,
          description: "敵全体に貫通ダメージ180%、イオン化3",
          statuses: [CardStatus.IGNITION],
        },
        {
          level: 5,
          cost: 1,
          description: "敵全体にダメージ120%\n自分の攻撃カードドロー1\n連続：コスト1減少",
        },
      ],
    },
    {
      id: "hilde_hirameki_2",
      name: "ドロー&リリース",
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/hilde_hirameki_2.png",
      hiramekiVariations: [
        // TODO: 画像から再確認して効果文・コストを確定
        {
          level: 0,
          cost: 1,
          description: "自分の攻撃カードドロー2\n1ターンの間、使用時までそのカードのダメージ量+50%",
        },
        {
          level: 1,
          cost: 1,
          description: "自分の攻撃カードドロー2\n1ターンの間、使用時までそのカードのダメージ量+80%",
          statuses: [CardStatus.LEAD],
        },
        {
          level: 2,
          cost: 1,
          description: "ドロー2\n次の3回の自分の追加攻撃時、敵全体に亀裂1",
          statuses: [CardStatus.LEAD],
        },
        {
          level: 3,
          cost: 0,
          description: "手札のすべてのカードを山札に移動、その数に応じてドロー",
        },
        {
          level: 4,
          cost: 1,
          description: "主導カードドロー2\n1ターンの間、使用時までそのカードのコスト1減少",
        },
        {
          level: 5,
          cost: 2,
          description:
            "このターン能力でドローしたカード数に応じて次の自分の攻撃カードダメージ量30%増加(最大300%)",
        },
      ],
    },
    {
      id: "hilde_hirameki_3",
      name: "ビッグゲームレンジャー",
      type: CardType.CHARACTER,
      category: CardCategory.UPGRADE,
      statuses: [CardStatus.UNIQUE, CardStatus.LEAD],
      imgUrl: "/images/cards/hilde_hirameki_3.png",
      hiramekiVariations: [
        // TODO: 画像から再確認して効果文・コストを確定
        { level: 0, cost: 1, description: "ヒット時、一点照準2" },
        { level: 1, cost: 1, description: "ヒット時、一点照準3" },
        {
          level: 2,
          cost: 0,
          description: "ドロー2\nヒット時、一点照準2",
          statuses: [CardStatus.UNIQUE, CardStatus.INITIATION],
        },
        { level: 3, cost: 1, description: "ヒット時、一点照準2\n感応効果発動時、一点照準2" },
        { level: 4, cost: 1, description: "能力でデバフ付与時、一点照準5" },
        { level: 5, cost: 1, description: "ターン開始時、一点照準30\n自分の攻撃カード使用不可" },
      ],
    },
    {
      id: "hilde_hirameki_4",
      name: "ボルテックスアロー",
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [CardStatus.UNIQUE],
      imgUrl: "/images/cards/hilde_hirameki_4.png",
      hiramekiVariations: [
        {
          level: 0,
          cost: 1,
          description:
            "ドロー3\n敵全体にダメージ120%\nこのターン能力でドローした攻撃カード数に応じてダメージ量+60%(最大8枚)",
          statuses: [CardStatus.UNIQUE],
        },
      ],
    },
    // Fei's starting cards
    {
      id: "fei_starting_1",
      name: "蒼炎",
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/fei_starting_1.png", // TODO: フェイ画像差し替え
      hiramekiVariations: [{ level: 0, cost: 1, description: "ダメージ100%" }],
    },
    {
      id: "fei_starting_2",
      name: "蒼炎",
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/fei_starting_1.png", // TODO: フェイ画像差し替え
      hiramekiVariations: [{ level: 0, cost: 1, description: "ダメージ100%" }],
    },
    {
      id: "fei_starting_3",
      name: "憂愁",
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/fei_starting_3.png", // TODO: フェイ画像差し替え
      hiramekiVariations: [{ level: 0, cost: 1, description: "シールド100%" }],
    },
    {
      id: "fei_starting_4",
      name: "退魔の形勢",
      type: CardType.CHARACTER,
      category: CardCategory.UPGRADE,
      statuses: [CardStatus.INITIATION, CardStatus.UNIQUE],
      isBasicCard: false,
      isStartingCard: true,
      imgUrl: "/images/cards/fei_starting_4.png", // TODO: フェイ画像差し替え
      hiramekiVariations: [
        { level: 0, cost: 1, description: "能力でドロー時、降臨1\n山札に炎舞曲を8枚生成" },
        {
          level: 1,
          cost: 1,
          description: "能力でドロー時、降臨1\n山札に炎舞曲を8枚生成\nそのカードのダメージ量+50%",
        },
        {
          level: 2,
          cost: 1,
          description:
            "能力でドロー時、降臨1\n山札に炎舞曲を8枚生成\nターン開始時、炎舞曲を1枚ドロー",
        },
        { level: 3, cost: 0, description: "能力でドロー時、降臨1\n山札に炎舞曲を8枚生成\nドロー2" },
        {
          level: 4,
          cost: 1,
          description:
            "能力でドロー時、降臨1\n山札に炎舞曲を7枚生成\n炎舞発動時、対象に追加攻撃100%",
        }, // TODO: Lv4効果文は画像判読が不十分
        { level: 5, cost: 1, description: "能力でドロー時、降臨1\n山札に炎舞曲：天を6枚生成" },
      ],
    },
    // Fei's hirameki cards
    {
      id: "fei_hirameki_1",
      name: "独舞",
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/fei_hirameki_1.png", // TODO: フェイ画像差し替え
      hiramekiVariations: [
        {
          level: 0,
          cost: 0,
          description: "ドロー2\nドローしたカードのうち、コストが1以上のカードすべて破棄",
        },
        {
          level: 1,
          cost: 0,
          description: "ドロー3\nドローしたカードのうち、コストが1以上のカードすべて破棄",
        },
        { level: 2, cost: 0, description: "コストが0の自分のカードドロー2" },
        { level: 3, cost: 1, description: "対象に山札の炎舞曲を3枚発動\n発動数に応じて降臨2" },
        {
          level: 4,
          cost: 0,
          description: "ドロー1\nコストが2以下の自分のカードドロー時、そのカードを発動してドロー2",
        },
        {
          level: 5,
          cost: 0,
          description: "コストがXのカードドロー1\nそのカードのXを使用時までX+1として適用",
        }, // TODO: Lv5効果文は画像判読が不十分
      ],
    },
    {
      id: "fei_hirameki_2",
      name: "常夜の雨",
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/fei_hirameki_2.png", // TODO: フェイ画像差し替え
      hiramekiVariations: [
        { level: 0, cost: 0, description: "炎舞1\n連続：炎舞曲を1枚ドロー" },
        { level: 1, cost: 0, description: "炎舞1\n連続：炎舞曲を2枚ドロー" },
        { level: 2, cost: 0, description: "炎舞2\n連続：次の2回の炎舞発動時、炎舞2" },
        { level: 3, cost: 1, description: "墓地の炎舞曲数に応じて炎舞1" },
        { level: 4, cost: 0, description: "炎舞2\nターン開始時、手札に移動" },
        { level: 5, cost: 0, description: "炎舞1\n連続：次のXをX+2として適用" },
      ],
    },
    {
      id: "fei_hirameki_3",
      name: "魂焔舞",
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/fei_hirameki_3.png", // TODO: フェイ画像差し替え
      hiramekiVariations: [
        { level: 0, cost: "X", description: "ダメージ100%×X+1。ドローX" },
        { level: 1, cost: "X", description: "ダメージ150%×X+1。ドローX" },
        {
          level: 2,
          cost: "X",
          description: "ダメージ100%×X+1。ヒット数に応じて対象に墓地の炎舞曲を発動",
          statuses: [CardStatus.UNIQUE],
        }, // TODO: 要確認
        {
          level: 3,
          cost: "X",
          description:
            "ダメージ150%×X+1\nヒット数に応じて次の落九天のダメージ量50%増加（最大500%）",
        },
        {
          level: 4,
          cost: "X",
          category: CardCategory.SKILL,
          description: "ドローX\n炎舞X × 2\n降臨X",
        },
        {
          level: 5,
          cost: 2,
          category: CardCategory.UPGRADE,
          description: "炎舞のヒット数1回追加",
          statuses: [CardStatus.UNIQUE],
        },
      ],
    },
    {
      id: "fei_hirameki_4",
      name: "炎舞舞曲",
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [CardStatus.EXHAUST, CardStatus.UNIQUE],
      imgUrl: "/images/cards/fei_hirameki_4.png", // TODO: フェイ画像差し替え
      hiramekiVariations: [
        {
          level: 0,
          cost: 0,
          category: CardCategory.SKILL,
          description: "このターン獲得した降臨数に応じて、炎舞曲を手札に移動",
        },
      ],
    },
    // Tenebria's starting cards (temporary implementation)
    {
      id: "tenebria_starting_1",
      name: "サウンドチェック",
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/tenebria_starting_1.png",
      hiramekiVariations: [{ level: 0, cost: 1, description: "ダメージ100%" }],
    },
    {
      id: "tenebria_starting_2",
      name: "サウンドチェック",
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/tenebria_starting_1.png",
      hiramekiVariations: [{ level: 0, cost: 1, description: "ダメージ100%" }],
    },
    {
      id: "tenebria_starting_3",
      name: "ファンサービス",
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/tenebria_starting_3.png",
      hiramekiVariations: [{ level: 0, cost: 1, description: "治癒100%" }],
    },
    {
      id: "tenebria_starting_4",
      name: "ミュージックスタート",
      type: CardType.CHARACTER,
      category: CardCategory.UPGRADE,
      statuses: [CardStatus.UNIQUE, CardStatus.PREMIERE],
      isBasicCard: false,
      isStartingCard: true,
      imgUrl: "/images/cards/tenebria_starting_4.png",
      hiramekiVariations: [
        {
          level: 0,
          cost: 0,
          description:
            "すべての基本攻撃カード消滅、山札に味方のリズムを2枚ずつ生成、自分のリズムカードに迅速付与",
          statuses: [CardStatus.UNIQUE, CardStatus.PREMIERE],
        }, // TODO: 要確認
        {
          level: 1,
          cost: 0,
          description:
            "すべての基本攻撃カード消滅、山札に味方のリズム：クレッシェンドを2枚ずつ生成、自分のリズムカードに迅速付与",
          statuses: [CardStatus.UNIQUE, CardStatus.PREMIERE],
        }, // TODO: 要確認
        {
          level: 2,
          cost: 0,
          description:
            "すべての基本攻撃カード消滅、山札に味方のリズム：スタッカートを2枚ずつ生成、自分のリズムカードに迅速付与",
          statuses: [CardStatus.UNIQUE, CardStatus.PREMIERE],
        }, // TODO: 要確認
        {
          level: 3,
          cost: 0,
          description:
            "すべての基本攻撃カード消滅、山札に味方のリズム：フォルティッシモを2枚ずつ生成、自分のリズムカードに迅速付与",
          statuses: [CardStatus.UNIQUE, CardStatus.PREMIERE],
        }, // TODO: 要確認
        {
          level: 4,
          cost: 0,
          description: "すべての基本攻撃カード消滅、山札に味方のリズム：フェルマータを2枚ずつ生成",
          statuses: [CardStatus.UNIQUE, CardStatus.PREMIERE],
        }, // TODO: 要確認
        {
          level: 5,
          cost: 0,
          description: "すべての基本攻撃カード消滅、山札に味方のリズム：アルペジオを1枚ずつ生成",
          statuses: [CardStatus.UNIQUE, CardStatus.PREMIERE],
        }, // TODO: 要確認
      ],
    },
    // Tenebria's hirameki cards (temporary implementation)
    {
      id: "tenebria_hirameki_1",
      name: "スポットライト",
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/tenebria_hirameki_1.png",
      hiramekiVariations: [
        {
          level: 0,
          cost: 1,
          description: "ダメージ140%、リズムカードを1枚手札に移動、発動時までコスト2減少",
          statuses: [],
        }, // TODO: 要確認
        {
          level: 1,
          cost: 1,
          description:
            "ダメージ210%、リズムカードを2枚手札に移動、そのカードのうち、1枚発動時までコスト2減少",
          statuses: [],
        }, // TODO: 要確認
        {
          level: 2,
          cost: 1,
          category: CardCategory.UPGRADE,
          description:
            "1ターンにリズムカードを3枚発動時、手札に消滅が付与されたスポットライトを1枚生成、そのカードのコスト1減少(各ターン1回)",
          statuses: [],
        }, // TODO: 要確認
        {
          level: 3,
          cost: 2,
          description: "ダメージ350%、リズムカード2枚まで選択し、手札に移動\nそのカード発動",
          statuses: [],
        }, // TODO: 要確認
        {
          level: 4,
          cost: 0,
          category: CardCategory.SKILL,
          description:
            "山札と墓地のリズムカードを3枚まで選択し、山札の上に移動\nそのカードの内、1枚ドロー",
          statuses: [],
        }, // TODO: 要確認
        {
          level: 5,
          cost: 0,
          description: "ダメージ140%、ドロー2、そのうち、リズムカード以外のカードすべて破棄",
          statuses: [],
        }, // TODO: 要確認
      ],
    },
    {
      id: "tenebria_hirameki_2",
      name: "コール&レスポンス",
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [CardStatus.HASTE],
      imgUrl: "/images/cards/tenebria_hirameki_2.png",
      hiramekiVariations: [
        {
          level: 0,
          cost: 1,
          description:
            "ダメージ200%、手札にあるなら、リズムカードとしても扱う、感応：リズムカードドロー1",
          statuses: [CardStatus.HASTE],
        }, // TODO: 要確認
        {
          level: 1,
          cost: 1,
          description:
            "ダメージ250%、手札にあるなら、リズムカードとしても扱う、感応：リズムカードドロー2",
          statuses: [CardStatus.HASTE],
        }, // TODO: 要確認
        {
          level: 2,
          cost: 2,
          description: "ダメージ240%×2、山札と手札にあるなら、リズムカード発動時、このカード発動",
          statuses: [CardStatus.HASTE],
        }, // TODO: 要確認
        {
          level: 3,
          cost: 1,
          category: CardCategory.SKILL,
          description: "リズムカードドロー2、山札にあるなら、リズムカード発動時、このカード発動",
          statuses: [],
        }, // TODO: 要確認
        {
          level: 4,
          cost: 1,
          description: "ダメージ120%、リズムカード発動時、このカードのヒット数1回追加(最大5)",
          statuses: [CardStatus.HASTE],
        }, // TODO: 要確認
        {
          level: 5,
          cost: 7,
          description:
            "ダメージ700%、手札にあるなら、リズムカードとしても扱う、リズムカード発動時、このカード発動時までコスト1減少",
          statuses: [CardStatus.RETAIN, CardStatus.HASTE],
        }, // TODO: 要確認
      ],
    },
    {
      id: "tenebria_hirameki_3",
      name: "アンコール",
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/tenebria_hirameki_3.png",
      hiramekiVariations: [
        {
          level: 0,
          cost: 1,
          description: "ダメージ120%、直前に発動したカードがリズムカードなら、そのカード発動",
          statuses: [],
        }, // TODO: 要確認
        {
          level: 1,
          cost: 1,
          description: "ダメージ120%、直前に発動したカードがリズムカードなら、そのカード2回発動",
          statuses: [],
        }, // TODO: 要確認
        {
          level: 2,
          cost: 1,
          category: CardCategory.UPGRADE,
          description:
            "リズムカードを2枚発動するたびに、HPが最も低い敵にダメージ100%(各ターン15回)",
          statuses: [CardStatus.UNIQUE],
        }, // TODO: 要確認
        {
          level: 3,
          cost: 1,
          category: CardCategory.SKILL,
          description: "次に発動する3枚のリズムカードコスト1減少、ヒット数1回追加",
          statuses: [],
        }, // TODO: 要確認
        {
          level: 4,
          cost: 3,
          category: CardCategory.SKILL,
          description: "墓地のリズムカードすべて発動",
          statuses: [CardStatus.UNIQUE],
        }, // TODO: 要確認
        {
          level: 5,
          cost: 0,
          category: CardCategory.SKILL,
          description:
            "ドロー1、そのカードがリズムカードなら、1ターンの間、発動時までダメージ量100%増加、1回繰り返す(最大2回)",
          statuses: [],
        }, // TODO: 要確認
      ],
    },
    {
      id: "tenebria_hirameki_4",
      name: "フォトタイム",
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [CardStatus.UNIQUE, CardStatus.RETAIN],
      imgUrl: "/images/cards/tenebria_hirameki_4.png",
      hiramekiVariations: [
        {
          level: 0,
          cost: 1,
          description:
            "ボルテージ1、リズムカードが発動または手札に移動したら、このカード発動時までボルテージ1増加(最大9回)",
          statuses: [CardStatus.UNIQUE, CardStatus.RETAIN],
        }, // TODO: 要確認
      ],
    },
    // Adelheid's starting cards
    {
      id: "adelheid_starting_1",
      name: "みんな集まれ", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/adelheid_starting_1.png",
      hiramekiVariations: [{ level: 0, cost: 1, description: "防御依存ダメージ100%" }],
    },
    {
      id: "adelheid_starting_2",
      name: "妖精の加護", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/adelheid_starting_2.png",
      hiramekiVariations: [{ level: 0, cost: 1, description: "シールド100%" }],
    },
    {
      id: "adelheid_starting_3",
      name: "妖精の加護", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/adelheid_starting_2.png",
      hiramekiVariations: [{ level: 0, cost: 1, description: "シールド100%" }],
    },
    {
      id: "adelheid_starting_4",
      name: "むかしむかし", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [CardStatus.EXHAUST2],
      isBasicCard: false,
      isStartingCard: true,
      imgUrl: "/images/cards/adelheid_starting_4.png",
      hiramekiVariations: [
        {
          level: 0,
          cost: 1,
          description: "山札のランダムなカード2枚に祝福付与\nそのカードのうち、1枚ドロー",
          statuses: [CardStatus.EXHAUST2],
        },
        {
          level: 1,
          cost: 1,
          description: "山札のランダムなカード3枚に祝福付与\nそのカードのうち、1枚ドロー",
          statuses: [CardStatus.EXHAUST2],
        },
        {
          level: 2,
          cost: 0,
          description: "山札から1枚選択ドロー\nそのカードに祝福付与",
          statuses: [CardStatus.INITIATION, CardStatus.EXHAUST2],
        },
        {
          level: 3,
          cost: 0,
          description: "破棄1\nそのカードを所持中の戦闘員のランダムなカード3枚に祝福付与",
          statuses: [CardStatus.EXHAUST2],
        },
        {
          level: 4,
          cost: "X",
          description: "Xの分ドロー\nそのカードに祝福付与",
          statuses: [CardStatus.RETAIN, CardStatus.EXHAUST2],
        },
        {
          level: 5,
          cost: 1,
          category: CardCategory.UPGRADE,
          description: "カード生成時、祝福付与（各ターン5回）",
          statuses: [CardStatus.UNIQUE],
        },
      ],
    },
    // Adelheid's hirameki cards
    {
      id: "adelheid_hirameki_1",
      name: "私たちを守って", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [CardStatus.BLESSING],
      imgUrl: "/images/cards/adelheid_hirameki_1.png",
      hiramekiVariations: [
        {
          level: 0,
          cost: 1,
          description: "次の祝福カード2枚発動時\n祝福カードドロー1",
          statuses: [CardStatus.BLESSING],
        },
        {
          level: 1,
          cost: 1,
          description: "次の祝福カード3枚発動時\n祝福カードドロー1",
          statuses: [CardStatus.BLESSING],
        },
        {
          level: 2,
          cost: 1,
          description: "次の2回\n手札のカードが0枚の場合、祝福カードドロー1",
          statuses: [CardStatus.BLESSING],
        },
        {
          level: 3,
          cost: 1,
          description: "ドロー3\nそのカードをコスト0〜2に変更",
          statuses: [CardStatus.BLESSING],
        },
        {
          level: 4,
          cost: 0,
          description: "ドロー1\nそのカードが祝福カードなら、ドロー1追加",
          statuses: [CardStatus.BLESSING],
        },
        {
          level: 5,
          cost: 1,
          description:
            "自分の祝福カードドロー2\n1ターンの間、そのカードのダメージ量\nシールド獲得量60%増加",
          statuses: [],
        },
      ],
    },
    {
      id: "adelheid_hirameki_2",
      name: "童話の中のお友だち", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.UPGRADE,
      statuses: [CardStatus.UNIQUE],
      imgUrl: "/images/cards/adelheid_hirameki_2.png",
      hiramekiVariations: [
        {
          level: 0,
          cost: 1,
          description: "ワンちゃんまたはクマさんを\n1枚選択し、生成",
          statuses: [CardStatus.UNIQUE],
        },
        {
          level: 1,
          cost: 1,
          description:
            "ワンちゃんを1枚生成\n所持中の祝福カード1枚ごとに\nワンちゃんのダメージ量+20%（最大15枚）",
          statuses: [CardStatus.UNIQUE],
        },
        {
          level: 2,
          cost: 1,
          description: "クマさんを1枚生成\nダメージを受けると、クマさんを手札に移動（各ターン1回）",
          statuses: [CardStatus.UNIQUE],
        },
        {
          level: 3,
          cost: 1,
          description: "山札に、ワンちゃん（群れ）を4枚生成",
          statuses: [CardStatus.UNIQUE],
        },
        {
          level: 4,
          cost: 1,
          description: "クマさんを1枚生成\nクマさん使用時、反撃1\n1ターンの間、反撃保存",
          statuses: [CardStatus.UNIQUE],
        },
        {
          level: 5,
          cost: 1,
          description: "ワンちゃん（変化）を1枚生成",
          statuses: [CardStatus.UNIQUE],
        },
      ],
    },
    {
      id: "adelheid_hirameki_3",
      name: "物語の真実", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [CardStatus.HASTE],
      imgUrl: "/images/cards/adelheid_hirameki_3.png",
      hiramekiVariations: [
        {
          level: 0,
          cost: 1,
          description: "防御依存ダメージ200%\n1ターンの間、対象が受けるダメージ量+100%",
          statuses: [CardStatus.HASTE],
        },
        {
          level: 1,
          cost: 1,
          description: "防御依存ダメージ300%\n弱体化2\n1ターンの間、対象が受けるダメージ量+100%",
          statuses: [CardStatus.HASTE],
        },
        {
          level: 2,
          cost: 1,
          description: "防御依存ダメージ200%\n捨て札から祝福カードを2枚手札に移動",
          statuses: [CardStatus.HASTE],
        },
        {
          level: 3,
          cost: 1,
          description:
            "防御依存ダメージ200%\n1ターンの間、ワンちゃん、クマさんの\nダメージ量、シールド獲得量100%増加",
          statuses: [CardStatus.HASTE],
        },
        {
          level: 4,
          cost: 2,
          description: "防御依存ダメージ400%\n手札の祝福カード数に応じてダメージ量30%増加",
          statuses: [CardStatus.QUIETUS],
        },
        {
          level: 5,
          cost: 1,
          description: "防御依存ダメージ300%\n行動カウント4増加",
          statuses: [CardStatus.HASTE],
        },
      ],
    },
    {
      id: "adelheid_hirameki_4",
      name: "秘密の庭園", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.UPGRADE,
      statuses: [CardStatus.UNIQUE],
      imgUrl: "/images/cards/adelheid_hirameki_4.png",
      hiramekiVariations: [
        {
          level: 0,
          cost: 1,
          description: "シールド200%\nシールド保存25%",
          statuses: [CardStatus.UNIQUE],
        },
      ],
    },
    // Heidemarie's starting cards
    {
      id: "heidemarie_starting_1",
      name: "剣光", // Fallback: Sword Flash
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/heidemarie_starting_1.png",
      hiramekiVariations: [
        { level: 0, cost: 1, description: "ダメージ100%" }, // Fallback
      ],
    },
    {
      id: "heidemarie_starting_2",
      name: "剣光", // Fallback: Sword Flash
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/heidemarie_starting_1.png",
      hiramekiVariations: [
        { level: 0, cost: 1, description: "ダメージ100%" }, // Fallback
      ],
    },
    {
      id: "heidemarie_starting_3",
      name: "剣の障壁", // Fallback: Sword Barrier
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/heidemarie_starting_3.png",
      hiramekiVariations: [
        { level: 0, cost: 1, description: "シールド100%" }, // Fallback
      ],
    },
    {
      id: "heidemarie_starting_4",
      name: "剣の雨", // Fallback: Sword Rain
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [CardStatus.LINKED],
      isBasicCard: false,
      isStartingCard: true,
      imgUrl: "/images/cards/heidemarie_starting_4.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 1, description: "ダメージ80%×2<wbr/>感応：極光剣を1枚生成" },
        {
          level: 1,
          cost: 1,
          description: "ダメージ120%×2<wbr/>感応：極光剣を2枚生成",
          statuses: [CardStatus.LINKED, CardStatus.QUIETUS],
        },
        {
          level: 2,
          cost: 2,
          description:
            "ダメージ180%<wbr/>手札の極光剣の数に応じて、<wbr/>ヒット数1回追加<wbr/>感応：極光剣を1枚生成",
          statuses: [CardStatus.HASTE],
        },
        {
          level: 3,
          cost: 1,
          category: CardCategory.SKILL,
          description: "墓地の極光剣を5枚<wbr/>対象に追加攻撃で発動",
          statuses: [],
        },
        {
          level: 4,
          cost: 1,
          category: CardCategory.SKILL,
          description: "極光剣を2枚生成、<wbr/>そのカードに回収付与",
          statuses: [],
        },
        {
          level: 5,
          cost: 3,
          description:
            "敵全体にダメージ500%<wbr/>手札に極光解放があるなら、消滅し、墓地の極光剣の数に応じて、ダメージ量+80%",
          statuses: [CardStatus.EXHAUST, CardStatus.FINALE, CardStatus.RETAIN, CardStatus.UNIQUE],
        },
      ],
    },
    // Heidemarie's hirameki cards
    {
      id: "heidemarie_hirameki_1",
      name: "万人の英雄", // Fallback: Hero to All
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [CardStatus.QUIETUS],
      imgUrl: "/images/cards/heidemarie_hirameki_1.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 1, description: "ドロー3<wbr/>そのカードをこのターン連結" },
        {
          level: 1,
          cost: 1,
          description: "ドロー3<wbr/>そのカードをこのターン連結",
          statuses: [CardStatus.LINKED, CardStatus.QUIETUS],
        },
        {
          level: 2,
          cost: 1,
          description: "ドロー3<wbr/>手札のコストが1以下のカードをこのターン連結",
        },
        {
          level: 3,
          cost: 0,
          description: "ドロー1<wbr/>手札の安息カードをこのターン連結",
          statuses: [CardStatus.HASTE],
        },
        {
          level: 4,
          cost: 0,
          description: "山札または捨て札からカードを1枚選択、そのカードに連結を付与して手札に移動",
          statuses: [CardStatus.EXHAUST2],
        },
        {
          level: 5,
          cost: 1,
          description: "自分の攻撃カードドロー2<wbr/>手札の全ての攻撃カードをこのターン連結",
          statuses: [CardStatus.HASTE],
        },
      ],
    },
    {
      id: "heidemarie_hirameki_2",
      name: "一筋の光", // Fallback: Thread of Light
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [CardStatus.LINKED],
      imgUrl: "/images/cards/heidemarie_hirameki_2.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 1,
          description: "ダメージ120%<wbr/>手札の連結カード数に応じてダメージ量+120%",
        },
        {
          level: 1,
          cost: 1,
          description: "ダメージ180%<wbr/>手札の連結カード数に応じてダメージ量+180%",
        },
        {
          level: 2,
          cost: 2,
          description: "ダメージ300%<wbr/>手札の連結カードが3枚以上なら、ダメージ3倍",
          statuses: [CardStatus.LINKED, CardStatus.HASTE],
        },
        {
          level: 3,
          cost: 1,
          description:
            "ダメージ100%<wbr/>このカードが手札または墓地にあるなら、連結カードのダメージ量+80%",
          statuses: [CardStatus.LINKED, CardStatus.QUIETUS],
        },
        {
          level: 4,
          cost: 3,
          description: "手札の連結カードを破棄せずにすべて発動",
          statuses: [CardStatus.LINKED, CardStatus.EXHAUST],
        },
        {
          level: 5,
          cost: 2,
          description: "直接使用時、ダメージ350% × 2<wbr/>破棄された場合、敵全体にダメージ300%",
          statuses: [CardStatus.LINKED, CardStatus.UNIQUE],
        },
      ],
    },
    {
      id: "heidemarie_hirameki_3",
      name: "極光展開", // Fallback: Effulgent Expansion
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [CardStatus.QUIETUS],
      imgUrl: "/images/cards/heidemarie_hirameki_3.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 2,
          description: "極光剣を2枚生成<wbr/>1ターンの間、極光剣のダメージ量+50%",
        },
        {
          level: 1,
          cost: 2,
          description: "極光剣を2枚生成<wbr/>1ターンの間、極光剣のダメージ量+70%",
          statuses: [CardStatus.LINKED, CardStatus.QUIETUS],
        },
        { level: 2, cost: 2, description: "極光剣を2枚生成<wbr/>次の2回、極光剣のダメージ量+200%" },
        {
          level: 3,
          cost: 2,
          description: "手札の連結カード数に応じて極光剣を生成",
          statuses: [CardStatus.LINKED],
        },
        {
          level: 4,
          cost: 2,
          description: "捨て札に極光剣を6枚生成",
          statuses: [CardStatus.LINKED, CardStatus.QUIETUS],
        },
        {
          level: 5,
          cost: 2,
          description: "ターン開始時、極光剣を2枚生成<wbr/>極光剣のダメージ量+50%",
          statuses: [CardStatus.QUIETUS, CardStatus.UNIQUE],
        },
      ],
    },
    {
      id: "heidemarie_hirameki_4",
      name: "極光圧縮", // Fallback: Effulgent Compression
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [CardStatus.UNIQUE, CardStatus.LINKED, CardStatus.RETRIEVE3],
      imgUrl: "/images/cards/heidemarie_hirameki_4.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: "unusable", description: "墓地へ移動時、極光の光1" },
      ],
    },
    // Rita's starting cards
    // Diana's starting cards
    {
      id: "diana_starting_1",
      name: "撹乱射撃", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/diana_starting_1.png",
      hiramekiVariations: [{ level: 0, cost: 1, description: "ダメージ100%" }],
    },
    {
      id: "diana_starting_2",
      name: "撹乱射撃", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/diana_starting_1.png",
      hiramekiVariations: [{ level: 0, cost: 1, description: "ダメージ100%" }],
    },
    {
      id: "diana_starting_3",
      name: "私を守って", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/diana_starting_3.png",
      hiramekiVariations: [{ level: 0, cost: 1, description: "治癒100%" }],
    },
    {
      id: "diana_starting_4",
      name: "心を込めて！", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [CardStatus.QUIETUS],
      imgUrl: "/images/cards/diana_starting_4.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 1, description: "ダメージ100%\nハートブレイカーを2枚生成" },
        { level: 1, cost: 1, description: "ダメージ150%\nハートブレイカーを3枚生成" },
        {
          level: 2,
          cost: 1,
          description: "ダメージ150%\nハートブレイカーを1枚生成\n消滅弾丸カードをドロー2",
        },
        {
          level: 3,
          cost: 1,
          description:
            "ダメージ150%\n手札のコスト1以下のすべての消滅カードをハートブレイカーに変更",
        },
        {
          level: 4,
          cost: 2,
          category: CardCategory.SKILL,
          description: "ハートブレイカーを2枚生成\n手札のすべての消滅弾丸カードに安息付与",
        },
        {
          level: 5,
          cost: 3,
          category: CardCategory.UPGRADE,
          description:
            "ターン開始時、ハートブレイカーを2枚生成\n所持中のハート弾丸が5枚以下の場合、1枚さらに生成",
        },
      ],
    },
    // Diana's hirameki cards
    {
      id: "diana_hirameki_1",
      name: "おいでミルクボン", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/diana_hirameki_1.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 1, description: "ハートシェイカーを2枚生成" },
        {
          level: 1,
          cost: 1,
          description: "ハートシェイカーを2枚生成\n他の戦闘員が次の3回、追加攻撃時、対象に共鳴1",
        },
        {
          level: 2,
          cost: 1,
          description: "手札のカードを2枚まで破棄\n破棄した数+1分ハートシェイカーを生成",
        },
        { level: 3, cost: 0, description: "手札のコスト0の消滅カードをランダムハート弾丸に変更" },
        {
          level: 4,
          cost: 1,
          description:
            "ハート弾丸を1枚ずつ生成\n手札の異なる弾丸カード数に応じてランダムな敵に共鳴1",
        },
        {
          level: 5,
          cost: 1,
          statuses: [CardStatus.RETAIN, CardStatus.UNIQUE],
          description:
            "手札のハートシェイカーをハートブレイカーに変更\n保存：ハートシェイカーを1枚生成",
        },
      ],
    },
    {
      id: "diana_hirameki_2",
      name: "浄化のピストル", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [CardStatus.BULLET, CardStatus.QUIETUS],
      imgUrl: "/images/cards/diana_hirameki_2.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 1,
          description: "ダメージ120%\n共鳴2\n破棄された場合、対象に自分の共鳴3回さらに発動",
        },
        {
          level: 1,
          cost: 1,
          description: "ダメージ180%\n共鳴3\n破棄された場合、対象に自分の共鳴5回さらに発動",
        },
        {
          level: 2,
          cost: 1,
          description: "ダメージ180%\n次の5回、迅速攻撃カードを使用時、対象に共鳴1",
        },
        {
          level: 3,
          cost: 1,
          statuses: [CardStatus.QUIETUS],
          description: "ダメージ180%\n対象が所持中の自分の共鳴10回発動",
        },
        {
          level: 4,
          cost: 1,
          description: "ダメージ180%\n今回のターンで破棄した弾丸数に応じてダメージ量+100%",
        },
        {
          level: 5,
          cost: 1,
          description: "敵全体にダメージ180%\n破棄された場合、敵全体が所持中の共鳴2回発動",
        },
      ],
    },
    {
      id: "diana_hirameki_3",
      name: "芽生える愛", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/diana_hirameki_3.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 1, description: "安息カードドロー1\n破棄2" },
        {
          level: 1,
          cost: 1,
          description:
            "安息カードドロー1\n破棄1\n破棄したカードが他の戦闘員のカードの場合、ハート弾丸を2枚生成",
        },
        {
          level: 2,
          cost: 1,
          description:
            "安息カードドロー1\n破棄2\n破棄したカードの合計コストに応じて敵全体に共鳴1\n（最大6）",
        },
        {
          level: 3,
          cost: 1,
          description: "手札の弾丸カードを3枚まで破棄\n破棄数-1分安息カードをドロー",
        },
        {
          level: 4,
          cost: 1,
          description: "手札の弾丸カードをすべて破棄\nその数に応じてランダムな敵に追加攻撃80%",
        },
        {
          level: 5,
          cost: 3,
          category: CardCategory.UPGRADE,
          statuses: [CardStatus.QUIETUS, CardStatus.UNIQUE],
          description: "手札に自分の安息カードがない場合、自分の安息カードドロー1（各ターン1回）",
        },
      ],
    },
    {
      id: "diana_hirameki_4",
      name: "解放された心", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/diana_hirameki_4.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 2,
          description:
            "消滅弾丸カードを2枚ドロー\nダメージ300%\n手札の異なる弾丸カード数に応じてダメージ量30%増加",
        },
      ],
    },
    // Arabella's starting cards
    {
      id: "arabella_starting_1",
      name: "斜め斬り",
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/arabella_starting_1.png",
      hiramekiVariations: [{ level: 0, cost: 1, description: "敵全体にダメージ60%" }],
    },
    {
      id: "arabella_starting_2",
      name: "斜め斬り",
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/arabella_starting_1.png",
      hiramekiVariations: [{ level: 0, cost: 1, description: "敵全体にダメージ60%" }],
    },
    {
      id: "arabella_starting_3",
      name: "真紅の領域",
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/arabella_starting_3.png",
      hiramekiVariations: [{ level: 0, cost: 1, description: "シールド100%" }],
    },
    {
      id: "arabella_starting_4",
      name: "悲鳴を上げなさい",
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [CardStatus.LEAD],
      isBasicCard: false,
      isStartingCard: true,
      imgUrl: "/images/cards/arabella_starting_4.png",
      hiramekiVariations: [
        { level: 0, cost: 1, description: "敵全体にダメージ40%、亀裂2\nHPが最も高い敵に亀裂4" },
        { level: 1, cost: 1, description: "敵全体にダメージ60%、亀裂3\nHPが最も高い敵に亀裂6" },
        {
          level: 2,
          cost: 1,
          description: "敵全体にダメージ60%、亀裂3\n1ターンの間、自分の攻撃カードダメージ量50%増加",
        },
        {
          level: 3,
          cost: 1,
          description: "敵全体にダメージ60%、亀裂2\n対象が所持中のデバフ種類数に応じて亀裂1(最大5)",
        },
        { level: 4, cost: 1, description: "敵全体にダメージ60%、亀裂3\n自分のカードドロー2" },
        { level: 5, cost: 1, description: "敵全体にダメージ60%、亀裂2、苦痛4、灼熱2" },
      ],
    },
    // Arabella's hirameki cards
    {
      id: "arabella_hirameki_1",
      name: "観察遊戯",
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [CardStatus.UNIQUE],
      imgUrl: "/images/cards/arabella_hirameki_1.png",
      hiramekiVariations: [
        {
          level: 0,
          cost: 0,
          description: "亀裂拡張1\n敵数に応じて1ターンの間、自分のダメージ量+20%",
        },
        {
          level: 1,
          cost: 0,
          description: "亀裂拡張1\n敵数に応じて1ターンの間、自分のダメージ量+30%",
        },
        {
          level: 2,
          cost: 0,
          description:
            "亀裂拡張1\n対象が所持中のデバフ種類数に応じて1ターンの間、自分のダメージ量+20%(最大120%)",
        },
        {
          level: 3,
          cost: 1,
          description:
            "亀裂拡張1\n敵全体に亀裂2、脆弱2\n1ターンの間、自分の攻撃カードダメージ量50%増加",
          statuses: [CardStatus.UNIQUE, CardStatus.LEAD],
        },
        {
          level: 4,
          cost: 0,
          description:
            "亀裂拡張1\n1ターンの間、自分のダメージ量+80%\n味方が敵を倒した時、対象の亀裂をランダムな敵に転移",
        },
        {
          level: 5,
          cost: 0,
          category: CardCategory.UPGRADE,
          description: "ターン開始時、HPが最も高い敵に亀裂拡張1、亀裂6",
          statuses: [CardStatus.UNIQUE, CardStatus.PREMIERE],
        },
      ],
    },
    {
      id: "arabella_hirameki_2",
      name: "虚ろな宣告",
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/arabella_hirameki_2.png",
      hiramekiVariations: [
        { level: 0, cost: 1, description: "敵全体にダメージ40%、亀裂2\n自分の亀裂発動" },
        {
          level: 1,
          cost: 1,
          description: "敵全体にダメージ60%、亀裂3\n亀裂拡張：味方の亀裂発動",
          statuses: [CardStatus.UNIQUE],
        },
        {
          level: 2,
          cost: 1,
          description: "敵全体にダメージ60%、亀裂3\n自分の亀裂発動\n亀裂拡張：自分の亀裂発動",
        },
        {
          level: 3,
          cost: 2,
          description:
            "敵全体にダメージ360%、亀裂2\n撃破：敵全体に自分の亀裂発動(最大1回)(各ターン1回)",
          statuses: [CardStatus.LEAD],
        },
        {
          level: 4,
          cost: 1,
          description: "敵全体にダメージ60%、亀裂2、苦痛4\n亀裂拡張：味方の苦痛発動",
        },
        {
          level: 5,
          cost: 1,
          description: "敵全体にダメージ100%\n味方の亀裂排除\nその数x2の分、亀裂拡張を対象に付与",
        },
      ],
    },
    {
      id: "arabella_hirameki_3",
      name: "嗜虐の束縛",
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/arabella_hirameki_3.png",
      hiramekiVariations: [
        {
          level: 0,
          cost: 1,
          description:
            "ダメージ60%、自分の亀裂2回発動\n対象が所持中のデバフ種類数に応じてヒット数1回追加(最大3回)",
        },
        {
          level: 1,
          cost: 1,
          description:
            "ダメージ100%\n対象が所持中のデバフ種類数に応じてヒット数1回追加(最大3回)\n亀裂拡張：味方の亀裂発動",
          statuses: [CardStatus.UNIQUE],
        },
        {
          level: 2,
          cost: 1,
          description: "ダメージ60%x4、自分の亀裂2回発動\n亀裂拡張：自分のカードドロー1",
        },
        {
          level: 3,
          cost: 1,
          description: "ダメージ240%、自分の亀裂発動\n撃破：このカードを手札に移動(各ターン2回)",
        },
        {
          level: 4,
          cost: 2,
          description:
            "ランダムな敵にダメージ40%x4、ヒットごとに亀裂2\nこのカードのコストが減少したなら、ヒット数1回追加",
          statuses: [CardStatus.LEAD],
        },
        {
          level: 5,
          cost: 1,
          description:
            "ダメージ60%、自分の亀裂2回発動\nこのターン自分の亀裂発動数に応じてヒット数1回追加(最大5回)",
        },
      ],
    },
    {
      id: "arabella_hirameki_4",
      name: "解体の美学",
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [CardStatus.UNIQUE],
      imgUrl: "/images/cards/arabella_hirameki_4.png",
      hiramekiVariations: [
        {
          level: 0,
          cost: 1,
          description:
            "敵全体にダメージ200%\n対象が所持中のデバフ種類数に応じてダメージ量15%増加(最大120%)\n亀裂拡張：ダメージ効果2倍",
          statuses: [CardStatus.UNIQUE],
        },
      ],
    },
    {
      id: "rita_starting_1",
      name: "時間加速", // Fallback: See messages/*.json for translations
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/rita_starting_1.png",
      hiramekiVariations: [
        { level: 0, cost: 3, description: "ダメージ350%" }, // Fallback
      ],
    },
    {
      id: "rita_starting_2",
      name: "時間加速", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/rita_starting_1.png",
      hiramekiVariations: [
        { level: 0, cost: 3, description: "ダメージ350%" }, // Fallback
      ],
    },
    {
      id: "rita_starting_3",
      name: "巻き戻し", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/rita_starting_3.png",
      hiramekiVariations: [
        { level: 0, cost: 1, description: "治癒100%" }, // Fallback
      ],
    },
    {
      id: "rita_starting_4",
      name: "記録者", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.UPGRADE,
      statuses: [CardStatus.UNIQUE, CardStatus.INITIATION],
      isBasicCard: false,
      isStartingCard: true,
      imgUrl: "/images/cards/rita_starting_4.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 1, description: "カード発動時、そのカードのコストに応じて\n時間記録1" },
        {
          level: 0,
          cost: 1,
          description:
            "カード発動時、そのカードのコストに応じて\n時間記録1\n時間超越排除時、時間記録3",
        },
        {
          level: 0,
          cost: 1,
          description:
            "カード発動時、そのカードのコストに応じて\n時間記録1\nターン終了時、時間超越の数に応じてランダムな敵にダメージ100%",
        },
        { level: 0, cost: 1, description: "カード消滅時、\n時間記録1" },
        {
          level: 0,
          cost: 1,
          description:
            "カード発動時、そのカードのコストに応じて\n時間記録1\nカード破棄時、\n時間記録1",
        },
        {
          level: 0,
          cost: 1,
          description:
            "カード発動時、そのカードのコストに応じて\n時間記録1\n保存効果発動時、\n時間記録1",
        },
      ],
    },
    // Rita's hirameki cards
    {
      id: "rita_hirameki_1",
      name: "時間軸破壊", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/rita_hirameki_1.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 2,
          description:
            "ダメージ300%\n手札のカードの合計コストに応じて\nダメージ量20%増加\n(最大200%)",
        },
        {
          level: 0,
          cost: 2,
          description:
            "ダメージ450%\n手札のカードの合計コストに応じて\nダメージ量20%増加\n(最大200%)",
        },
        {
          level: 0,
          cost: 1,
          description: "ダメージ300%\n手札のコスト1以下のカード数に応じて\nダメージ量30%増加",
        },
        {
          level: 0,
          cost: 3,
          category: CardCategory.SKILL,
          description: "次に使用する\n自分の攻撃カード3枚の\nダメージ量100%増加",
        },
        {
          level: 0,
          cost: 3,
          description: "ダメージ400%\n脆弱2\n時間超越獲得時、\nこのカードが手札にある場合、発動",
          statuses: [CardStatus.RETAIN],
        },
        { level: 0, cost: 2, description: "ダメージ250%\n手札のすべての運命の刻印\nコスト4に変更" },
      ],
    },
    {
      id: "rita_hirameki_2",
      name: "収束する未来", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/rita_hirameki_2.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 1,
          description:
            "手札のコスト2以下のカード1枚が使用時までコスト1増加、\nコスト3のランダムなカード\n1枚発動",
        },
        {
          level: 0,
          cost: 0,
          description:
            "手札のコスト2以下のカード1枚が使用時までコスト1増加、\nコスト3のランダムなカード\n1枚発動",
        },
        { level: 0, cost: 0, description: "手札のコスト3のランダムな攻撃カード\n1枚発動" },
        { level: 0, cost: 3, description: "山札のコスト3のランダムなカード\n1枚発動" },
        { level: 0, cost: 2, description: "手札のコスト2のランダムなカード\n2枚発動" },
        {
          level: 0,
          cost: 3,
          category: CardCategory.UPGRADE,
          description: "コストが増加したカードを直接使用時、\nランダムな敵に\nダメージ300%",
          statuses: [CardStatus.UNIQUE],
        },
      ],
    },
    {
      id: "rita_hirameki_3",
      name: "クロノサークル", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/rita_hirameki_3.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 1, description: "運命の刻印を2枚生成" },
        { level: 0, cost: 1, description: "運命の刻印を3枚生成" },
        {
          level: 0,
          cost: 1,
          description: "運命の刻印を2枚生成\n保存：運命の刻印を1枚生成",
          statuses: [CardStatus.RETAIN],
        },
        {
          level: 0,
          cost: 2,
          category: CardCategory.UPGRADE,
          description: "時間超越獲得時、自分の基本カードをすべて手札に移動",
          statuses: [CardStatus.UNIQUE],
        },
        {
          level: 0,
          cost: 1,
          description:
            "すべてのカードの消滅カード1枚選択して消滅、そのカードのコストに応じて\n運命の刻印を生成",
        },
        {
          level: 0,
          cost: 3,
          category: CardCategory.UPGRADE,
          description: "時間超越獲得時、コスト2の攻撃カード\nドロー3",
          statuses: [CardStatus.UNIQUE],
        },
      ],
    },
    {
      id: "rita_hirameki_4",
      name: "タイムパラドックス", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [CardStatus.UNIQUE],
      imgUrl: "/images/cards/rita_hirameki_4.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 0, description: "時間記録すべて減少\nその数に応じて時間超越" },
      ],
    },
    // Tiphera's starting cards
    {
      id: "tiphera_starting_1",
      name: "物質分解", // Fallback: See messages/*.json for translations
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/tiphera_starting_1.png",
      hiramekiVariations: [
        { level: 0, cost: 1, description: "防御依存ダメージ100%" }, // Fallback
      ],
    },
    {
      id: "tiphera_starting_2",
      name: "障壁展開", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/tiphera_starting_2.png",
      hiramekiVariations: [
        { level: 0, cost: 1, description: "治癒100%" }, // Fallback
      ],
    },
    {
      id: "tiphera_starting_3",
      name: "障壁展開", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/tiphera_starting_2.png",
      hiramekiVariations: [
        { level: 0, cost: 1, description: "治癒100%" }, // Fallback
      ],
    },
    {
      id: "tiphera_starting_4",
      name: "クアンタムシード ", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      isBasicCard: false,
      isStartingCard: true,
      imgUrl: "/images/cards/tiphera_starting_4.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 0,
          description: "治癒100%\n山札に創造カードを2枚生成\nその中から1枚ドロー",
        },
        {
          level: 0,
          cost: 0,
          description: "治癒150%\n山札に創造カードを3枚生成\nその中から1枚ドロー",
        },
        {
          level: 0,
          cost: 0,
          description: "治癒100%\n創造カードを1枚選択\n手札と山札に1枚ずつ生成",
        },
        {
          level: 0,
          cost: 0,
          description:
            "ドロー1\n生成される創造カード予測\n創造カード1枚生成\n予測が当たった場合、山札に残り生成",
        },
        {
          level: 0,
          cost: 1,
          description:
            "山札に創造カードを3枚生成\nその中から1枚ドロー\nランダムな自分のカード1枚保存効果2回発動",
        },
        {
          level: 0,
          cost: 1,
          category: CardCategory.UPGRADE,
          description:
            "創造カード1枚生成\nアクションポイントが0の場合、\n手札と山札に想像カード1枚ずつ生成\n(各ターン1回)",
          statuses: [CardStatus.UNIQUE],
        },
      ],
    },
    // Tiphera's hirameki cards
    {
      id: "tiphera_hirameki_1",
      name: "形状結集", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [CardStatus.RETAIN],
      imgUrl: "/images/cards/tiphera_hirameki_1.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 1,
          description: "創造カード ドロー2\nそのカードの効果のうち1つがランダムで1ターンの間2倍",
        },
        {
          level: 0,
          cost: 1,
          description: "創造カード3枚ドロー\nそのカードの効果のうち1つがランダムで1ターンの間2倍",
        },
        { level: 0, cost: 1, description: "創造カード4枚ドロー\n手札の消滅カード1枚選択し、消滅" },
        {
          level: 0,
          cost: 0,
          description:
            "手札のすべての創造カードを\n他の創造カードに変更\n保存：創造カード1枚ドロー",
        },
        {
          level: 0,
          cost: 1,
          description:
            "すべてのカードの消滅カード\n3枚まで選択し、消滅\nその数に応じて、消滅カードドロー",
        },
        {
          level: 0,
          cost: 1,
          description: "創造カード1枚ドロー\n同じカードを連続で引くまで繰り返す\n(最大6回)",
        },
      ],
    },
    {
      id: "tiphera_hirameki_2",
      name: "創造と破壊", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/tiphera_hirameki_2.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 1,
          description: "防御依存ダメージ120%\nシールド80%\n治癒80%\n調律：すべての効果2倍",
        },
        {
          level: 0,
          cost: 1,
          description: "防御依存ダメージ180%\nシールド100%\n治癒100%\n調律：すべての効果2倍",
        },
        {
          level: 0,
          cost: 5,
          description:
            "防御依存ダメージ50%\nカード消滅時、このカードは1ターンの間、使用時までコスト1減少",
        },
        {
          level: 0,
          cost: 2,
          description:
            "防御依存ダメージ160%\nシールド40%\n治癒40%\n保存：発動時まですべての効果100%増加(最大4回)",
          statuses: [CardStatus.RETAIN],
        },
        {
          level: 0,
          cost: 1,
          category: CardCategory.UPGRADE,
          description:
            "アクションポイントが0の場合、\n創造と破壊1枚生成\nそのカードのコスト1減少、消滅付与(各ターン1回)",
          statuses: [CardStatus.UNIQUE],
        },
        {
          level: 0,
          cost: 5,
          description:
            "このカードのコストに応じて防御依存ダメージ150%\nカード消滅時、このカードのコスト1～9ランダムに変更",
        },
      ],
    },
    {
      id: "tiphera_hirameki_3",
      name: "対生成", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.UPGRADE,
      statuses: [CardStatus.UNIQUE],
      imgUrl: "/images/cards/tiphera_hirameki_3.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 1, description: "創造カードを2枚生成時\n捨て札に同じカードを1枚生成" },
        {
          level: 0,
          cost: 1,
          description: "創造カードを2枚生成時\n捨て札に同じカードを1枚生成",
          statuses: [CardStatus.UNIQUE, CardStatus.INITIATION],
        },
        {
          level: 0,
          cost: 1,
          description: "創造カードを3枚生成時\n手札に同じカードを1枚生成\nそのカードに保存付与",
          statuses: [CardStatus.UNIQUE, CardStatus.INITIATION],
        },
        {
          level: 0,
          cost: 1,
          description: "創造：□発動時、捨て札に他の創造カード\n1枚生成",
          statuses: [CardStatus.UNIQUE, CardStatus.INITIATION],
        },
        {
          level: 0,
          cost: 1,
          category: CardCategory.SKILL,
          description: "創造カード1枚ずつ生成\n次に消滅する創造カード\n1枚生成",
        },
        {
          level: 0,
          cost: 1,
          description:
            "創造カードが手札に移動時、\nそのカードをコピーし、ランダムな効果を排除(各ターン5回)",
          statuses: [CardStatus.UNIQUE, CardStatus.INITIATION],
        },
      ],
    },
    {
      id: "tiphera_hirameki_4",
      name: "事象の地平線", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [CardStatus.UNIQUE, CardStatus.FORM_UPGRADE],
      imgUrl: "/images/cards/tiphera_hirameki_4.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 2,
          description:
            "アクションポイント1、ドロー1、次に使用する攻撃カードの最初のヒットダメージ量40%増加",
        },
      ],
    },
    // Sereniel's starting cards
    {
      id: "sereniel_starting_1",
      name: "パルス攻撃", // Fallback: See messages/*.json for translations
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/sereniel_starting_1.png",
      hiramekiVariations: [
        { level: 0, cost: 1, description: "ダメージ100%" }, // Fallback
      ],
    },
    {
      id: "sereniel_starting_2",
      name: "パルス攻撃", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/sereniel_starting_1.png",
      hiramekiVariations: [
        { level: 0, cost: 1, description: "ダメージ100%" }, // Fallback
      ],
    },
    {
      id: "sereniel_starting_3",
      name: "マグネティックフィールド", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/sereniel_starting_3.png",
      hiramekiVariations: [
        { level: 0, cost: 1, description: "シールド100%" }, // Fallback
      ],
    },
    {
      id: "sereniel_starting_4",
      name: "ホーミングレーザー", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: false,
      isStartingCard: true,
      imgUrl: "/images/cards/sereniel_starting_4.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 0, description: "ダメージ120%\n残光2\n大破時、墓地から手札に移動" },
        {
          level: 1,
          cost: 0,
          description: "ダメージ180%\n大破時、墓地から手札に移動\n破壊：ヒット数1回追加",
        },
        { level: 2, cost: 0, description: "ダメージ180%\n残光3\n大破時、手札に移動" },
        {
          level: 3,
          cost: 1,
          description: "ダメージ225%\n残光2\n捨て札にホーミングレーザーL2枚作成",
        },
        {
          level: 4,
          cost: 0,
          description: "ダメージ120%\n残光1\n大破時またはターン開始時、手札に移動",
        },
        {
          level: 5,
          cost: 0,
          description: "ダメージ180%\n残光2\n墓地のすべてのホーミングレーザーLを手札に移動",
        },
      ],
    },
    // Sereniel's hirameki cards
    {
      id: "sereniel_hirameki_1",
      name: "プラズマミサイル", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/sereniel_hirameki_1.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 1,
          description: "ダメージ120%\n強靱度ダメージ0.5\n対象が大破していない場合、もう1回発動",
        },
        {
          level: 1,
          cost: 1,
          description: "ダメージ180%\n強靱度ダメージ1\n対象が大破していない場合、もう1回発動",
        },
        {
          level: 2,
          cost: 1,
          description: "ダメージ180%\n対象の減少した強靱度の数に応じて、基本ダメージ量+60%\n(最大10)",
        },
        {
          level: 3,
          cost: 1,
          description: "ダメージ120%\n本能弱点2\n1ターンの間、ホーミングレーザーダメージ量+60%",
        },
        { level: 4, cost: 1, description: "ダメージ120%\n山札にホーミングレーザーL3枚作成" },
        {
          level: 5,
          cost: 1,
          category: CardCategory.UPGRADE,
          description:
            "ターン終了時、ランダムな敵にダメージ50%\n1ターンの間、手札に移動したホーミングレーザーの数に応じて、ダメージ量+30%",
          statuses: [CardStatus.UNIQUE],
        },
      ],
    },
    {
      id: "sereniel_hirameki_2",
      name: "シャイニングコア", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/sereniel_hirameki_2.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 1, description: "ホーミングレーザーL 2枚生成" },
        { level: 0, cost: 1, description: "ホーミングレーザーL 3枚生成" },
        { level: 0, cost: 1, description: "ホーミングレーザーL 2枚生成、そのカードの消滅2増加" },
        {
          level: 0,
          cost: 1,
          category: CardCategory.UPGRADE,
          description: "ホーミングレーザーL 2枚生成\n大破時、ホーミングレーザーL2枚生成",
          statuses: [CardStatus.UNIQUE, CardStatus.INITIATION],
        },
        { level: 0, cost: "X", description: "ホーミングレーザーLX+1枚生成\nそのカードに迅速付与" },
        {
          level: 0,
          cost: 1,
          category: CardCategory.UPGRADE,
          description: "カードヒラメキが発生したホーミングレーザーを1枚選択して生成",
        },
      ],
    },
    {
      id: "sereniel_hirameki_3",
      name: "コバルトライト", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/sereniel_hirameki_3.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 3,
          description: "ランダムな敵にダメージ140%x4\nヒットごとに強靱度ダメージ1",
        },
        {
          level: 1,
          cost: 3,
          description:
            "ランダムな敵にダメージ210%x4\nヒットごとに強靱度ダメージ1\n大破：コスト1減少",
        },
        {
          level: 2,
          cost: 3,
          description:
            "ランダムな敵にダメージ140%x4\nヒットごとに強靱度ダメージ1\n保存：発動時まで、ヒット数1回追加\n(最大5回)",
          statuses: [CardStatus.RETAIN],
        },
        {
          level: 3,
          cost: 2,
          description:
            "ランダムな敵にダメージ140%x4\nヒットした対象の数に応じて、ホーミングレーザーL1枚生成",
        },
        {
          level: 4,
          cost: 1,
          description:
            "ランダムな敵にダメージ140%\n手札のホーミングレーザー数に応じて、ヒット数1回追加",
        },
        {
          level: 5,
          cost: 3,
          description: "ダメージ140%x4\n大破：もう1回発動",
          statuses: [CardStatus.WEAKNESS_ATTACK],
        },
      ],
    },
    {
      id: "sereniel_hirameki_4",
      name: "ペイル・シューティングスター", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/sereniel_hirameki_4.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 2, description: "ダメージ150%\n山札と墓地のホーミングレーザー3枚発動" },
      ],
    },
    // Luke's starting cards
    {
      id: "luke_starting_1",
      name: "単発射撃", // Fallback: See messages/*.json for translations
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/luke_starting_1.png",
      hiramekiVariations: [
        { level: 0, cost: 1, description: "ダメージ100%" }, // Fallback
      ],
    },
    {
      id: "luke_starting_2",
      name: "単発射撃", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/luke_starting_1.png",
      hiramekiVariations: [
        { level: 0, cost: 1, description: "ダメージ100%" }, // Fallback
      ],
    },
    {
      id: "luke_starting_3",
      name: "影隠れ", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/luke_starting_3.png",
      hiramekiVariations: [
        { level: 0, cost: 1, description: "シールド100%" }, // Fallback
      ],
    },
    {
      id: "luke_starting_4",
      name: "連続撃発", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: false,
      isStartingCard: true,
      imgUrl: "/images/cards/luke_starting_4.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 1,
          description: "ダメージ50%x2<wbr/>会心攻撃数に応じて、ハンドガン弾丸生成<wbr/>会心率+50%",
        },
        {
          level: 1,
          cost: 1,
          description: "ダメージ75%x2<wbr/>会心攻撃数に応じて、ハンドガン弾丸生成<wbr/>会心率+50%",
          statuses: [CardStatus.RETRIEVE],
        },
        {
          level: 2,
          cost: 1,
          description: "ダメージ30%x3<wbr/>会心攻撃数に応じて、ハンドガン弾丸生成<wbr/>会心率+50%",
        },
        {
          level: 3,
          cost: 1,
          description:
            "ダメージ300%<wbr/>会心攻撃数に応じて、ハンドガン弾丸生成<wbr/>確定で会心攻撃",
        },
        {
          level: 4,
          cost: 0,
          description: "ダメージ100%x3<wbr/>会心率+50%",
          statuses: [CardStatus.BULLET],
        },
        {
          level: 5,
          cost: 1,
          description: "ダメージ100%x2<wbr/>会心攻撃数に応じて、ドロー<wbr/>会心率+70%",
        },
      ],
    },
    // Luke's hirameki cards
    {
      id: "luke_hirameki_1",
      name: "隠密な装填", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/luke_hirameki_1.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 1, description: "ハンドガン弾丸2枚生成" },
        { level: 1, cost: 1, description: "ハンドガン弾丸2枚生成<wbr/>そのカードの会心率＋30%" },
        { level: 2, cost: 1, description: "ハンドガン弾丸3枚生成" },
        {
          level: 3,
          cost: 1,
          description: "ハンドガン弾丸2枚生成<wbr/>次のターン開始時、ハンドガン弾丸2枚生成",
        },
        {
          level: 4,
          cost: 0,
          category: CardCategory.UPGRADE,
          description: "ターン開始時、ハンドガン弾丸を1枚生成",
        },
        { level: 5, cost: 2, description: "ハンドガン弾丸5枚生成", statuses: [CardStatus.EXHAUST] },
      ],
    },
    {
      id: "luke_hirameki_2",
      name: "機会捕捉", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [CardStatus.LEAD],
      imgUrl: "/images/cards/luke_hirameki_2.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 1,
          description: "シールド100%<wbr/>次に使用する弾丸カードのダメージ量＋120%",
          statuses: [CardStatus.LEAD],
        },
        {
          level: 1,
          cost: 1,
          description: "シールド150%<wbr/>次に使用する弾丸8)カードのダメージ量＋170%",
          statuses: [CardStatus.LEAD],
        },
        {
          level: 2,
          cost: 1,
          description: "シールド100%<wbr/>次に使用する弾2枚の弾丸カードのダメージ量＋120%",
          statuses: [CardStatus.LEAD],
        },
        {
          level: 3,
          cost: 1,
          description: "シールド100%<wbr/>1ターンの間、弾丸カードのダメージ量＋70%",
          statuses: [CardStatus.LEAD],
        },
        {
          level: 4,
          cost: 1,
          description: "シールド100%<wbr/>次に使用する攻撃カードのダメージ量＋120%",
          statuses: [CardStatus.LEAD],
        },
        {
          level: 5,
          cost: 1,
          category: CardCategory.UPGRADE,
          description: "ハンドガン弾丸カードのダメージ量＋30%",
          statuses: [CardStatus.LEAD],
        },
      ],
    },
    {
      id: "luke_hirameki_3",
      name: "魔眼の乱舞", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/luke_hirameki_3.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 2,
          description:
            "ダメージ50%<wbr/>今回のターンで使用した弾丸カード数に応じて、ヒット数1回追加",
        },
        {
          level: 1,
          cost: 2,
          description:
            "ダメージ75%<wbr/>今回のターンで使用した弾丸カード数に応じて、ヒット数1回追加",
        },
        {
          level: 2,
          cost: 2,
          description:
            "ダメージ50%<wbr/>今回のターンで使用した攻撃カードの数に応じて、ヒット数1回追加",
        },
        {
          level: 3,
          cost: 2,
          description:
            "ダメージ50%<wbr/>今回のターンで使用した弾丸カード数に応じて、ヒット数1回追加<wbr/>弱点攻撃：ダメージ量＋50%",
        },
        {
          level: 4,
          cost: 1,
          description:
            "ダメージ50%<wbr/>シールド50%<wbr/>今回のターンで使用した弾丸カード数に応じて、ヒット数1回追加、シールド獲得量＋50%",
        },
        {
          level: 5,
          cost: 3,
          description: "ダメージ50%×6<wbr/>弾丸カードの使用時、1ターンの間、コスト1減少",
        },
      ],
    },
    {
      id: "luke_hirameki_4",
      name: "必殺弾", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [CardStatus.UNIQUE, CardStatus.BULLET],
      imgUrl: "/images/cards/luke_hirameki_4.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 0,
          description: "ダメージ200%<wbr/>ハンドガン弾丸4)カードを5枚使用時、使用不可を排除",
        },
      ],
    },
    // Khalipe's starting cards
    {
      id: "khalipe_starting_1",
      name: "ムチ打ち", // Fallback: See messages/*.json for translations
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/khalipe_starting_1.png",
      hiramekiVariations: [
        { level: 0, cost: 1, description: "防御依存ダメージ100%" }, // Fallback
      ],
    },
    {
      id: "khalipe_starting_2",
      name: "斬り上げ", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/khalipe_starting_2.png",
      hiramekiVariations: [
        { level: 0, cost: 2, description: "防御依存ダメージ220%" }, // Fallback
      ],
    },
    {
      id: "khalipe_starting_3",
      name: "ティールの誓い", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/khalipe_starting_3.png",
      hiramekiVariations: [
        { level: 0, cost: 1, description: "シールド100%" }, // Fallback
      ],
    },
    {
      id: "khalipe_starting_4",
      name: "バルチャー射出", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [CardStatus.INITIATION, CardStatus.RETAIN],
      isBasicCard: false,
      isStartingCard: true,
      imgUrl: "/images/cards/khalipe_starting_4.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 3,
          description: "敵全体に防御依存ダメージ120%<wbr/>シールド100%<wbr/>銀色の帳7)1",
        },
        { level: 1, cost: 3, description: "敵全体に防御依存ダメージ280%<wbr/>銀色の帳1" },
        {
          level: 2,
          cost: 3,
          category: CardCategory.SKILL,
          description: "シールド280%<wbr/>銀色の帳1",
        },
        {
          level: 3,
          cost: 3,
          description: "敵全体に防御依存ダメージ180%<wbr/>シールド150%<wbr/>銀色の帳1",
        },
        {
          level: 4,
          cost: 3,
          description: "敵全体に防御依存ダメージ180%<wbr/>銀色の帳1<wbr/>保存：シールド100%",
        },
        {
          level: 5,
          cost: 3,
          description:
            "敵全体に防御依存ダメージ180%<wbr/>銀色の帳1<wbr/>手札のカード数に応じて、シールド40%",
        },
      ],
    },
    // Khalipe's hirameki cards
    {
      id: "khalipe_hirameki_1",
      name: "大剣アクイラ", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/khalipe_hirameki_1.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 1,
          description:
            "敵全体に防御依存ダメージ150%<wbr/>手札に手元バルチャー射出がある場合、コスト1増加、ダメージ量+100%",
        },
        {
          level: 1,
          cost: 1,
          description:
            "敵全体に防御依存ダメージ210%<wbr/>手札に手元バルチャー射出がある場合、コスト1増加、ダメージ量+120%",
        },
        {
          level: 2,
          cost: 2,
          description: "敵全体に防御依存ダメージ220%<wbr/>使用時、ダメージ量+40%",
        },
        {
          level: 3,
          cost: 2,
          description: "敵全体に防御依存ダメージ220%<wbr/>手札バルチャー射出がある場合、銀色の帳1",
        },
        {
          level: 4,
          cost: 2,
          description:
            "敵全体に防御依存ダメージ220%<wbr/>保存：次に使用するバルチャー射出のダメージ量+60%",
          statuses: [CardStatus.RETAIN],
        },
        {
          level: 5,
          cost: 1,
          description:
            "敵全体に防御依存ダメージ150%<wbr/>手札に手元バルチャー射出がある場合、コスト1増加、ダメージ量+100%",
          statuses: [CardStatus.RETRIEVE],
        },
      ],
    },
    {
      id: "khalipe_hirameki_2",
      name: "威圧", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/khalipe_hirameki_2.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 2, description: "シールド250%<wbr/>敵全体に強靭度ダメージ1" },
        {
          level: 1,
          cost: 2,
          description:
            "シールド300%<wbr/>敵全体に強靭度ダメージ1<wbr/>大破状態の敵数に応じてダメージ減少1",
        },
        {
          level: 2,
          cost: 2,
          description:
            "シールド300%<wbr/>敵全体に強靭度ダメージ1<wbr/>大破状態の敵に、脆弱2、そうでない場合、弱体化2",
        },
        { level: 3, cost: 2, description: "シールド300%<wbr/>敵全体に強靭度ダメージ2" },
        {
          level: 4,
          cost: 2,
          description:
            "シールド250%<wbr/>敵全体に強靭度ダメージ1<wbr/>手札のカード数に応じてシールド獲得量+40%",
        },
        {
          level: 5,
          cost: 2,
          description: "シールド300%<wbr/>敵全体に強靭度ダメージ1<wbr/>敵全体の行動カウント5追加",
        },
      ],
    },
    {
      id: "khalipe_hirameki_3",
      name: "再集結", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/khalipe_hirameki_3.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 1,
          description: "シールド120%<wbr/>コストが最も高いカードを、ドロー15)1",
        },
        {
          level: 1,
          cost: 1,
          description: "シールド150%<wbr/>コストが最も高いカードを、ドロー1<wbr/>銀色の帳1",
        },
        { level: 2, cost: 1, description: "シールド150%<wbr/>天上カードドロー1<wbr/>銀色の帳1" },
        {
          level: 3,
          cost: 2,
          description: "シールド150%<wbr/>コストが最も高いカードを、ドロー1<wbr/>銀色の帳1",
          statuses: [CardStatus.CELESTIAL],
        },
        {
          level: 4,
          cost: 1,
          description:
            "シールド120%<wbr/>ドロー1<wbr/>このカードのコストの分シールド60%<wbr/>銀色の帳1",
        },
        {
          level: 5,
          cost: 1,
          description: "シールド150%<wbr/>山札からコスト2以上のカードを1枚選択し、ドロー",
        },
      ],
    },
    {
      id: "khalipe_hirameki_4",
      name: "絶対守護", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [CardStatus.FINALE],
      imgUrl: "/images/cards/khalipe_hirameki_4.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: "X",
          description: "X分のシールド100%<wbr/>1ターンの間、手札のすべてのカード保存",
          egoVariations: {
            1: {
              statuses: [CardStatus.FINALE, CardStatus.RETAIN],
              description: "X分のシールド120%\n1ターンの間、手札のすべてのカード保存",
            },
          },
        },
      ],
    },
    // Magna's starting cards
    {
      id: "magna_starting_1",
      name: "氷結の拳", // Fallback: See messages/*.json for translations
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/magna_starting_1.png",
      hiramekiVariations: [
        { level: 0, cost: 1, description: "ダメージ100%" }, // Fallback
      ],
    },
    {
      id: "magna_starting_2",
      name: "霜の盾", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/magna_starting_2.png",
      isBasicCard: true,
      isStartingCard: true,
      hiramekiVariations: [
        { level: 0, cost: 1, description: "シールド100%" }, // Fallback
      ],
    },
    {
      id: "magna_starting_3",
      name: "霜の盾", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/magna_starting_2.png",
      isBasicCard: true,
      isStartingCard: true,
      hiramekiVariations: [
        { level: 0, cost: 1, description: "シールド100%%" }, // Fallback
      ],
    },
    {
      id: "magna_starting_4",
      name: "氷の破片", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.UPGRADE,
      statuses: [CardStatus.LEAD],
      imgUrl: "/images/cards/magna_starting_4.png",
      isBasicCard: false,
      isStartingCard: true,
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 1, description: "クリスタライズ2<wbr/>ターン開始時、反撃1" },
        { level: 1, cost: 1, description: "クリスタライズ4<wbr/>ターン開始時、反撃1" },
        { level: 2, cost: 1, description: "クリスタライズ2<wbr/>ターン開始時、反撃2" },
        {
          level: 3,
          cost: 0,
          description: "クリスタライズ2<wbr/>ターン開始時、反撃1",
          statuses: [CardStatus.INITIATION],
        },
        {
          level: 4,
          cost: 2,
          description: "クリスタライズ2<wbr/>ターン開始時、敵全体に防御依存ダメージ200%",
          statuses: [CardStatus.UNIQUE, CardStatus.LEAD],
        },
        {
          level: 5,
          cost: 2,
          category: CardCategory.SKILL,
          description: "反撃4<wbr/>次の反撃ダメージ量30%増加",
        },
      ],
    },
    // Magna's hirameki cards
    {
      id: "magna_hirameki_1",
      name: "氷河の鉄拳", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/magna_hirameki_1.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 2, description: "防御依存ダメージ300%<wbr/>ダメージ依存シールド50%" },
        { level: 1, cost: 2, description: "防御依存ダメージ450%<wbr/>ダメージ依存シールド50%" },
        { level: 2, cost: 2, description: "防御依存ダメージ300%<wbr/>脆弱12)3" },
        {
          level: 3,
          cost: 2,
          description: "防御依存ダメージ450%<wbr/>シールド所持中の場合、ダメージ量50%増加",
        },
        {
          level: 4,
          cost: 2,
          description: "敵全体に防御依存ダメージ300%<wbr/>ダメージ依存シールド50%",
        },
        {
          level: 5,
          cost: 2,
          description:
            "防御依存ダメージ400%<wbr/>ダメージ依存シールド50%<wbr/>1ターンの間、シールド保存1",
          statuses: [CardStatus.EXHAUST2],
        },
      ],
    },
    {
      id: "magna_hirameki_2",
      name: "氷の壁", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/magna_hirameki_2.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 2,
          description: "シールド180%<wbr/>反撃2<wbr/>1ターンの間、反撃の対象が敵全体に適用",
        },
        {
          level: 1,
          cost: 2,
          description: "シールド270%<wbr/>反撃3<wbr/>1ターンの間、反撃の対象が敵全体に適用",
        },
        {
          level: 2,
          cost: 2,
          description:
            "シールド270%<wbr/>自分が所持中の反撃の数に応じてシールド獲得量+30%<wbr/>反撃2",
        },
        {
          level: 3,
          cost: 2,
          category: CardCategory.UPGRADE,
          description: "反撃対象が敵全体に適用",
          statuses: [CardStatus.LEAD],
        },
        {
          level: 4,
          cost: 2,
          category: CardCategory.ATTACK,
          description: "シールド180%<wbr/>所持中のシールドに応じて敵全体にダメージ",
        },
        {
          level: 5,
          cost: 2,
          description: "シールド180%<wbr/>反撃2<wbr/>2ターンの間、反撃の対象が敵全体に適用",
        },
      ],
    },
    {
      id: "magna_hirameki_3",
      name: "アイスチャージ", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/magna_hirameki_3.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 1, description: "シールド100%<wbr/>敵全体に脆弱2" },
        {
          level: 1,
          cost: 1,
          description: "シールド150%<wbr/>敵全体に脆弱2<wbr/>敵数に応じてシールド獲得量+50%",
        },
        { level: 2, cost: 1, description: "シールド150%<wbr/>敵全体に脆弱3" },
        { level: 3, cost: 1, category: CardCategory.UPGRADE, description: "反撃した対象に脆弱2" },
        {
          level: 4,
          cost: 1,
          category: CardCategory.ATTACK,
          description: "ランダムな敵に、防御依存ダメージ110%×3<wbr/>ヒットした対象に脆弱1",
        },
        { level: 5, cost: 1, description: "敵全体に脆弱2<wbr/>反撃2" },
      ],
    },
    {
      id: "magna_hirameki_4",
      name: "極寒の嵐", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.UPGRADE,
      statuses: [CardStatus.LEAD],
      imgUrl: "/images/cards/magna_hirameki_4.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 1, description: "能力でシールド獲得時、反撃1" },
      ],
    },
    // rin's starting cards
    {
      id: "rin_starting_1",
      name: "黒雲剣･一式", // Fallback: See messages/*.json for translations
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/rin_starting_1.png",
      hiramekiVariations: [
        { level: 0, cost: 1, description: "ダメージ100%" }, // Fallback
      ],
    },
    {
      id: "rin_starting_2",
      name: "黒雲剣･三式", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/rin_starting_2.png",
      isBasicCard: true,
      isStartingCard: true,
      hiramekiVariations: [
        { level: 0, cost: 2, description: "ダメージ200%" }, // Fallback
      ],
    },
    {
      id: "rin_starting_3",
      name: "守護", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/rin_starting_3.png",
      isBasicCard: true,
      isStartingCard: true,
      hiramekiVariations: [
        { level: 0, cost: 1, description: "シールド100%" }, // Fallback
      ],
    },
    {
      id: "rin_starting_4",
      name: "抜刀", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [CardStatus.HASTE],
      imgUrl: "/images/cards/rin_starting_4.png",
      isBasicCard: false,
      isStartingCard: true,
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 0,
          description: "ダメージ120%<wbr/>黒雲態勢獲得<wbr/>黒雲態勢：ダメージ量100%増加",
        },
        {
          level: 1,
          cost: 0,
          description: "ダメージ180%<wbr/>黒雲態勢獲得<wbr/>黒雲態勢：ダメージ量100%増加",
        },
        {
          level: 2,
          cost: 0,
          description: "ダメージ180%<wbr/>黒雲態勢獲得<wbr/>黒雲態勢：ヒット数2回追加",
        },
        { level: 3, cost: 0, description: "ダメージ450%<wbr/>黒雲態勢：このカード使用可能" },
        {
          level: 4,
          cost: 0,
          description:
            "ダメージ150%<wbr/>黒雲態勢獲得<wbr/>黒雲態勢：手札のカード数(0)に応じて、ダメージ量30%増加",
        },
        {
          level: 5,
          cost: 2,
          description: "ダメージ360%<wbr/>黒雲態勢獲得<wbr/>黒雲態勢：ダメージ量100%増加",
        },
      ],
    },
    // rin's hirameki cards
    {
      id: "rin_hirameki_1",
      name: "黒雲奥義：残", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/rin_hirameki_1.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 0, description: "自分のカード、ドロー1<wbr/>黒雲態勢獲得" },
        {
          level: 1,
          cost: 0,
          description: "シールド100%<wbr/>自分のカード、ドロー2<wbr/>黒雲態勢獲得",
        },
        {
          level: 2,
          cost: 0,
          description:
            "自分のカードドロー1、1ターンの間、そのカードのコスト1減少<wbr/>黒雲態勢獲得",
        },
        {
          level: 3,
          cost: 0,
          description:
            "自分の攻撃カードドロー1、1ターンの間、そのカードのダメージ量50%増加<wbr/>黒雲態勢獲得",
        },
        {
          level: 4,
          cost: 0,
          description: "山札または墓地から黒雲奥義：滅、黒雲奥義：黒舞を手札に移動",
        },
        {
          level: 5,
          cost: 2,
          category: CardCategory.UPGRADE,
          description: "ターン開始時、黒雲態勢状態の場合、自分のカードドロー1",
        },
      ],
    },
    {
      id: "rin_hirameki_2",
      name: "黒雲奥義：滅", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [CardStatus.HASTE],
      imgUrl: "/images/cards/rin_hirameki_2.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 1, description: "ダメージ200%<wbr/>黒雲態勢：ヒット数1回追加" },
        { level: 1, cost: 1, description: "ダメージ300%<wbr/>黒雲態勢：ヒット数1回追加" },
        { level: 2, cost: 1, description: "ダメージ100%×2<wbr/>黒雲態勢：ヒット数2回追加" },
        { level: 3, cost: 1, description: "ダメージ150%×2<wbr/>黒雲態勢：会心ダメージ+100%" },
        { level: 4, cost: 1, description: "ダメージ300%<wbr/>黒雲態勢：ダメージ量100%増加" },
        {
          level: 5,
          cost: 1,
          description:
            "ダメージ200%<wbr/>黒雲態勢：手札にあるすべての自分のカードが1ターンの間、コスト1減少",
        },
      ],
    },
    {
      id: "rin_hirameki_3",
      name: "黒雲の心法", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [CardStatus.LEAD],
      imgUrl: "/images/cards/rin_hirameki_3.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 1,
          description:
            "1ターンの間、黒雲態勢保存<wbr/>黒雲態勢：1ターンの間、自分の攻撃カードのダメージ量+40%",
        },
        {
          level: 1,
          cost: 1,
          description:
            "1ターンの間、黒雲態勢保存<wbr/>黒雲態勢：1ターンの間、自分の攻撃カードのダメージ量+80%",
          statuses: [],
        },
        {
          level: 2,
          cost: 0,
          description: "1ターンの間、黒雲態勢保存<wbr/>黒雲態勢：1ターンの間、自分のカードドロー2",
        },
        {
          level: 3,
          cost: 1,
          description: "1ターンの間、黒雲態勢保存<wbr/>黒雲奥義：滅1枚を生成、そのカードに蒸発付与",
        },
        {
          level: 4,
          cost: 1,
          category: CardCategory.UPGRADE,
          description: "ターン開始時、黒雲態勢を獲得",
        },
        {
          level: 5,
          cost: 1,
          category: CardCategory.UPGRADE,
          description: "黒雲態勢状態の場合、リンの攻撃カードダメージ50%増加",
        },
      ],
    },
    {
      id: "rin_hirameki_4",
      name: "黒雲奥義：黒舞", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/rin_hirameki_4.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 1,
          description: "ダメージ120%<wbr/>黒雲態勢：手札のスキルカード数に応じてヒット数1回追加",
        },
      ],
    },
    // Orlea's starting cards
    {
      id: "orlea_starting_1",
      name: "攻撃だ、みんな", // Fallback: See messages/*.json for translations
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/orlea_starting_1.png",
      hiramekiVariations: [
        { level: 0, cost: 1, description: "ダメージ100%" }, // Fallback
      ],
    },
    {
      id: "orlea_starting_2",
      name: "光の治癒", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/orlea_starting_3.png",
      isBasicCard: true,
      isStartingCard: true,
      hiramekiVariations: [
        { level: 0, cost: 1, description: "治癒100%" }, // Fallback
      ],
    },
    {
      id: "orlea_starting_3",
      name: "光の治癒", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/orlea_starting_3.png",
      isBasicCard: true,
      isStartingCard: true,
      hiramekiVariations: [
        { level: 0, cost: 1, description: "治癒100%" }, // Fallback
      ],
    },
    {
      id: "orlea_starting_4",
      name: "聖なる香炉", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [CardStatus.INITIATION],
      imgUrl: "/images/cards/orlea_starting_4.png",
      isBasicCard: false,
      isStartingCard: true,
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 1, description: "創造物★を2枚生成" },
        { level: 1, cost: 1, description: "創造物★を3枚生成" },
        {
          level: 2,
          cost: 2,
          category: CardCategory.UPGRADE,
          description: "創造物★を2枚生成<wbr/>ターン開始時創造物★1枚生成",
          statuses: [CardStatus.INITIATION, CardStatus.LEAD],
        },
        {
          level: 3,
          cost: 1,
          description:
            "ふかちゃん★、創造物★を1枚ずつ生成<wbr/>次にふかちゃん使用時ふかちゃん★を生成",
        },
        {
          level: 4,
          cost: 1,
          description:
            "素早いちゃん★、創造物★を1枚ずつ生成<wbr/>次に使用する素早いちゃんのダメージ量が40%増加",
        },
        {
          level: 5,
          cost: 1,
          description: "丈夫ちゃん★、創造物★を1枚ずつ生成<wbr/>次に丈夫ちゃん使用時シールド150%",
        },
      ],
    },
    // Orlea's hirameki cards
    {
      id: "orlea_hirameki_1",
      name: "成長促進", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/orlea_hirameki_1.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 1,
          description: "治癒100%<wbr/>手札の自分のカードを1枚選択、保存効果2回発動",
        },
        { level: 1, cost: 0, description: "治癒100%<wbr/>手札のカードを1枚選択、保存効果2回発動" },
        {
          level: 2,
          cost: 2,
          description: "治癒200%<wbr/>手札の自分の創造物を1枚選択、手札にコピー",
          statuses: [CardStatus.EXHAUST],
        },
        {
          level: 3,
          cost: 1,
          description:
            "治癒150% 手札の自分のカードを1枚選択、保存効果を2回発動<wbr/>そのカードがふかちゃんの場合、敵全体に脆弱2",
        },
        {
          level: 4,
          cost: 1,
          description:
            "治癒150% 手札の自分のカードを1枚選択、保存効果を2回発動<wbr/>そのカードが素早いちゃんの場合、保存効果を3回発動",
        },
        {
          level: 5,
          cost: 1,
          description:
            "治癒150% 手札の自分のカードを1枚選択、保存効果を2回発動<wbr/>そのカードが丈夫ちゃんの場合、味方のストレス5減少",
        },
      ],
    },
    {
      id: "orlea_hirameki_2",
      name: "めんどくさい", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/orlea_hirameki_2.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 1, description: "手札のカード数に応じて、固定ダメージ40%" },
        {
          level: 1,
          cost: 1,
          description: "手札のカード数に応じて、固定ダメージ40%<wbr/>6枚以上の場合、治癒150%",
        },
        {
          level: 2,
          cost: 1,
          description: "ダメージ100%<wbr/>手札の創造物の数に応じて、ダメージ量+100%",
        },
        {
          level: 3,
          cost: 1,
          description: "固定ダメージ450%<wbr/>保存：コスト1減少",
          statuses: [CardStatus.RETAIN],
        },
        {
          level: 4,
          cost: 1,
          description:
            "ランダムな敵に固定ダメージ60%×3<wbr/>ヒットした対象の数に応じて、創造物★1枚生成",
        },
        {
          level: 5,
          cost: 1,
          description:
            "ダメージ100%<wbr/>このカードが手札にある時、創造物を生成した数に応じて使用するまで、ダメージ量+100%",
          statuses: [CardStatus.RETAIN],
        },
      ],
    },
    {
      id: "orlea_hirameki_3",
      name: "成長する創造物", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [CardStatus.RETAIN],
      imgUrl: "/images/cards/orlea_hirameki_3.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 1,
          description: "創造物★を1枚生成<wbr/>保存：このカードを創造物★★★に変更",
        },
        { level: 1, cost: 1, description: "創造物★を1枚生成<wbr/>保存：創造物★1枚生成" },
        {
          level: 2,
          cost: 1,
          description:
            "創造物★を1枚生成<wbr/>保存：このカードを創造物★★に変更、全ての創造物★を1枚ずつ生成",
        },
        {
          level: 3,
          cost: 1,
          description: "創造物★を1枚生成<wbr/>保存：このカードをふかちゃん★★★に変更、敵全体に脆弱2",
        },
        {
          level: 4,
          cost: 1,
          description:
            "創造物★を1枚生成<wbr/>保存：このカードを素早いちゃん★★★に変更、保存効果2回発動",
        },
        {
          level: 5,
          cost: 1,
          description:
            "創造物★を1枚生成<wbr/>保存：このカードを丈夫ちゃん★★★に変更、敵全体に弱体化2",
        },
      ],
    },
    {
      id: "orlea_hirameki_4",
      name: "光の意志", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/orlea_hirameki_4.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 1, description: "治癒200%<wbr/>手札にある全てのカードの保存効果発動" },
      ],
    },
    // Mei Lin's starting cards
    {
      id: "meilin_starting_1",
      name: "一撃", // Fallback: See messages/*.json for translations
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/meilin_starting_1.png",
      hiramekiVariations: [
        { level: 0, cost: 1, description: "ダメージ100%" }, // Fallback
      ],
    },
    {
      id: "meilin_starting_2",
      name: "一撃", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/meilin_starting_1.png",
      isBasicCard: true,
      isStartingCard: true,
      hiramekiVariations: [
        { level: 0, cost: 1, description: "ダメージ100%" }, // Fallback
      ],
    },
    {
      id: "meilin_starting_3",
      name: "火竜護身", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/meilin_starting_3.png",
      isBasicCard: true,
      isStartingCard: true,
      hiramekiVariations: [
        { level: 0, cost: 1, description: "シールド100%" }, // Fallback
      ],
    },
    {
      id: "meilin_starting_4",
      name: "火竜の宝石", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.UPGRADE,
      statuses: [CardStatus.UNIQUE, CardStatus.INITIATION],
      imgUrl: "/images/cards/meilin_starting_4.png",
      isBasicCard: false,
      isStartingCard: true,
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 1,
          description: "自分の攻撃カードのダメージ量20%増加<wbr/>攻撃カード使用時、対象に情熱弱点1",
        },
        {
          level: 1,
          cost: 1,
          description: "自分の攻撃カードのダメージ量30%増加<wbr/>攻撃カード使用時、対象に情熱弱点1",
        },
        {
          level: 2,
          cost: 1,
          description:
            "自分の攻撃カードのダメージ量20%増加<wbr/>攻撃カード使用時、対象に強靭度ダメージ1",
        },
        {
          level: 3,
          cost: 1,
          description:
            "自分の攻撃カードのダメージ量20%増加<wbr/>攻撃カード使用時、対象に残り火1、情熱弱点1",
        },
        {
          level: 4,
          cost: 1,
          description: "自分の会心率30%増加<wbr/>会心攻撃時、対象に強靭度ダメージ1、残り火1",
        },
        {
          level: 5,
          cost: 2,
          description: "大破時、対象にダメージ300%",
          statuses: [CardStatus.INITIATION],
        },
      ],
    },
    // Mei Lin's hirameki cards
    {
      id: "meilin_hirameki_1",
      name: "昇龍脚", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/meilin_hirameki_1.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 1, description: "ダメージ100%<wbr/>残り火2<wbr/>連続：ヒット数1回追加" },
        { level: 1, cost: 1, description: "ダメージ100%<wbr/>残り火2<wbr/>連続：ヒット数2回追加 " },
        { level: 2, cost: 1, description: "ダメージ150%<wbr/>残り火3<wbr/>連続：ヒット数1回追加" },
        {
          level: 3,
          cost: 2,
          description: "ダメージ200%<wbr/>次に使用する情熱カード、ヒット数1回追加",
        },
        {
          level: 4,
          cost: 1,
          description: "ダメージ100%<wbr/>次に使用する自分の基本攻撃カード、ヒット数2回追加",
        },
        {
          level: 5,
          cost: 2,
          description:
            "ダメージ150%<wbr/>1ターンの間、使用した情熱カード数に応じて、ヒット数1回追加",
        },
      ],
    },
    {
      id: "meilin_hirameki_2",
      name: "攻防一体", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/meilin_hirameki_2.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 0,
          description: "自分の基本カードドロー2、1ターンの間、そのカードのコスト1減少",
        },
        {
          level: 1,
          cost: 0,
          description:
            "自分の基本カードドロー2、1ターンの間、そのカードのコスト1減少、ダメージ量、シールド獲得量50%増加",
        },
        {
          level: 2,
          cost: 0,
          description: "自分の基本カード2枚を手札に移動、1ターンの間、そのカードのコスト1減少",
        },
        {
          level: 3,
          cost: 2,
          description:
            "自分の基本カードドロー2、手札のカードを2枚まで選択し、消滅<wbr/>その数に応じて1ターンの間、士気2、決意2",
        },
        {
          level: 4,
          cost: 0,
          category: CardCategory.UPGRADE,
          description: "一撃2枚生成<wbr/>そのカードのコスト1減少",
        },
        {
          level: 5,
          cost: 2,
          category: CardCategory.UPGRADE,
          description: "自分の基本カードのダメージ量100%増加",
          statuses: [CardStatus.UNIQUE],
        },
      ],
    },
    {
      id: "meilin_hirameki_3",
      name: "芳香族の精神", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [CardStatus.RETAIN],
      imgUrl: "/images/cards/meilin_hirameki_3.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 1, description: "1ターンの間、自分のカード使用時、自分のダメージ量+20%" },
        { level: 1, cost: 1, description: "1ターンの間、情熱カード使用時、自分のダメージ量+20%" },
        { level: 2, cost: 1, description: "1ターンの間、自分のカード使用時、自分のダメージ量+30%" },
        {
          level: 3,
          cost: 0,
          description: "1ターンの間、自分のカード使用時、自分のダメージ量+20%",
          statuses: [CardStatus.INITIATION],
        },
        {
          level: 4,
          cost: 1,
          description: "1ターンの間、自分のカード使用時、ランダムな敵に残り火1",
        },
        {
          level: 5,
          cost: 1,
          description: "1ターンの間、自分のカード使用時、自分の基本カードのダメージ量+50%",
        },
      ],
    },
    {
      id: "meilin_hirameki_4",
      name: "火龍驚天", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [CardStatus.WEAKNESS_ATTACK],
      imgUrl: "/images/cards/meilin_hirameki_4.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 2,
          description:
            "ダメージ300%<wbr/>対象が大破状態の場合、確定で会心攻撃<wbr/>破壊：残り火保存",
        },
      ],
    },
    // Velonica's starting cards
    {
      id: "velonica_starting_1",
      name: "速射弾", // Fallback: See messages/*.json for translations
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/velonica_starting_1.png",
      hiramekiVariations: [
        { level: 0, cost: 1, description: "ダメージ100%" }, // Fallback
      ],
    },
    {
      id: "velonica_starting_2",
      name: "速射弾", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/velonica_starting_1.png",
      isBasicCard: true,
      isStartingCard: true,
      hiramekiVariations: [
        { level: 0, cost: 1, description: "ダメージ100%" }, // Fallback
      ],
    },
    {
      id: "velonica_starting_3",
      name: "金璇花の幻想", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/velonica_starting_3.png",
      isBasicCard: true,
      isStartingCard: true,
      hiramekiVariations: [
        { level: 0, cost: 1, description: "シールド100%" }, // Fallback
      ],
    },
    {
      id: "velonica_starting_4",
      name: "発射準備", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [CardStatus.UNIQUE, CardStatus.INITIATION],
      imgUrl: "/images/cards/velonica_starting_4.png",
      isBasicCard: false,
      isStartingCard: true,
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 1, description: "バリスタ 1枚生成<wbr/>ターン開始時、バリスタ 1枚生成" },
        {
          level: 1,
          cost: 1,
          description:
            "バリスタ 1枚生成<wbr/>ターン開始時、バリスタ 1枚生成<wbr/>50%の確率で1枚を追加生成",
        },
        {
          level: 2,
          cost: 1,
          description: "貫通バリスタ 1枚生成<wbr/>ターン開始時、貫通バリスタ 1枚生成",
        },
        {
          level: 3,
          cost: 1,
          description: "強化バリスタ 1枚生成<wbr/>ターン開始時、強化バリスタ 1枚生成",
        },
        {
          level: 4,
          cost: 1,
          description: "大型バリスタ 1枚生成<wbr/>ターン開始時、大型バリスタ 1枚生成",
        },
        {
          level: 5,
          cost: 1,
          description: "連射バリスタ 1枚生成<wbr/>ターン開始時、連射バリスタ 1枚生成",
        },
      ],
    },
    // Velonica's hirameki cards
    {
      id: "velonica_hirameki_1",
      name: "息抜き", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/velonica_hirameki_1.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 1, description: "シールド100%<wbr/>他の戦闘員のカード8)ドロー2" },
        { level: 1, cost: 0, description: "他の戦闘員のカードドロー2" },
        {
          level: 2,
          cost: 1,
          description:
            "シールド150%<wbr/>他の戦闘員のカードドロー2<wbr/>そのカードがスキルカードの場合、装填1",
        },
        {
          level: 3,
          cost: 1,
          description:
            "シールド150%<wbr/>他の戦闘員のカードドロー2<wbr/>そのカードのうち1枚は1ターンの間、コスト1減少",
        },
        {
          level: 4,
          cost: 1,
          description: "シールド150%<wbr/>手札の他の戦闘員のスキルカード数に応じて、装填1",
        },
        {
          level: 5,
          cost: 1,
          description:
            "シールド150%<wbr/>手札の他の戦闘員のカードを全て破棄<wbr/>その数に応じて装填1",
        },
      ],
    },
    {
      id: "velonica_hirameki_2",
      name: "決意のペンダント", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.UPGRADE,
      statuses: [],
      imgUrl: "/images/cards/velonica_hirameki_2.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 1, description: "他の戦闘員のスキルカード使用時、装填1" },
        { level: 1, cost: 1, description: "スキルカード使用時、装填1" },
        {
          level: 2,
          cost: 1,
          description:
            "他の戦闘員のスキルカード使用時、装填1<wbr/>3枚使用後に次のターン開始後、超小型バリスタ 1枚生成",
          statuses: [CardStatus.UNIQUE],
        },
        {
          level: 3,
          cost: 1,
          category: CardCategory.SKILL,
          description: "1ターンの間、カード使用時、装填1",
          statuses: [CardStatus.EXHAUST],
        },
        {
          level: 4,
          cost: 1,
          description: "他の戦闘員のスキルカード使用時、装填1<wbr/>50%の確率で装填1追加",
        },
        {
          level: 5,
          cost: 1,
          category: CardCategory.SKILL,
          description: "装填2",
          statuses: [CardStatus.RETAIN, CardStatus.RETRIEVE],
        },
      ],
    },
    {
      id: "velonica_hirameki_3",
      name: "コワルスキー卿", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/velonica_hirameki_3.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 1,
          description: "手札のバリスタ1枚を選択、発動時までダメージ量+100%<wbr/>ドロー1",
        },
        {
          level: 1,
          cost: 1,
          description: "手札のバリスタ1枚を選択、発動時までダメージ量+150%<wbr/>ドロー2",
        },
        { level: 2, cost: 1, description: "ドロー1<wbr/>1ターンの間、バリスタのダメージ量30%増加" },
        { level: 3, cost: 1, description: "ドロー2<wbr/>スキルカードドロー時、バリスタ1枚生成" },
        {
          level: 4,
          cost: 1,
          description: "手札のランダムなバリスタ1枚のダメージ量+250%、発動後消滅",
        },
        {
          level: 5,
          cost: 1,
          description:
            "手札のバリスタ1枚を選択して消滅、バリスタ2枚生成、そのカードのダメージ量を発動時まで25%減少",
        },
      ],
    },
    {
      id: "velonica_hirameki_4",
      name: "爆撃準備", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.UPGRADE,
      statuses: [CardStatus.UNIQUE],
      imgUrl: "/images/cards/velonica_hirameki_4.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 1, description: "装填最大重複1増加<wbr/>装填2" },
      ],
    },
    // Renoa's starting cards
    {
      id: "renoa_starting_1",
      name: "殲滅攻撃", // Fallback: See messages/*.json for translations
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/renoa_starting_1.png",
      hiramekiVariations: [
        { level: 0, cost: 1, description: "ダメージ100%" }, // Fallback
      ],
    },
    {
      id: "renoa_starting_2",
      name: "殲滅攻撃", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/renoa_starting_1.png",
      isBasicCard: true,
      isStartingCard: true,
      hiramekiVariations: [
        { level: 0, cost: 1, description: "ダメージ100%" }, // Fallback
      ],
    },
    {
      id: "renoa_starting_3",
      name: "黒い帳", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/renoa_starting_3.png",
      isBasicCard: true,
      isStartingCard: true,
      hiramekiVariations: [
        { level: 0, cost: 1, description: "シールド100%" }, // Fallback
      ],
    },
    {
      id: "renoa_starting_4",
      name: "嘆きの山びこ", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/renoa_starting_4.png",
      isBasicCard: false,
      isStartingCard: true,
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 1, description: "ダメージ140%<wbr/>鎮魂の弾丸1枚生成" },
        { level: 1, cost: 1, description: "ダメージ140%<wbr/>鎮魂の弾丸2枚生成" },
        {
          level: 2,
          cost: 1,
          description: "ダメージ140%<wbr/>鎮魂の弾丸を1枚生成し、さらに2枚を捨て札に生成",
        },
        {
          level: 3,
          cost: 1,
          description: "ダメージ140%<wbr/>鎮魂の弾丸1枚生成、山札4)の鎮魂の弾丸2枚破棄",
        },
        { level: 4, cost: 1, category: CardCategory.SKILL, description: "鎮魂の弾丸 3枚生成" },
        {
          level: 5,
          cost: 1,
          category: CardCategory.UPGRADE,
          description: "鎮魂の弾丸1枚生成<wbr/>ターン開始時、鎮魂の弾丸1枚を生成",
          statuses: [CardStatus.INITIATION],
        },
      ],
    },
    // Renoa's hirameki cards
    {
      id: "renoa_hirameki_1",
      name: "即刻処刑", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/renoa_hirameki_1.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 1,
          description: "ダメージ180%<wbr/>手札に鎮魂の弾丸がある場合、1枚破棄し、ダメージ量+100%",
        },
        {
          level: 1,
          cost: 1,
          description: "ダメージ270%<wbr/>手札に鎮魂の弾丸がある場合、1枚破棄し、ダメージ量+150%",
        },
        {
          level: 2,
          cost: 1,
          description: "ダメージ220%<wbr/>山札に鎮魂の弾丸がある場合、1枚破棄し、ダメージ量+120%",
        },
        {
          level: 3,
          cost: 1,
          description:
            "ダメージ220%<wbr/>墓地11)に鎮魂の弾丸がある場合、1枚消滅し、ヒット数1回追加",
        },
        {
          level: 4,
          cost: 2,
          description: "ダメージ180%<wbr/>墓地に移動時、ランダムな敵に追加攻撃250%",
        },
        {
          level: 5,
          cost: 1,
          category: CardCategory.UPGRADE,
          description: "ターン終了時、HPが最も低い敵に追加攻撃200%",
        },
      ],
    },
    {
      id: "renoa_hirameki_2",
      name: "漆黒の頌詩", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/renoa_hirameki_2.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 1,
          description: "ダメージ50%×3<wbr/>手札の鎮魂の弾丸の数に応じてダメージ量+20%",
        },
        {
          level: 1,
          cost: 1,
          description: "ダメージ75%×3<wbr/>手札の鎮魂の弾丸の数に応じて、ダメージ+30%",
        },
        {
          level: 2,
          cost: 1,
          category: CardCategory.SKILL,
          description: "山札と墓地から鎮魂の弾丸を3枚まで手札に移動",
        },
        {
          level: 3,
          cost: 1,
          description: "ダメージ50%×3<wbr/>対象に手札の鎮魂の弾丸の数に応じて、標識1",
        },
        {
          level: 4,
          cost: 1,
          description: "ダメージ50%×3<wbr/>1ターンの間 鎮魂の弾丸の追加攻撃のダメージ量100%増加",
        },
        {
          level: 5,
          cost: 1,
          description:
            "ダメージ50%×3<wbr/>墓の鎮魂の弾丸の数を全て消滅、その数に応じてダメージ量を50%増加",
        },
      ],
    },
    {
      id: "renoa_hirameki_3",
      name: "運命を飲み込んだ花", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/renoa_hirameki_3.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 0,
          description: "手札を2枚まで破棄<wbr/>その数に応じて、鎮魂の弾丸を生成",
        },
        {
          level: 1,
          cost: 0,
          description: "手札を3枚まで破棄<wbr/>その数に応じて、鎮魂の弾丸を生成",
        },
        {
          level: 2,
          cost: 1,
          description: "手札の他の戦闘員のカードを全て破棄<wbr/>その数に応じて鎮魂の弾丸 2枚生成",
          statuses: [CardStatus.EXHAUST],
        },
        {
          level: 3,
          cost: 0,
          description:
            "手札を2枚まで破棄<wbr/>捨て札のコスト1につき次に使用するカードダメージ量+40%",
        },
        { level: 4, cost: 1, description: "ドロー2<wbr/>手札に鎮魂の弾丸がある場合、ドロー1追加" },
        { level: 5, cost: 0, description: "手札の全ての鎮魂の弾丸に、回収付与" },
      ],
    },
    {
      id: "renoa_hirameki_4",
      name: "決死の一撃", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [CardStatus.RETAIN],
      imgUrl: "/images/cards/renoa_hirameki_4.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 1,
          description: "ダメージ150%(+0%)<wbr/>鎮魂の弾丸を全て破棄、その数に応じてダメージ+50%",
        },
      ],
    },
    // Hugo's starting cards
    {
      id: "hugo_starting_1",
      name: "ナイフ投げ", // Fallback: See messages/*.json for translations
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/hugo_starting_1.png",
      hiramekiVariations: [
        { level: 0, cost: 1, description: "ダメージ100%" }, // Fallback
      ],
    },
    {
      id: "hugo_starting_2",
      name: "ナイフ投げ", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/hugo_starting_1.png",
      isBasicCard: true,
      isStartingCard: true,
      hiramekiVariations: [
        { level: 0, cost: 1, description: "ダメージ100%" }, // Fallback
      ],
    },
    {
      id: "hugo_starting_3",
      name: "防御システム", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/hugo_starting_3.png",
      isBasicCard: true,
      isStartingCard: true,
      hiramekiVariations: [
        { level: 0, cost: 1, description: "シールド100%" }, // Fallback
      ],
    },
    {
      id: "hugo_starting_4",
      name: "狩猟本能", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.UPGRADE,
      statuses: [CardStatus.INITIATION],
      imgUrl: "/images/cards/hugo_starting_4.png",
      isBasicCard: false,
      isStartingCard: true,
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 0, description: "他の戦闘員が強化またはスキルカード使用時、狩猟の開始1" },
        {
          level: 1,
          cost: 0,
          description: "他の戦闘員が強化またはスキルカード使用時、狩猟の開始1",
          statuses: [],
        },
        {
          level: 2,
          cost: 0,
          description:
            "他の戦闘員が強化またはスキルカード使用時、狩猟の開始1<wbr/>50%の確率で狩猟の開始1追加",
        },
        {
          level: 3,
          cost: 1,
          description:
            "他の戦闘員が強化またはスキルカード使用時、狩猟の開始1<wbr/>狩猟の開始が発動すると対象に挟み撃ち50%",
        },
        {
          level: 4,
          cost: 0,
          category: CardCategory.SKILL,
          description: "手札のスキル数に応じて狩猟の開始",
          statuses: [],
        },
        { level: 5, cost: 1, description: "強化またはスキルカード使用時、狩猟の開始1" },
      ],
    },
    // Hugo's hirameki cards
    {
      id: "hugo_hirameki_1",
      name: "ナイフ投擲", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [CardStatus.HASTE],
      imgUrl: "/images/cards/hugo_hirameki_1.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 1,
          description: "ランダムな敵にダメージ60%×3<wbr/>攻撃した対象の数に応じて、狩猟の開始",
        },
        {
          level: 1,
          cost: 1,
          description: "ランダムな敵にダメージ90%×3<wbr/>攻撃した対象の数に応じて、狩猟の開始",
        },
        { level: 2, cost: 1, description: "ダメージ90%×3<wbr/>狩猟の開始2" },
        {
          level: 3,
          cost: 1,
          description: "ダメージ250%<wbr/>ダメージを与えると、ランダムな味方が対象に挟み撃ち100%",
        },
        {
          level: 4,
          cost: 1,
          description: "ランダムな敵にダメージ90%×3<wbr/>狩猟の開始状態の場合、ダメージ量100%増加",
        },
        {
          level: 5,
          cost: 2,
          category: CardCategory.UPGRADE,
          description:
            "ターン開始時、ランダムな敵にダメージ60%×2<wbr/>攻撃した対象の数に応じて、狩猟の開始",
          statuses: [CardStatus.UNIQUE],
        },
      ],
    },
    {
      id: "hugo_hirameki_2",
      name: "早い解決方法", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [CardStatus.HASTE],
      imgUrl: "/images/cards/hugo_hirameki_2.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 1,
          description: "ダメージ100%×2<wbr/>狩猟の開始状態の場合、攻撃カードを1枚ドロー",
        },
        {
          level: 1,
          cost: 1,
          description: "ダメージ120%×2<wbr/>狩猟の開始状態の場合、攻撃カードを1枚ドロー",
        },
        {
          level: 2,
          cost: 1,
          description: "ダメージ80%×2<wbr/>狩猟の開始状態の場合、ヒット数1回追加",
        },
        { level: 3, cost: 1, description: "ダメージ120%×2<wbr/>狩猟の開始状態の場合、ドロー2" },
        {
          level: 4,
          cost: 1,
          description: "ダメージ100%×3<wbr/>狩猟の開始状態の場合、敵全体の行動カウント1増加",
        },
        {
          level: 5,
          cost: 1,
          description: "ダメージ120%<wbr/>狩猟の開始最大5減少、その数に応じてヒット数1回追加",
        },
      ],
    },
    {
      id: "hugo_hirameki_3",
      name: "ディンゴの遠吠え", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/hugo_hirameki_3.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 1, description: "シールド100%<wbr/>狩猟の開始2" },
        { level: 1, cost: 1, description: "シールド150%<wbr/>狩猟の開始3" },
        {
          level: 2,
          cost: 1,
          description:
            "シールド150%<wbr/>狩猟の開始状態の場合、シールド獲得量+50%<wbr/>狩猟の開始2",
        },
        {
          level: 3,
          cost: 1,
          description: "狩猟の開始獲得時、攻撃カードドロー1（ターンごとに1回）",
        },
        { level: 4, cost: 1, description: "狩猟の開始2<wbr/>連続：狩猟の開始2 追加" },
        { level: 5, cost: 1, description: "狩猟の開始2<wbr/>攻撃カードドロー2" },
      ],
    },
    {
      id: "hugo_hirameki_4",
      name: "万屋のやり方", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.UPGRADE,
      statuses: [CardStatus.UNIQUE],
      imgUrl: "/images/cards/hugo_hirameki_4.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 1, description: "狩猟の開始の追加攻撃ダメージ量40%増加" },
      ],
    },
    // Haru's starting cards
    {
      id: "haru_starting_1",
      name: "アンカー", // Fallback: See messages/*.json for translations
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/haru_starting_1.png",
      hiramekiVariations: [
        { level: 0, cost: 1, description: "ダメージ100%" }, // Fallback
      ],
    },
    {
      id: "haru_starting_2",
      name: "パワーアンカー", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/haru_starting_2.png",
      isBasicCard: true,
      isStartingCard: true,
      hiramekiVariations: [
        { level: 0, cost: 1, description: "ダメージ200%" }, // Fallback
      ],
    },
    {
      id: "haru_starting_3",
      name: "アンカードロップ", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/haru_starting_3.png",
      isBasicCard: true,
      isStartingCard: true,
      hiramekiVariations: [
        { level: 0, cost: 1, description: "シールド100%" }, // Fallback
      ],
    },
    {
      id: "haru_starting_4",
      name: "アンカーシュート", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [CardStatus.PULVERIZE],
      imgUrl: "/images/cards/haru_starting_4.png",
      isBasicCard: false,
      isStartingCard: true,
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 2,
          description: "ダメージ300%<wbr/>このカードの使用数に応じてダメージ量＋80%（最大10）",
        },
        {
          level: 1,
          cost: 2,
          description: "ダメージ400%<wbr/>このカードの使用数に応じてダメージ量＋120%（最大10）",
        },
        { level: 2, cost: 2, description: "ダメージ320%<wbr/>連続：ヒット数1回追加" },
        {
          level: 3,
          cost: 3,
          description:
            "ダメージ350%<wbr/>他の戦闘員のカードを全て破棄、その数に応じてダメージ量＋150%",
          statuses: [CardStatus.RETAIN, CardStatus.PULVERIZE],
        },
        {
          level: 4,
          cost: 2,
          description:
            "ダメージ380%<wbr/>このカードの使用数に応じてダメージ量＋80%（最大10）<wbr/>山札に、このカードを生成（各戦闘2回）",
        },
        {
          level: 5,
          cost: 2,
          description:
            "ダメージ350%<wbr/>このカードの使用数に応じてダメージ量＋80%（最大10）<wbr/>会心攻撃時手札に移動（各ターン1回）",
        },
      ],
    },
    // Haru's hirameki cards
    {
      id: "haru_hirameki_1",
      name: "アンカーポインター", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/haru_hirameki_1.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 0, description: "山札または墓地7)からアンカーシュートを手札に移動" },
        { level: 1, cost: 0, description: "全アンカーシュートに回収付与" },
        {
          level: 2,
          cost: 0,
          description: "山札または墓地からアンカーシュートを手札に移動、そのカードに保存付与",
        },
        {
          level: 3,
          cost: 0,
          description: "山札または墓地からアンカーシュートを手札に移動",
          statuses: [CardStatus.RETRIEVE],
        },
        {
          level: 4,
          cost: 0,
          description:
            "山札または墓地からアンカーシュートを手札に移動、そのカードのダメージが1ターンの間20%増加",
        },
        {
          level: 5,
          cost: 0,
          description:
            "山札または墓地からアンカーシュートを手札に移動、そのカードの会心率が1ターンの間＋25%",
        },
      ],
    },
    {
      id: "haru_hirameki_2",
      name: "パワーチャージ", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/haru_hirameki_2.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 1,
          description: "敵全体にダメージ240%<wbr/>単体対象の場合ダメージ量＋100%",
        },
        {
          level: 1,
          cost: 1,
          description: "敵全体にダメージ320%<wbr/>単体対象の場合ダメージ量＋150%",
        },
        {
          level: 2,
          cost: 1,
          description: "敵全体にダメージ320%",
          statuses: [CardStatus.WEAKNESS_ATTACK],
        },
        {
          level: 3,
          cost: 1,
          description: "敵全体にダメージ270%<wbr/>撃破：このカードをもう1回発動（最大1回）",
        },
        {
          level: 4,
          cost: 1,
          description:
            "敵全体にダメージ270%<wbr/>攻撃した対象の数に応じて次に使用する自分の攻撃カードのダメージ量＋50%",
        },
        {
          level: 5,
          cost: 1,
          description: "敵全体にダメージ320%<wbr/>連続：このカードコスト1に変更",
        },
      ],
    },
    {
      id: "haru_hirameki_3",
      name: "エネルギーチャージ", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [CardStatus.RETAIN],
      imgUrl: "/images/cards/haru_hirameki_3.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 0, description: "1ターンの間自分の攻撃カードダメージ量50%増加" },
        {
          level: 1,
          cost: 0,
          description: "1ターンの間自分の攻撃カードダメージ量50%増加、会心率＋20%",
        },
        {
          level: 2,
          cost: 0,
          description: "次に使用する攻撃カードのダメージ量100%増加、強靭度ダメージ＋2",
        },
        {
          level: 3,
          cost: 2,
          description:
            "1ターンの間、手札の自分の攻撃カード数に応じて自分の攻撃カードダメージ量+70%",
        },
        {
          level: 4,
          cost: 0,
          description: "1ターンの間自分の攻撃カードダメージ量50%増加<wbr/>自分のカードをドロー12)1",
        },
        {
          level: 5,
          cost: 3,
          description: "自分の攻撃カードのダメージ量40%増加",
          statuses: [CardStatus.UNIQUE],
        },
      ],
    },
    {
      id: "haru_hirameki_4",
      name: "クイックリフト", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [CardStatus.RETAIN],
      imgUrl: "/images/cards/haru_hirameki_4.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 0, description: "手札のアンカーシュート<wbr/>ダメージ量80%増加" },
      ],
    },
    // kayron's starting cards
    {
      id: "kayron_starting_1",
      name: "滅", // Fallback: See messages/*.json for translations
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/kayron_starting_1.png",
      hiramekiVariations: [
        { level: 0, cost: 1, description: "ダメージ100%" }, // Fallback
      ],
    },
    {
      id: "kayron_starting_2",
      name: "滅", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/kayron_starting_1.png",
      isBasicCard: true,
      isStartingCard: true,
      hiramekiVariations: [
        { level: 0, cost: 1, description: "ダメージ100%" }, // Fallback
      ],
    },
    {
      id: "kayron_starting_3",
      name: "救", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/kayron_starting_3.png",
      isBasicCard: true,
      isStartingCard: true,
      hiramekiVariations: [
        { level: 0, cost: 1, description: "治癒100%" }, // Fallback
      ],
    },
    {
      id: "kayron_starting_4",
      name: "虚無の残像", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/kayron_starting_4.png",
      isBasicCard: false,
      isStartingCard: true,
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 1, description: "ダメージ240%<wbr/>虚無 2枚生成" },
        { level: 1, cost: 1, description: "ダメージ360%<wbr/>虚無 3枚生成" },
        {
          level: 2,
          cost: 1,
          description: "ダメージ240%<wbr/>虚無2枚生成<wbr/>消滅した虚無数に応じてダメージ量+20%",
        },
        {
          level: 3,
          cost: 1,
          description: "ダメージ240%<wbr/>虚無2枚生成<wbr/>そのカードに蒸発付与",
        },
        { level: 4, cost: "X", description: "ダメージ50%×ダメージ量+150%<wbr/>虚無X+1枚生成" },
        {
          level: 5,
          cost: 0,
          description:
            "ダメージ30%<wbr/>虚無2枚生成<wbr/>今回の戦闘中、生成した虚無数に応じてダメージ量+30%",
        },
      ],
    },
    // Kayron's hirameki cards
    {
      id: "kayron_hirameki_1",
      name: "消滅の烙印", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/kayron_hirameki_1.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 3,
          description: "敵全体にダメージ300%<wbr/>カード消滅時、このカードは1ターンの間コスト1減少",
        },
        {
          level: 1,
          cost: 3,
          description: "敵全体にダメージ450%<wbr/>カード消滅時、このカードは1ターンの間コスト1減少",
        },
        {
          level: 2,
          cost: 3,
          description:
            "ランダムな敵にダメージ300%×2<wbr/>カード消滅時、このカードは1ターンの間コスト1減少",
        },
        {
          level: 3,
          cost: 7,
          description: "敵全体にダメージ500%<wbr/>消滅した虚無数に応じてコスト減少",
        },
        {
          level: 4,
          cost: 1,
          description:
            "敵全体にダメージ200%<wbr/>今回のターンで消滅したカード数に応じてダメージ+40%",
        },
        {
          level: 5,
          cost: 2,
          description:
            "敵全体にダメージ300%<wbr/>このターンに消滅したカードがある場合、敵全体に苦痛3",
        },
      ],
    },
    {
      id: "kayron_hirameki_2",
      name: "ブラックホール", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/kayron_hirameki_2.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 2,
          description: "ダメージ240%<wbr/>消滅した虚無数に応じてダメージ量+40%",
        },
        { level: 1, cost: 2, description: "ダメージ360%<wbr/>手札の虚無2枚発動" },
        {
          level: 2,
          cost: 2,
          description: "ダメージ360%<wbr/>消滅した虚無数に応じてダメージ量+60%",
        },
        {
          level: 3,
          cost: 2,
          description:
            "ランダムな敵にダメージ60%<wbr/>消滅した虚無数に応じてヒット数1回追加（最大5回）",
        },
        {
          level: 4,
          cost: 2,
          description: "ダメージ300%<wbr/>消滅した虚無5枚につき、ヒット数1回追加（最大2回）",
        },
        {
          level: 5,
          cost: 1,
          category: CardCategory.UPGRADE,
          description: "	虚無消滅時、ランダムな敵に固定ダメージ100%",
        },
      ],
    },
    {
      id: "kayron_hirameki_3",
      name: "虚妄の誓約", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.UPGRADE,
      statuses: [CardStatus.UNIQUE],
      imgUrl: "/images/cards/kayron_hirameki_3.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 1,
          description: "虚無生成時、ダメージ、治癒100%効果を持つコスト1の攻撃カードに変更",
        },
        {
          level: 1,
          cost: 1,
          description: "虚無生成時、ダメージ、治癒150%効果を持つコスト1の攻撃カードに変更",
        },
        {
          level: 2,
          cost: 1,
          description: "虚無生成時、ダメージ、治癒100%効果を持つコスト1の攻撃カードに変更",
          statuses: [CardStatus.UNIQUE, CardStatus.INITIATION],
        },
        {
          level: 3,
          cost: 1,
          description: "虚無生成時、ダメージ200%効果を持つコスト1の攻撃カードに変更",
        },
        {
          level: 4,
          cost: 1,
          category: CardCategory.SKILL,
          description: "手札の虚無、状態異常、呪いカードがすべて消滅<wbr/>その数に応じて、ドロー",
          statuses: [CardStatus.EXHAUST, CardStatus.RETAIN],
        },
        { level: 5, cost: 1, description: "虚無カード2枚消滅時、敵全体に苦痛2" },
      ],
    },
    {
      id: "kayron_hirameki_4",
      name: "無憾の鼓動", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/kayron_hirameki_4.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 2,
          description: "ダメージ240%<wbr/>虚無 3生成<wbr/>その数に応じてダメージ+40%",
        },
      ],
    },
    // Yuki's starting cards
    {
      id: "yuki_starting_1",
      name: "長剣斬り", // Fallback: See messages/*.json for translations
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/yuki_starting_1.png",
      hiramekiVariations: [
        { level: 0, cost: 1, description: "ダメージ100%" }, // Fallback
      ],
    },
    {
      id: "yuki_starting_2",
      name: "高速斬り", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/yuki_starting_2.png",
      isBasicCard: true,
      isStartingCard: true,
      hiramekiVariations: [
        { level: 0, cost: 2, description: "ダメージ200%" }, // Fallback
      ],
    },
    {
      id: "yuki_starting_3",
      name: "受け流し", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/yuki_starting_3.png",
      isBasicCard: true,
      isStartingCard: true,
      hiramekiVariations: [
        { level: 0, cost: 1, description: "シールド100%" }, // Fallback
      ],
    },
    {
      id: "yuki_starting_4",
      name: "制圧準備", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/yuki_starting_4.png",
      isBasicCard: false,
      isStartingCard: true,
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 1,
          description:
            "自分の攻撃カードをドロー3)1<wbr/>１ターンの間、そのカードのダメージ量20%増加",
        },
        {
          level: 1,
          cost: 1,
          description: "自分の攻撃カードドロー1<wbr/>1ターンの間、そのカードのダメージ量40%増加",
          statuses: [CardStatus.RETAIN],
        },
        {
          level: 2,
          cost: 1,
          description:
            "自分の攻撃カードドロー1<wbr/>1ターンの間、自分の攻撃カードのダメージ量20%増加",
        },
        {
          level: 3,
          cost: 0,
          description: "自分の攻撃カードドロー2<wbr/>1ターンの間、そのカードのダメージ量20% 減少",
        },
        {
          level: 4,
          cost: 2,
          description:
            "自分の攻撃カードドロー1<wbr/>1ターンの間、そのカードのダメージ量20%増加<wbr/>インスピレーション：自分の攻撃カードドロー1",
        },
        {
          level: 5,
          cost: 2,
          description: "自分の攻撃カードドロー1<wbr/>次のターンの開始時、自分の攻撃カードドロー1",
        },
      ],
    },
    // Yuki's hirameki cards
    {
      id: "yuki_hirameki_1",
      name: "盗み斬り", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/yuki_hirameki_1.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 2,
          description:
            "敵全体ダメージ220%<wbr/>単体対象の場合ダメージ量＋50%<wbr/>インスピレーション：コスト1減少",
        },
        {
          level: 1,
          cost: 2,
          description:
            "敵全体ダメージ330%<wbr/>単体対象の場合ダメージ量＋50%<wbr/>インスピレーション：コスト1減少",
        },
        {
          level: 2,
          cost: 2,
          description:
            "敵全体ダメージ220%<wbr/>単体対象の場合ダメージ量＋50%<wbr/>インスピレーション：コスト2減少",
        },
        {
          level: 3,
          cost: 2,
          description:
            "敵全体ダメージ220%<wbr/>単体対象の場合ダメージ量＋50%<wbr/>インスピレーション：ヒット数1回追加",
        },
        {
          level: 4,
          cost: 2,
          description:
            "ダメージ400%<wbr/>1ターンの間、ドローした自分のカード数に応じて、ダメージ量+150%(最大5)",
          statuses: [CardStatus.RETAIN],
        },
        {
          level: 5,
          cost: 3,
          description:
            "敵全体ダメージ360%<wbr/>このカードの使用時、コスト1減少<wbr/>単体対象の場合ダメージ量＋50%",
        },
      ],
    },
    {
      id: "yuki_hirameki_2",
      name: "騙し討ち", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [CardStatus.RETAIN],
      imgUrl: "/images/cards/yuki_hirameki_2.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 1,
          description:
            "ダメージ180%<wbr/>手札のランダムな自分のカード1枚のインスピレーション効果有効化",
        },
        {
          level: 1,
          cost: 1,
          description: "ダメージ240%<wbr/>手札の自分のカード1枚選択、インスピレーション効果有効化",
        },
        {
          level: 2,
          cost: 1,
          description:
            "ダメージ240%<wbr/>手札のランダムな自分のカード1枚のインスピレーション効果有効化",
          statuses: [CardStatus.RETAIN, CardStatus.RETRIEVE],
        },
        {
          level: 3,
          cost: 1,
          category: CardCategory.SKILL,
          description:
            "手札の自分のカードすべてのインスピレーション効果を有効化</wbr>1ターンの間、自分のインスピレーション効果を有効化したカード使用時、ランダムな敵にダメージ100%",
          statuses: [],
        },
        {
          level: 4,
          cost: 1,
          description: "ダメージ180%<wbr/>インスピレーション効果を持つカードをドロー1",
          statuses: [],
        },
        {
          level: 5,
          cost: 1,
          description: "ダメージ300%<wbr/>インスピレーション：コスト1減少",
          statuses: [],
        },
      ],
    },
    {
      id: "yuki_hirameki_3",
      name: "氷の刃", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.UPGRADE,
      statuses: [CardStatus.UNIQUE],
      imgUrl: "/images/cards/yuki_hirameki_3.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 1,
          description:
            "自分のインスピレーション効果が有効化したカードを使用したとき、敵全体にダメージ90%",
        },
        {
          level: 1,
          cost: 1,
          description:
            "自分のインスピレーション効果が有効化したカードを使用したとき、敵全体にダメージ140%",
        },
        {
          level: 2,
          cost: 0,
          description:
            "自分のインスピレーション効果が有効化したカードを使用したとき、敵全体にダメージ90%",
          statuses: [CardStatus.UNIQUE, CardStatus.INITIATION],
        },
        {
          level: 3,
          cost: 1,
          description:
            "自分のインスピレーション効果が有効化したカードを使用したとき、ランダムな敵にダメージ120% × 2",
        },
        { level: 4, cost: 1, description: "自分のすべての攻撃カードのダメージ量40%増加" },
        {
          level: 5,
          cost: 1,
          description: "ターン開始時、手札のランダムなカード2枚のインスピレーション効果を有効化",
        },
      ],
    },
    {
      id: "yuki_hirameki_4",
      name: "氷山斬り", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/yuki_hirameki_4.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 1,
          description: "敵全体ダメージ180%<wbr/>インスピレーション：ヒット数1回追加",
        },
      ],
    },
    // Chizuru's starting cards
    {
      id: "chizuru_starting_1",
      name: "真月", // Fallback: See messages/*.json for translations
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/chizuru_starting_1.png",
      hiramekiVariations: [
        { level: 0, cost: 1, description: "ダメージ100%" }, // Fallback
      ],
    },
    {
      id: "chizuru_starting_2",
      name: "真月", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/chizuru_starting_1.png",
      isBasicCard: true,
      isStartingCard: true,
      hiramekiVariations: [
        { level: 0, cost: 1, description: "ダメージ100%" }, // Fallback
      ],
    },
    {
      id: "chizuru_starting_3",
      name: "霊魂の保護", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/chizuru_starting_3.png",
      isBasicCard: true,
      isStartingCard: true,
      hiramekiVariations: [
        { level: 0, cost: 1, description: "シールド100%" }, // Fallback
      ],
    },
    {
      id: "chizuru_starting_4",
      name: "業火", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [CardStatus.INITIATION],
      imgUrl: "/images/cards/chizuru_starting_4.png",
      isBasicCard: false,
      isStartingCard: true,
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 1,
          description: "ダメージ100%×2<wbr/>呪縛術6)1<wbr/>呪縛術：ヒット数1回追加",
        },
        {
          level: 1,
          cost: 1,
          description: "ダメージ150%×2<wbr/>呪縛術1<wbr/>呪縛術：ヒット数1回追加",
        },
        {
          level: 2,
          cost: 0,
          description:
            "ダメージ150%<wbr/>呪縛術1<wbr/>呪縛術：次に使用する自分のカードのコスト2減少",
        },
        {
          level: 3,
          cost: 1,
          description: "ダメージ250%<wbr/>呪縛術1<wbr/>呪縛術：ダメージ量150%増加",
        },
        {
          level: 4,
          cost: 0,
          category: CardCategory.SKILL,
          description: "呪縛術1<wbr/>月影1枚生成",
        },
        {
          level: 5,
          cost: 0,
          category: CardCategory.SKILL,
          description: "呪縛術1<wbr/>呪縛術状態の対象を撃破した時、このカードを生成",
          statuses: [CardStatus.INITIATION, CardStatus.EXHAUST],
        },
      ],
    },
    // Chizuru's hirameki cards
    {
      id: "chizuru_hirameki_1",
      name: "月読", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/chizuru_hirameki_1.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 0, description: "次に使用する自分の攻撃カードのヒット数に応じて鬼火3" },
        { level: 1, cost: 0, description: "次に使用する自分の攻撃カードのヒット数に応じて鬼火4" },
        {
          level: 2,
          cost: 0,
          description: "次に使用する自分の攻撃カードのヒット数1回追加、ヒット数にに応じて鬼火2",
        },
        { level: 3, cost: 0, description: "次に使用する月影、月影+のヒット数2回追加" },
        { level: 4, cost: 0, description: "手札の自分の攻撃カード数に応じて、鬼火3" },
        {
          level: 5,
          cost: 1,
          category: CardCategory.UPGRADE,
          description: "自分の攻撃カード使用時、鬼火2",
          statuses: [CardStatus.UNIQUE, CardStatus.LEAD],
        },
      ],
    },
    {
      id: "chizuru_hirameki_2",
      name: "黄昏の結束", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.UPGRADE,
      statuses: [CardStatus.UNIQUE, CardStatus.INITIATION],
      imgUrl: "/images/cards/chizuru_hirameki_2.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 2,
          description:
            "ターン開始時、拘束を獲得<wbr/>ランダムな他の戦闘員のカード1枚、使用時までコスト1減少",
        },
        {
          level: 1,
          cost: 1,
          description: "ターン開始時、拘束を獲得<wbr/>ランダムなカード2枚使用時までコスト1減少",
        },
        {
          level: 2,
          cost: 2,
          description:
            "ターン開始時、拘束を獲得<wbr/>月影+使用時、次に使用するカード1枚使用時までコスト1減少",
        },
        {
          level: 3,
          cost: 2,
          description: "ターン開始時、拘束を獲得<wbr/>ランダムな他の戦闘員のカード2枚発動",
        },
        {
          level: 4,
          cost: 2,
          description: "ターン開始時、拘束を獲得<wbr/>ランダムな主導カード2枚発動",
        },
        {
          level: 5,
          cost: 1,
          description: "ターン開始時、拘束を獲得<wbr/>コストが最も高いカードのコスト2減少",
        },
      ],
    },
    {
      id: "chizuru_hirameki_3",
      name: "鬼狩り", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [CardStatus.HASTE],
      imgUrl: "/images/cards/chizuru_hirameki_3.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 1,
          description: "ダメージ70%×3<wbr/>次に使用する結束カードのダメージ量+80%",
        },
        {
          level: 1,
          cost: 1,
          description: "ダメージ60%×4<wbr/>次に使用する結束カードのダメージ量+100%",
        },
        {
          level: 2,
          cost: 1,
          description: "ダメージ150% × 2<wbr/>次に使用する結束カードのダメージ量+120%",
        },
        {
          level: 3,
          cost: 1,
          description: "ダメージ120%×3<wbr/>月影を除き手札に他のカードがない場合、ヒット数2回追加",
        },
        {
          level: 4,
          cost: 1,
          category: CardCategory.SKILL,
          description: "真月2枚生成<wbr/>そのカードに消滅付与<wbr/>使用時までコスト1減少",
        },
        {
          level: 5,
          cost: 1,
          description: "月影+のダメージ+80%<wbr/>ターン開始時、鬼火4",
          statuses: [CardStatus.UNIQUE],
        },
      ],
    },
    {
      id: "chizuru_hirameki_4",
      name: "月影", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [CardStatus.BIND, CardStatus.RETAIN],
      imgUrl: "/images/cards/chizuru_hirameki_4.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 1, description: "ダメージ80%<wbr/>結束の重複数に応じてダメージ量+40%" },
      ],
    },
    // Narja's starting cards
    {
      id: "narja_starting_1",
      name: "NA：攻撃反応", // Fallback: See messages/*.json for translations
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/narja_starting_1.png",
      hiramekiVariations: [
        { level: 0, cost: 1, description: "防御依存ダメージ100%" }, // Fallback
      ],
    },
    {
      id: "narja_starting_2",
      name: "NA：保護反応", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/narja_starting_2.png",
      isBasicCard: true,
      isStartingCard: true,
      hiramekiVariations: [
        { level: 0, cost: 1, description: "治癒100%" }, // Fallback
      ],
    },
    {
      id: "narja_starting_3",
      name: "NA：保護反応", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/narja_starting_2.png",
      isBasicCard: true,
      isStartingCard: true,
      hiramekiVariations: [
        { level: 0, cost: 1, description: "治癒100%" }, // Fallback
      ],
    },
    {
      id: "narja_starting_4",
      name: "飢餓の枷", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/narja_starting_4.png",
      isBasicCard: false,
      isStartingCard: true,
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 1, description: "感応：貪触4<wbr/>防御依存ダメージ30% x 3" },
        { level: 1, cost: 1, description: "感応：貪触6<wbr/>防御依存ダメージ30% x 4" },
        {
          level: 2,
          cost: 0,
          description:
            "感応：貪触1<wbr/>防御依存ダメージ30% x 2<wbr/>ターン開始時、前のターンで貪食を3回以上発動した場合、手札へ移動",
        },
        {
          level: 3,
          cost: 1,
          description: "防御依存ダメージ50% x 3<wbr/>所持中の貪食4ごとにヒット1回追加(最大3回)",
        },
        {
          level: 4,
          cost: 1,
          category: CardCategory.SKILL,
          description:
            "貪食が最大5減小<wbr/>その数分、次に使用する攻撃カードのダメージ+40%<wbr/>5減小した場合、捕食3",
          statuses: [CardStatus.RETAIN],
        },
        {
          level: 5,
          cost: 0,
          category: CardCategory.SKILL,
          description: "シールド60%<wbr/>貪食が最大3減小<wbr/>その数に応じて繰り返す",
        },
      ],
    },
    // Narja's hirameki cards
    {
      id: "narja_hirameki_1",
      name: "限りなき飢え", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/narja_hirameki_1.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 0,
          description: "次の2回の貪食発動時、手札のランダムなカード1枚が1ターンの間、コスト1減小",
        },
        {
          level: 1,
          cost: 0,
          description:
            "貪食3<wbr/>次の2回の貪食発動時、手札のランダムなカード1枚が1ターンの間、コスト1減小",
        },
        {
          level: 2,
          cost: 0,
          description: "次の2回の貪食発動時、手札のランダムなカード2枚が1ターンの間、コスト1減小",
        },
        {
          level: 3,
          cost: 1,
          category: CardCategory.UPGRADE,
          description:
            "1ターンの間に貪食3回発動時、手札のランダムなカード1枚使用時までコスト1減小(各ターン1回)",
          statuses: [CardStatus.UNIQUE],
        },
        {
          level: 4,
          cost: 0,
          description: "1ターンの間、防御依存ダメージ+100%",
          statuses: [CardStatus.RETAIN],
        },
        {
          level: 5,
          cost: 1,
          description:
            "貪食7<wbr/>1ターンの間、貪食が発動するたびに、次の完全な食事のダメージ量+40%",
          statuses: [CardStatus.LEAD],
        },
      ],
    },
    {
      id: "narja_hirameki_2",
      name: "アクティブコントロール", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/narja_hirameki_2.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 1, description: "貪食が6未満なら、貪食6<wbr/>6以上なら、捕食2" },
        { level: 1, cost: 1, description: "貪食が6未満なら、貪食9<wbr/>6以上なら、捕食3" },
        {
          level: 2,
          cost: 0,
          description:
            "完全な食事が山札にある場合、手札に移動<wbr/>墓地にある場合、1ターンの間、士気3",
        },
        { level: 3, cost: 1, description: "2ターンの間、対象の行動カウントが減少するたびに貪食1" },
        {
          level: 4,
          cost: 1,
          category: CardCategory.UPGRADE,
          description:
            "貪食10<wbr/>攻撃カードを1枚選択<wbr/>そのカードが手札へ移動するたびに、捕食1",
          statuses: [CardStatus.UNIQUE],
        },
        {
          level: 5,
          cost: 1,
          category: CardCategory.UPGRADE,
          description: "基本攻撃カードでヒットするたびに貪食1<wbr/>基本攻撃カードのダメージ量+60%",
          statuses: [CardStatus.UNIQUE],
        },
      ],
    },
    {
      id: "narja_hirameki_3",
      name: "貪食の領域", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/narja_hirameki_3.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 1,
          description:
            "敵全体に防御依存ダメージ100%<wbr/>対象は次の大破時まで、受ける強靱度ダメージ100%増加",
        },
        {
          level: 1,
          cost: 1,
          description:
            "敵全体に防御依存ダメージ100%<wbr/>対象は次の大破時まで、受ける強靱度ダメージ100%増加、大破時、貪食3",
        },
        {
          level: 2,
          cost: 1,
          description:
            "敵全体に防御依存ダメージ100%<wbr/>2ターンの間、対象が受ける防御依存ダメージ+100%",
        },
        {
          level: 3,
          cost: 1,
          description: "敵全体に防御依存ダメージ150%<wbr/>次の5回対象をヒット時治癒40%",
        },
        {
          level: 4,
          cost: 3,
          description: "敵全体に防御依存ダメージ320%<wbr/>貪食と捕食がある場合もう1回発動",
          statuses: [CardStatus.RETAIN],
        },
        {
          level: 5,
          cost: 1,
          category: CardCategory.UPGRADE,
          description: "完全な食事を使用するたびに、治癒200%",
          statuses: [CardStatus.UNIQUE],
        },
      ],
    },
    {
      id: "narja_hirameki_4",
      name: "完全な食事", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [CardStatus.RETAIN, CardStatus.UNIQUE],
      imgUrl: "/images/cards/narja_hirameki_4.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 6,
          description:
            "貪食が減少すると、使用時までコスト1減小、治癒量+30%(最大10)<wbr/>敵全体に防御依存ダメージ160%<wbr/>治癒100%<wbr/>捕食4",
        },
      ],
    },
    // Nia's starting cards
    {
      id: "nia_starting_1",
      name: "ストローク", // Fallback: See messages/*.json for translations
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/nia_starting_1.png",
      hiramekiVariations: [
        { level: 0, cost: 1, description: "ダメージ100%" }, // Fallback
      ],
    },
    {
      id: "nia_starting_2",
      name: "アンプセラピー", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/nia_starting_2.png",
      isBasicCard: true,
      isStartingCard: true,
      hiramekiVariations: [
        { level: 0, cost: 1, description: "治癒100%" }, // Fallback
      ],
    },
    {
      id: "nia_starting_3",
      name: "アンプセラピー", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/nia_starting_2.png",
      isBasicCard: true,
      isStartingCard: true,
      hiramekiVariations: [
        { level: 0, cost: 1, description: "治癒100%" }, // Fallback
      ],
    },
    {
      id: "nia_starting_4",
      name: "Gコード", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/nia_starting_4.png",
      isBasicCard: false,
      isStartingCard: true,
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 1, description: "デシベル2<wbr/>山札の一番上のカードを1枚発動" },
        {
          level: 1,
          cost: 1,
          description: "デシベル2<wbr/>山札の一番上のカードを3枚確認、1枚選択し発動",
        },
        {
          level: 2,
          cost: 1,
          description:
            "デシベル2<wbr/>山札の一番上のカードを1枚発動<wbr/>そのカードのコストに応じてデシベル",
        },
        {
          level: 3,
          cost: 1,
          description:
            "デシベル2<wbr/>山札の一番上のカードを所有中の戦闘員が、ランダムな敵に追加攻撃6)120%<wbr/>そのカードが発動",
        },
        { level: 4, cost: 1, description: "デシベル3<wbr/>山札の一番上のカードを3枚破棄" },
        {
          level: 5,
          cost: 2,
          description:
            "山札の一番上のカードを1枚発動<wbr/>デシベル状態ならデシベル1減少、1枚追加で発動",
        },
      ],
    },
    // Nia's hirameki cards
    {
      id: "nia_hirameki_1",
      name: "アクセントミュート", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/nia_hirameki_1.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 1,
          description:
            "コストが最も高いカードを1枚破棄<wbr/>そのカードを所有中の戦闘員はランダムな敵に追加攻撃150%",
        },
        {
          level: 1,
          cost: 1,
          description:
            "ランダムなカードを1枚破棄<wbr/>そのカードを所有中の戦闘員はランダムな敵に追加攻撃250%",
        },
        {
          level: 2,
          cost: 1,
          description: "破棄1<wbr/>そのカードを所有中の戦闘員はランダムな敵に追加攻撃200%",
        },
        { level: 3, cost: 1, description: "治癒150%<wbr/>コストが最も低いカードを1枚発動" },
        {
          level: 4,
          cost: 2,
          category: CardCategory.UPGRADE,
          description:
            "ターン開始時、破棄1<wbr/>そのカードを所有中の戦闘員はランダムな敵に追加攻撃150%",
        },
        {
          level: 5,
          cost: 1,
          description:
            "	コストが最も高いカードを全て破棄<wbr/>そのカードを所有中の戦闘員はランダムな敵に追加攻撃100%",
        },
      ],
    },
    {
      id: "nia_hirameki_2",
      name: "ソウルリーフ", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [CardStatus.RETAIN],
      imgUrl: "/images/cards/nia_hirameki_2.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 1,
          description: "治癒120%<wbr/>1ターンの間カードを破棄したときデシベル1、弾力1",
        },
        {
          level: 1,
          cost: 2,
          description: "治癒200%<wbr/>デシベル2、弾力2<wbr/>破棄されるときにも発動",
          statuses: [],
        },
        {
          level: 2,
          cost: 1,
          description: "治癒150%<wbr/>1ターンの間、手札のカードを破棄した時、治癒100%、デシベル1",
        },
        {
          level: 3,
          cost: 2,
          description:
            "1ターンの間、手札のカードを破棄した時、そのカードを所有中の戦闘員はランダムな敵に追加攻撃100%",
        },
        {
          level: 4,
          cost: 2,
          description: "治癒200%<wbr/>デシベル2<wbr/>次に発動するデシベルの効果が1回追加で発動",
          statuses: [],
        },
        {
          level: 5,
          cost: 2,
          category: CardCategory.UPGRADE,
          description: "カードを破棄した時、デシベル1、弾力1",
          statuses: [],
        },
      ],
    },
    {
      id: "nia_hirameki_3",
      name: "アダジオ", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/nia_hirameki_3.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 0,
          description: "ドロー1<wbr/>破棄1<wbr/>この効果で破棄されたカードを山札の上に移動",
        },
        {
          level: 1,
          cost: 0,
          description: "ドロー2<wbr/>破棄2<wbr/>この効果で破棄されたカードを山札の上に移動",
        },
        {
          level: 2,
          cost: 0,
          description:
            "ドロー1<wbr/>1枚まで破棄<wbr/>破棄した場合、消滅が付与されたアダジオ1枚を生成",
        },
        {
          level: 3,
          cost: 1,
          description:
            "ドロー1<wbr/>そのカードのコストに応じて、デシベル1<wbr/>破棄1<wbr/>そのカードのコストに応じて、治癒100%",
        },
        {
          level: 4,
          cost: 3,
          description:
            "山札の一番上のカードを2枚破棄<wbr/>ドロー2<wbr/>保持しているデシベルの数に応じて、コスト1減少",
        },
        {
          level: 5,
          cost: 0,
          description: "破棄1<wbr/>そのカードを所有した戦闘員カードを2枚ドロー",
        },
      ],
    },
    {
      id: "nia_hirameki_4",
      name: "ニアの好奇心", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/nia_hirameki_4.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 1,
          description: "山札のランダムなカード3枚を確認<wbr/>1枚選択してドロー<wbr/>残りは破棄",
        },
      ],
    },
    // Selena's starting cards
    {
      id: "selena_starting_1",
      name: "交戦射撃", // Fallback: See messages/*.json for translations
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/selena_starting_1.png",
      hiramekiVariations: [
        { level: 0, cost: 1, description: "ダメージ100%" }, // Fallback
      ],
    },
    {
      id: "selena_starting_2",
      name: "交戦射撃", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/selena_starting_1.png",
      isBasicCard: true,
      isStartingCard: true,
      hiramekiVariations: [
        { level: 0, cost: 1, description: "ダメージ100%" }, // Fallback
      ],
    },
    {
      id: "selena_starting_3",
      name: "緊急遮蔽", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/selena_starting_3.png",
      isBasicCard: true,
      isStartingCard: true,
      hiramekiVariations: [
        { level: 0, cost: 1, description: "シールド100%" }, // Fallback
      ],
    },
    {
      id: "selena_starting_4",
      name: "高倍率照準器", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/selena_starting_4.png",
      isBasicCard: false,
      isStartingCard: true,
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 1, description: "標識2" },
        { level: 1, cost: 1, description: "標識2<wbr/>対象が攻撃行動予告状態の場合、標識2追加" },
        {
          level: 2,
          cost: 1,
          category: CardCategory.UPGRADE,
          description: "自分の攻撃カード使用時、対象に標識1",
        },
        { level: 3, cost: 1, description: "標識2<wbr/>1ターンの間、標識ダメージ量+50%" },
        {
          level: 4,
          cost: 0,
          description: "1ターンの間、他の戦闘員の攻撃カード使用時、対象に挟み撃ち100%",
        },
        {
          level: 5,
          cost: 1,
          category: CardCategory.UPGRADE,
          description: "ターン開始時、敵全体に標識1",
        },
      ],
    },
    // Selena's hirameki cards
    {
      id: "selena_hirameki_1",
      name: "目標捕捉", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/selena_hirameki_1.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 1, description: "ダメージ150%<wbr/>感応：ランダムな敵に標識1" },
        { level: 1, cost: 1, description: "ダメージ100%<wbr/>感応：ランダムな敵にダメージ200%" },
        {
          level: 2,
          cost: 1,
          description: "ダメージ150%<wbr/>標識2<wbr/>対象が標識状態の場合、標識2追加",
        },
        {
          level: 3,
          cost: 1,
          category: CardCategory.SKILL,
          description: "シールド150%<wbr/>敵全体標識2",
        },
        {
          level: 4,
          cost: 1,
          category: CardCategory.SKILL,
          description: "シールド150%<wbr/>感応：ドロー1",
        },
        {
          level: 5,
          cost: 1,
          category: CardCategory.UPGRADE,
          description: "大破時、対象に挟み撃ち200%",
        },
      ],
    },
    {
      id: "selena_hirameki_2",
      name: "ドローン爆撃", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/selena_hirameki_2.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 1, description: "敵全体にダメージ120%、情熱弱点1" },
        { level: 1, cost: 1, description: "敵全体にダメージ120%、情熱弱点2" },
        { level: 2, cost: 1, description: "敵全体にダメージ120%<wbr/>連続：敵全体に標識2" },
        {
          level: 3,
          cost: 0,
          description:
            "敵全体にダメージ120%<wbr/>今回のターンで使用した情熱攻撃カード数に応じて、ダメージ量+40%",
        },
        {
          level: 4,
          cost: 1,
          category: CardCategory.SKILL,
          description: "1ターンの間、弱点攻撃時、対象に挟み撃ち100%",
        },
        {
          level: 5,
          cost: 1,
          category: CardCategory.UPGRADE,
          description: "情熱攻撃カード使用時、対象に挟み撃ち50%",
        },
      ],
    },
    {
      id: "selena_hirameki_3",
      name: "戦術機動", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/selena_hirameki_3.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 1, description: "シールド150%<wbr/>強靭度12)ダメージ2" },
        { level: 1, cost: 1, description: "シールド225%<wbr/>強靭度ダメージ3" },
        {
          level: 2,
          cost: 1,
          category: CardCategory.ATTACK,
          description: "ダメージ150%<wbr/>このカードの強靭度ダメージ150%増加",
        },
        {
          level: 3,
          cost: 1,
          description: "シールド225%<wbr/>強靭度ダメージ2<wbr/>大破状態の敵標識2",
        },
        {
          level: 4,
          cost: 1,
          description: "大破状態の場合、強靭度再チャージ",
          statuses: [CardStatus.RETAIN],
        },
        { level: 5, cost: 1, description: "敵全体に強靭度ダメージ1、標識1" },
      ],
    },
    {
      id: "selena_hirameki_4",
      name: "狙撃手の領域", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.UPGRADE,
      statuses: [CardStatus.UNIQUE],
      imgUrl: "/images/cards/selena_hirameki_4.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 1, description: "標識ダメージ量+80%" },
      ],
    },
    // Tressa's starting cards
    {
      id: "tressa_starting_1",
      name: "短剣投てき", // Fallback: See messages/*.json for translations
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/tressa_starting_1.png",
      hiramekiVariations: [
        { level: 0, cost: 1, description: "ダメージ100%" }, // Fallback
      ],
    },
    {
      id: "tressa_starting_2",
      name: "短剣投てき", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/tressa_starting_1.png",
      isBasicCard: true,
      isStartingCard: true,
      hiramekiVariations: [
        { level: 0, cost: 1, description: "ダメージ100%" }, // Fallback
      ],
    },
    {
      id: "tressa_starting_3",
      name: "闇の手招き", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/tressa_starting_3.png",
      isBasicCard: true,
      isStartingCard: true,
      hiramekiVariations: [
        { level: 0, cost: 1, description: "治癒100%" }, // Fallback
      ],
    },
    {
      id: "tressa_starting_4",
      name: "短剣抜刀", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/tressa_starting_4.png",
      isBasicCard: false,
      isStartingCard: true,
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 1, description: "影の短剣を2枚生成" },
        { level: 1, cost: 0, description: "影の短剣を2枚生成" },
        { level: 2, cost: 1, description: "影の短剣を3枚生成" },
        {
          level: 3,
          cost: 1,
          category: CardCategory.UPGRADE,
          description: "影の短剣を1枚生成<wbr/>ターン開始時、影の短剣を1枚生成",
        },
        {
          level: 4,
          cost: 1,
          description: "影の短剣を2枚生成<wbr/>生成された影の短剣の苦痛付与効果が2増加",
        },
        { level: 5, cost: 1, description: "影の短剣を4枚生成", statuses: [CardStatus.EXHAUST] },
      ],
    },
    // Tressa's hirameki cards
    {
      id: "tressa_hirameki_1",
      name: "呪い付与", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/tressa_hirameki_1.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 0, description: "1ターンの間、攻撃カード使用時、対象に苦痛1" },
        { level: 1, cost: 0, description: "1ターンの間、カード使用時、ランダムな敵に苦痛1" },
        { level: 2, cost: 0, description: "2ターンの間、攻撃カード使用時、対象に苦痛1" },
        { level: 3, cost: 1, description: "ランダムな敵に、苦痛4×2", statuses: [CardStatus.LEAD] },
        {
          level: 4,
          cost: 1,
          description: "敵全体苦痛2<wbr/>ターン開始時、敵全体に、苦痛2",
          statuses: [CardStatus.INITIATION],
        },
        { level: 5, cost: 2, description: "カードで苦痛付与時、対象に苦痛1追加" },
      ],
    },
    {
      id: "tressa_hirameki_2",
      name: "影装填", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/tressa_hirameki_2.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 2, description: "治癒100%<wbr/>上級影の短剣1枚生成" },
        {
          level: 1,
          cost: 1,
          category: CardCategory.ATTACK,
          description:
            "敵全体にダメージ80%<wbr/>苦痛2<wbr/>手札の影の短剣を全て消滅、その数に応じて繰り返す",
          statuses: [CardStatus.RETAIN],
        },
        { level: 2, cost: 0, description: "治癒150%<wbr/>上級影の短剣1枚生成" },
        {
          level: 3,
          cost: "X",
          description: "治癒100%xX<wbr/>影の短剣、上級影の短剣のうちランダムにX枚生成",
        },
        {
          level: 4,
          cost: 1,
          description: "全ての影の短剣消滅<wbr/>その数に応じて、上級影の短剣を生成",
        },
        {
          level: 5,
          cost: 1,
          description: "カードを全て破棄<wbr/>その数に応じて、影の短剣を生成",
          statuses: [CardStatus.EXHAUST2],
        },
      ],
    },
    {
      id: "tressa_hirameki_3",
      name: "急所攻撃", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/tressa_hirameki_3.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 2,
          description: "ダメージ80%×3<wbr/>対象が苦痛状態の場合、ダメージ量+50%",
          statuses: [CardStatus.LEAD],
        },
        { level: 1, cost: 2, description: "ダメージ150%×3" },
        {
          level: 2,
          cost: 2,
          description: "ダメージ120%×3<wbr/>対象が苦痛状態の場合、ダメージ量+70%",
        },
        { level: 3, cost: 1, description: "ダメージ80%×3<wbr/>苦痛2～6" },
        {
          level: 4,
          cost: 2,
          description: "ダメージ200%×2<wbr/>対象の苦痛3 以上の場合、1回さらに発動",
        },
        {
          level: 5,
          cost: 2,
          description: "ダメージ150%×3<wbr/>対象の苦痛数に応じて、ダメージ量+10%",
        },
      ],
    },
    {
      id: "tressa_hirameki_4",
      name: "呪い切り落とし", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/tressa_hirameki_4.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 1, description: "対象が所持中の自分の苦痛発動" },
      ],
    },
    // Amir's starting cards
    {
      id: "amir_starting_1",
      name: "レイピア", // Fallback: See messages/*.json for translations
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/amir_starting_1.png",
      hiramekiVariations: [
        { level: 0, cost: 1, description: "防御依存ダメージ100%" }, // Fallback
      ],
    },
    {
      id: "amir_starting_2",
      name: "レイピア", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/amir_starting_1.png",
      isBasicCard: true,
      isStartingCard: true,
      hiramekiVariations: [
        { level: 0, cost: 1, description: "防御依存ダメージ100%" }, // Fallback
      ],
    },
    {
      id: "amir_starting_3",
      name: "鋼のバリア", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/amir_starting_3.png",
      isBasicCard: true,
      isStartingCard: true,
      hiramekiVariations: [
        { level: 0, cost: 1, description: "シールド100%" }, // Fallback
      ],
    },
    {
      id: "amir_starting_4",
      name: "ホバリングメタル", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/amir_starting_4.png",
      isBasicCard: false,
      isStartingCard: true,
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 1, description: "ダメージ減少3<wbr/>金属化2" },
        { level: 1, cost: 1, description: "ダメージ減少3<wbr/>金属化4" },
        { level: 2, cost: 1, description: "ダメージ減少2<wbr/>金属化2<wbr/>反撃2" },
        {
          level: 3,
          cost: 2,
          description: "ダメージ減少3<wbr/>金属化3",
          statuses: [CardStatus.CELESTIAL],
        },
        {
          level: 4,
          cost: 1,
          description: "ダメージ減少3<wbr/>金属化5",
          statuses: [CardStatus.EXHAUST],
        },
        {
          level: 5,
          cost: 1,
          category: CardCategory.UPGRADE,
          description: "金属化2<wbr/>ターン開始時、金属化1",
        },
      ],
    },
    // Amir's hirameki cards
    {
      id: "amir_hirameki_1",
      name: "メタルピアス", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/amir_hirameki_1.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 1,
          description: "防御依存ダメージ90%×2<wbr/>金属化状態の場合、金属化1減少、脆弱2",
        },
        {
          level: 1,
          cost: 1,
          description:
            "防御依存ダメージ110%×2<wbr/>金属化状態の場合、金属化1減少、ヒット数1回追加、脆弱2",
        },
        {
          level: 2,
          cost: 1,
          description: "防御依存ダメージ200%<wbr/>金属化、最大2減少、その数に応じてダメージ量+150%",
        },
        { level: 3, cost: 1, description: "防御依存ダメージ90%×2<wbr/>脆弱1<wbr/>金属化2" },
        {
          level: 4,
          cost: 2,
          description: "防御依存ダメージ110%×2<wbr/>脆弱1<wbr/>回復時、1ターンの間、コスト1減少",
        },
        {
          level: 5,
          cost: 1,
          description: "防御依存ダメージ110%×2<wbr/>金属化状態の場合、金属化1減少、脆弱2、弱体化2",
        },
      ],
    },
    {
      id: "amir_hirameki_2",
      name: "金属抽出", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/amir_hirameki_2.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 1, description: "金属化2<wbr/>1ターンの間、決意1" },
        {
          level: 1,
          cost: 1,
          description: "金属化2<wbr/>1ターンの間、スキルカードのシールド獲得量30%増加",
        },
        { level: 2, cost: 1, description: "金属化3<wbr/>1ターンの間、決意3" },
        {
          level: 3,
          cost: 1,
          description: "金属化2<wbr/>1ターンの間、スキルカード使用時、金属化1（最大2回）",
        },
        {
          level: 4,
          cost: 2,
          description: "金属化2<wbr/>1ターンの間、決意3",
          statuses: [CardStatus.CELESTIAL],
        },
        { level: 5, cost: 1, description: "金属化3<wbr/>1ターンの間、金属化のダメージ量+30%" },
      ],
    },
    {
      id: "amir_hirameki_3",
      name: "鋼鉄の嵐", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/amir_hirameki_3.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 2,
          description:
            "敵全体に防御依存ダメージ200%<wbr/>1ターンの間、金属化の対象が敵全体に適用、ダメージ量+20%",
        },
        {
          level: 1,
          cost: 2,
          description:
            "敵全体に防御依存ダメージ200%<wbr/>1ターンの間、金属化の対象が敵全体に適用、ダメージ量+60%",
        },
        {
          level: 2,
          cost: 2,
          description:
            "敵全体に防御依存ダメージ200%<wbr/>1ターンの間、金属化効果のヒット数1回追加、ダメージ量+50%",
        },
        {
          level: 3,
          cost: 2,
          category: CardCategory.UPGRADE,
          description:
            "敵全体に防御依存ダメージ200%<wbr/>ターン終了時、金属化最大2減少、その数に応じて敵全体防御依存ダメージ120%",
        },
        {
          level: 4,
          cost: 2,
          description:
            "敵全体に防御依存ダメージ80%×4<wbr/>1ターンの間、金属化の対象が敵全体に適用、ダメージ量+20%",
        },
        {
          level: 5,
          cost: 2,
          description:
            "敵全体に防御依存ダメージ100%×3<wbr/>金属化、最大2減少、その数に応じてヒット数1回追加",
        },
      ],
    },
    {
      id: "amir_hirameki_4",
      name: "アイアンスキン", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [CardStatus.EXHAUST, CardStatus.FINALE],
      imgUrl: "/images/cards/amir_hirameki_4.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 1,
          description:
            "1ターンの間、受けるダメージ量20%減少<wbr/>金属化5)最大4減少<wbr/>その数に応じてダメージ量20%追加減少",
        },
      ],
    },
    // Lucas's starting cards
    {
      id: "lucas_starting_1",
      name: "マシンガン", // Fallback: See messages/*.json for translations
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/lucas_starting_1.png",
      hiramekiVariations: [
        { level: 0, cost: 1, description: "ダメージ100%" }, // Fallback
      ],
    },
    {
      id: "lucas_starting_2",
      name: "マシンガン", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/lucas_starting_1.png",
      isBasicCard: true,
      isStartingCard: true,
      hiramekiVariations: [
        { level: 0, cost: 1, description: "ダメージ100%" }, // Fallback
      ],
    },
    {
      id: "lucas_starting_3",
      name: "防護焼夷弾", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/lucas_starting_3.png",
      isBasicCard: true,
      isStartingCard: true,
      hiramekiVariations: [
        { level: 0, cost: 1, description: "シールド100%" }, // Fallback
      ],
    },
    {
      id: "lucas_starting_4",
      name: "大容量マガジン", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.UPGRADE,
      statuses: [CardStatus.LEAD],
      imgUrl: "/images/cards/lucas_starting_4.png",
      isBasicCard: false,
      isStartingCard: true,
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 1, description: "ターン開始時、ランチャー弾丸1枚生成" },
        {
          level: 1,
          cost: 0,
          description: "ターン開始時、ランチャー弾丸1枚生成",
          statuses: [CardStatus.INITIATION],
        },
        { level: 2, cost: 1, description: "ターン開始時、ランチャー弾丸2枚生成" },
        {
          level: 3,
          cost: 1,
          description:
            "ターン開始時、ランチャー弾丸1枚生成、50%の確率で1ターンの間、そのカードのコスト1減少",
        },
        {
          level: 4,
          cost: 1,
          description: "ターン開始時、ランチャー弾丸1枚生成<wbr/>50%の確率でドロー1",
        },
        { level: 5, cost: 1, description: "ランチャー弾丸5枚生成", statuses: [CardStatus.EXHAUST] },
      ],
    },
    // Lucas's hirameki cards
    {
      id: "lucas_hirameki_1",
      name: "S.S.S", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/lucas_hirameki_1.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 1,
          description: "ダメージ100%<wbr/>1ターンの間、弾丸カードのダメージ量+40%",
        },
        {
          level: 1,
          cost: 1,
          description: "ダメージ200%<wbr/>1ターンの間、弾丸カードのダメージ量+40%",
        },
        {
          level: 2,
          cost: 1,
          category: CardCategory.SKILL,
          description: "2ターンの間、弾丸カードのダメージ量+40%",
        },
        {
          level: 3,
          cost: 1,
          description: "ダメージ150%<wbr/>手札の弾丸カード数に応じてダメージ量+60%",
        },
        {
          level: 4,
          cost: 1,
          description: "ダメージ150%<wbr/>次に使用する弾丸カードのダメージ量+120%",
        },
        {
          level: 5,
          cost: 1,
          description:
            "ダメージ100%<wbr/>1ターンの間弾丸カード使用時、ランダムな敵に固定ダメージ50%",
        },
      ],
    },
    {
      id: "lucas_hirameki_2",
      name: "フラメンヴェルファー", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/lucas_hirameki_2.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 2, description: "敵全体にダメージ180%<wbr/>ドロー1<wbr/>破棄1" },
        {
          level: 1,
          cost: 2,
          description:
            "敵全体にダメージ180%<wbr/>ドロー1<wbr/>破棄2<wbr/>破棄した数に応じて、ランチャー弾丸生成",
        },
        { level: 2, cost: 2, description: "敵全体にダメージ315%<wbr/>ドロー1<wbr/>破棄1" },
        {
          level: 3,
          cost: 2,
          description: "敵全体にダメージ270%<wbr/>会心攻撃時、敵全体にダメージ150%",
        },
        {
          level: 4,
          cost: 2,
          description:
            "手札の弾丸カードを2枚まで消滅<wbr/>敵全体にダメージ270%<wbr/>消滅したカード数に応じて、ダメージ量+50%増加",
        },
        {
          level: 5,
          cost: 2,
          description: "敵全体にダメージ270%<wbr/>攻撃した対象の数に応じて、ランチャー弾丸生成",
        },
      ],
    },
    {
      id: "lucas_hirameki_3",
      name: "閃光弾", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/lucas_hirameki_3.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 1,
          description:
            "敵全体にダメージ120%<wbr/>弱体化2<wbr/>対象がシールド保持中の場合、ダメージ量+50%",
        },
        {
          level: 1,
          cost: 1,
          description:
            "敵全体にダメージ180%<wbr/>弱体化2<wbr/>対象がシールド保持中の場合、ダメージ量+75%",
        },
        {
          level: 2,
          cost: 1,
          category: CardCategory.SKILL,
          description: "1ターンの間、シールドを保持中の対象をヒット時、ダメージ量+50%",
        },
        {
          level: 3,
          cost: 1,
          description: "敵全体にダメージ180%<wbr/>情熱弱点2",
          statuses: [CardStatus.RETAIN],
        },
        {
          level: 4,
          cost: 1,
          description:
            "敵全体にダメージ180%<wbr/>標識2<wbr/>対象がシールド保持中の場合、ダメージ量+50%",
        },
        {
          level: 5,
          cost: 1,
          category: CardCategory.UPGRADE,
          description: "シールドを保持中の対象をヒット時、ダメージ量30%増加",
        },
      ],
    },
    {
      id: "lucas_hirameki_4",
      name: "R.P.G-7", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.UPGRADE,
      statuses: [],
      imgUrl: "/images/cards/lucas_hirameki_4.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 1,
          description:
            "弾丸2)カード消滅(このカードは使用後、消滅済みカードに移動))時、敵全体固定ダメージ3)40%",
        },
      ],
    },
    // Maribell's starting cards
    {
      id: "maribell_starting_1",
      name: "シェルターキック", // Fallback: See messages/*.json for translations
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/maribell_starting_1.png",
      hiramekiVariations: [
        { level: 0, cost: 1, description: "防御依存ダメージ100%" }, // Fallback
      ],
    },
    {
      id: "maribell_starting_2",
      name: "シェルターディフェンス", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/maribell_starting_2.png",
      isBasicCard: true,
      isStartingCard: true,
      hiramekiVariations: [
        { level: 0, cost: 1, description: "シールド100%" }, // Fallback
      ],
    },
    {
      id: "maribell_starting_3",
      name: "シェルターホールド", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/maribell_starting_3.png",
      isBasicCard: true,
      isStartingCard: true,
      hiramekiVariations: [
        { level: 0, cost: 1, description: "シールド200%" }, // Fallback
      ],
    },
    {
      id: "maribell_starting_4",
      name: "猪突猛進", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [CardStatus.PULVERIZE],
      imgUrl: "/images/cards/maribell_starting_4.png",
      isBasicCard: false,
      isStartingCard: true,
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 1, description: "防御依存ダメージ140%<wbr/>反撃1" },
        { level: 1, cost: 1, description: "防御依存ダメージ210%<wbr/>ダメージを与えると反撃1追加" },
        { level: 2, cost: 1, description: "防御依存ダメージ140%<wbr/>反撃2" },
        {
          level: 3,
          cost: 2,
          description: "敵全体に防御依存ダメージ210%<wbr/>ダメージを与えた対象に応じて反撃獲得",
        },
        {
          level: 4,
          cost: 1,
          description: "防御依存ダメージ210%<wbr/>所持中のシールドの30%分ダメージ量増加",
        },
        {
          level: 5,
          cost: 2,
          category: CardCategory.UPGRADE,
          description: "ターン終了時、反撃1、ランダムな敵に防御依存ダメージ210%",
          statuses: [],
        },
      ],
    },
    // Maribell's hirameki cards
    {
      id: "maribell_hirameki_1",
      name: "マリベルシェルターMK.Ⅱ", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [CardStatus.PULVERIZE],
      imgUrl: "/images/cards/maribell_hirameki_1.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 1,
          description:
            "防御依存ダメージ100%<wbr/>与ダメージ分、固定シールドを獲得（最大HPの20%をこえることはできない）",
        },
        {
          level: 1,
          cost: 1,
          description:
            "敵全体に防御依存ダメージ100%<wbr/>与ダメージ分、固定シールドを獲得（最大HPの20%をこえることはできない",
        },
        {
          level: 2,
          cost: 1,
          description:
            "防御依存ダメージ150%<wbr/>与ダメージ分、固定シールドを獲得（最大HPの20%をこえることはできない）",
        },
        {
          level: 3,
          cost: 2,
          description:
            "防御依存ダメージ280%<wbr/>与ダメージ分、固定シールドを獲得（最大HPの20%をこえることはできない）",
        },
        {
          level: 4,
          cost: 2,
          description: "防御依存ダメージ150%<wbr/>自分の反撃数に応じてダメージ量+50%",
        },
        {
          level: 5,
          cost: 0,
          description:
            "防御依存ダメージ100%<wbr/>与ダメージ分、固定シールドを獲得（最大HPの20%をこえることはできない）",
          statuses: [CardStatus.EXHAUST],
        },
      ],
    },
    {
      id: "maribell_hirameki_2",
      name: "ウルブスドーム", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.UPGRADE,
      statuses: [],
      imgUrl: "/images/cards/maribell_hirameki_2.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 1, description: "反撃2<wbr/>ターン開始時、反撃1" },
        {
          level: 1,
          cost: 0,
          description: "反撃2<wbr/>ターン開始時、反撃1",
          statuses: [CardStatus.INITIATION],
        },
        { level: 2, cost: 1, description: "反撃2<wbr/>ターン開始時、反撃1、固定シールド50%" },
        { level: 3, cost: 1, description: "反撃2<wbr/>ターン開始時、反撃2" },
        {
          level: 4,
          cost: 0,
          category: CardCategory.SKILL,
          description: "反撃2<wbr/>1ターンの間、決意2",
        },
        {
          level: 5,
          cost: 2,
          description: "ターン開始時、反撃2、自分の反撃ダメージ量+20%",
          statuses: [CardStatus.LEAD],
        },
      ],
    },
    {
      id: "maribell_hirameki_3",
      name: "あーそうなんだ", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/maribell_hirameki_3.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 1, description: "シールド100%<wbr/>反撃1<wbr/>敵全体弱体化1" },
        { level: 1, cost: 1, description: "シールド150%<wbr/>反撃1<wbr/>敵全体弱体化2" },
        { level: 2, cost: 1, description: "シールド150%<wbr/>反撃2" },
        { level: 3, cost: 1, description: "反撃2<wbr/>敵全体弱体化2" },
        {
          level: 4,
          cost: 1,
          category: CardCategory.UPGRADE,
          description: "ターン終了時、HPが最も低い敵に所持中のシールドの50%分固定ダメージ",
        },
        {
          level: 5,
          cost: 1,
          category: CardCategory.UPGRADE,
          description: "ターン開始時、自分の反撃数に応じて固定シールド25%",
          statuses: [CardStatus.UNIQUE],
        },
      ],
    },
    {
      id: "maribell_hirameki_4",
      name: "シェルターストライク", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [CardStatus.PULVERIZE],
      imgUrl: "/images/cards/maribell_hirameki_4.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 1, description: "保有しているシールドに応じて固定ダメージ" },
      ],
    },
    // Mika's starting cards
    {
      id: "mika_starting_1",
      name: "水の矢", // Fallback: See messages/*.json for translations
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/mika_starting_1.png",
      hiramekiVariations: [
        { level: 0, cost: 1, description: "ダメージ100%" }, // Fallback
      ],
    },
    {
      id: "mika_starting_2",
      name: "水のバリア", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/mika_starting_2.png",
      isBasicCard: true,
      isStartingCard: true,
      hiramekiVariations: [
        { level: 0, cost: 1, description: "治癒100%" }, // Fallback
      ],
    },
    {
      id: "mika_starting_3",
      name: "水のバリア", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/mika_starting_2.png",
      isBasicCard: true,
      isStartingCard: true,
      hiramekiVariations: [
        { level: 0, cost: 1, description: "治癒100%" }, // Fallback
      ],
    },
    {
      id: "mika_starting_4",
      name: "水の根源", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/mika_starting_4.png",
      isBasicCard: false,
      isStartingCard: true,
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 0, description: "治癒100%<wbr/>アクションポイント1獲得" },
        { level: 1, cost: 0, description: "治癒150%<wbr/>アクションポイント1獲得<wbr/>波1" },
        {
          level: 2,
          cost: 1,
          description:
            "	治癒150%<wbr/>アクションポイント2獲得<wbr/>回復時、1ターンの間、コスト1減少",
        },
        {
          level: 3,
          cost: 0,
          description:
            "治癒150%<wbr/>アクションポイント1獲得<wbr/>次に使用するカードの治癒量50%増加",
          statuses: [CardStatus.RETAIN],
        },
        {
          level: 4,
          cost: 0,
          description: "治癒150%<wbr/>アクションポイント1獲得<wbr/>味方のストレス2減少",
        },
        {
          level: 5,
          cost: 0,
          description: "治癒100%<wbr/>アクションポイント3獲得",
          statuses: [CardStatus.EXHAUST],
        },
      ],
    },
    // Mika's hirameki cards
    {
      id: "mika_hirameki_1",
      name: "波の加護", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [CardStatus.RETAIN],
      imgUrl: "/images/cards/mika_hirameki_1.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 1,
          description: "治癒100%<wbr/>アクションポイント数に応じて、治癒量30%増加",
        },
        {
          level: 1,
          cost: 1,
          description:
            "治癒150%<wbr/>アクションポイント数に応じて、治癒量30%増加<wbr/>超過した治癒量分シールド獲得",
        },
        {
          level: 2,
          cost: 1,
          description: "治癒150%<wbr/>アクションポイント数に応じて、治癒量30%増加<wbr/>波1",
        },
        {
          level: 3,
          cost: 1,
          description:
            "治癒150%<wbr/>アクションポイント数に応じて、次に使用するカードの治癒量20%増加",
        },
        { level: 4, cost: 1, description: "治癒150%<wbr/>治癒量に応じてランダムな敵にダメージ" },
        {
          level: 5,
          cost: 0,
          description:
            "治癒50%<wbr/>今回のターンで使用したアクションポイント数に応じて、治癒量+50%",
          statuses: [CardStatus.FINALE],
        },
      ],
    },
    {
      id: "mika_hirameki_2",
      name: "作戦分析", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/mika_hirameki_2.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 0, description: "波1<wbr/>1ターンの間、<wbr/>治癒量+50%" },
        { level: 1, cost: 0, description: "治癒50%<wbr/>波1<wbr/>2ターンの間、<wbr/>治癒量+50%" },
        { level: 2, cost: 0, description: "波2<wbr/>1ターンの間、<wbr/>治癒量+50%" },
        { level: 3, cost: 0, description: "波2<wbr/>1ターンの間、<wbr/>自分の治癒量+100%" },
        { level: 4, cost: 0, description: "1ターンの間、自分のカード使用時、波1" },
        { level: 5, cost: 0, category: CardCategory.UPGRADE, description: "波2<wbr/>治癒量+50%" },
      ],
    },
    {
      id: "mika_hirameki_3",
      name: "渦巻き", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/mika_hirameki_3.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 2,
          description: "敵全体にダメージ200%<wbr/>攻撃した対象の数に応じて、治癒50%",
        },
        {
          level: 1,
          cost: 2,
          description: "敵全体にダメージ200%<wbr/>攻撃した対象の数に応じて、治癒100%",
        },
        {
          level: 2,
          cost: 1,
          description: "敵全体にダメージ200%<wbr/>攻撃した対象の数に応じて、波1",
        },
        {
          level: 3,
          cost: 2,
          description:
            "敵全体にダメージ200%<wbr/>攻撃した対象の数に応じて、次に使用するカードの治癒量20%増加",
        },
        {
          level: 4,
          cost: 4,
          description: "敵全体にダメージ300%<wbr/>回復すると、使用するまでコスト1 減少",
        },
        {
          level: 5,
          cost: 2,
          description:
            "治癒100%<wbr/>敵全体にダメージ100%(200%)<wbr/>このカードの治癒量分、ダメージ量増加",
        },
      ],
    },
    {
      id: "mika_hirameki_4",
      name: "氾濫", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.UPGRADE,
      statuses: [CardStatus.UNIQUE, CardStatus.INITIATION],
      imgUrl: "/images/cards/mika_hirameki_4.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 1, description: "波1<wbr/>ターン開始時、波1" },
      ],
    },
    // Beryl's starting cards
    {
      id: "beryl_starting_1",
      name: "ランチャー", // Fallback: See messages/*.json for translations
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/beryl_starting_1.png",
      hiramekiVariations: [
        { level: 0, cost: 1, description: "ダメージ100%" }, // Fallback
      ],
    },
    {
      id: "beryl_starting_2",
      name: "チャージランチャー", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/beryl_starting_2.png",
      isBasicCard: true,
      isStartingCard: true,
      hiramekiVariations: [
        { level: 0, cost: 2, description: "ダメージ200%" }, // Fallback
      ],
    },
    {
      id: "beryl_starting_3",
      name: "バリア", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/beryl_starting_3.png",
      isBasicCard: true,
      isStartingCard: true,
      hiramekiVariations: [
        { level: 0, cost: 1, description: "シールド100%" }, // Fallback
      ],
    },
    {
      id: "beryl_starting_4",
      name: "隙あり", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [CardStatus.RETAIN],
      imgUrl: "/images/cards/beryl_starting_4.png",
      isBasicCard: false,
      isStartingCard: true,
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 1, description: "ダメージ140%<wbr/>保存：1ターンの間、ヒット数1回追加" },
        { level: 1, cost: 1, description: "ダメージ210%<wbr/>保存：1ターンの間、ヒット数1回追加" },
        { level: 2, cost: 1, description: "ダメージ260%<wbr/>保存：コスト0に変更" },
        { level: 3, cost: 1, description: "ダメージ110%<wbr/>保存：1ターンの間、ヒット数2回追加" },
        { level: 4, cost: 1, description: "ダメージ180%<wbr/>保存：ダメージ量+80%" },
        {
          level: 5,
          cost: 1,
          category: CardCategory.UPGRADE,
          description: "自分のカード保存時、ランダムな敵に追加攻撃150%",
          statuses: [],
        },
      ],
    },
    // Beryl's hirameki cards
    {
      id: "beryl_hirameki_1",
      name: "チャージ弾", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [CardStatus.RETAIN],
      imgUrl: "/images/cards/beryl_hirameki_1.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 2, description: "ダメージ240%<wbr/>保存：ダメージ量+120%" },
        { level: 1, cost: 2, description: "ダメージ360%<wbr/>保存：ダメージ量+180%" },
        { level: 2, cost: 1, description: "ダメージ240%<wbr/>連続：ダメージ量+120%" },
        { level: 3, cost: 3, description: "ダメージ500%<wbr/>保存：使用時までコスト1減少" },
        { level: 4, cost: 2, description: "ダメージ360%<wbr/>保存：ダメージ量+160%(最大1回)" },
        { level: 5, cost: 2, description: "ダメージ140%×2<wbr/>保存：ダメージ量+80%" },
      ],
    },
    {
      id: "beryl_hirameki_2",
      name: "隠してたチョコバー", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [CardStatus.EXHAUST],
      imgUrl: "/images/cards/beryl_hirameki_2.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 0, description: "ドロー3" },
        { level: 1, cost: 0, description: "ドロー3<wbr/>士気1" },
        {
          level: 2,
          cost: 0,
          description: "ドロー3<wbr/>手札のランダムな自分のカード1枚のコストが1減少",
        },
        { level: 3, cost: 0, description: "ドロー3<wbr/>次のターン開始時、ドロー2" },
        {
          level: 4,
          cost: 0,
          description: "ドロー1<wbr/>手札の全ての自分のカードに保存効果発動",
          statuses: [],
        },
        {
          level: 5,
          cost: 0,
          description: "ドロー3",
          statuses: [CardStatus.UNIQUE, CardStatus.EXHAUST2],
        },
      ],
    },
    {
      id: "beryl_hirameki_3",
      name: "無限の火力", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/beryl_hirameki_3.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 1,
          description: "シールド100%<wbr/>次に使用する自分の攻撃カードのダメージ量+80%",
        },
        {
          level: 1,
          cost: 1,
          description: "シールド150%<wbr/>次に使用する自分の攻撃カードのダメージ量+120%",
        },
        { level: 2, cost: 1, description: "1ターンの間、自分の攻撃カードダメージ量+80%" },
        { level: 3, cost: 1, description: "次に使用する自分の攻撃カードのダメージ量+160%" },
        {
          level: 4,
          cost: 1,
          description: "シールド150%<wbr/>次に使用する攻撃カードのダメージ量+80%",
        },
        {
          level: 5,
          cost: 1,
          category: CardCategory.UPGRADE,
          description: "自分の攻撃カードダメージ量30%増加",
        },
      ],
    },
    {
      id: "beryl_hirameki_4",
      name: "重火器専門家", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/beryl_hirameki_4.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 1,
          description:
            "隙ありまたは、チャージ弾を1枚ずつ生成、そのカードに消滅付与、使用するまでコスト1減少",
        },
      ],
    },
    // Cassius's starting cards
    {
      id: "cassius_starting_1",
      name: "カード", // Fallback: See messages/*.json for translations
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/cassius_starting_1.png",
      hiramekiVariations: [
        { level: 0, cost: 1, description: "ダメージ100%" }, // Fallback
      ],
    },
    {
      id: "cassius_starting_2",
      name: "ワイルドカード", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/cassius_starting_2.png",
      isBasicCard: true,
      isStartingCard: true,
      hiramekiVariations: [
        { level: 0, cost: 2, description: "ダメージ200%" }, // Fallback
      ],
    },
    {
      id: "cassius_starting_3",
      name: "魔力場", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/cassius_starting_3.png",
      isBasicCard: true,
      isStartingCard: true,
      hiramekiVariations: [
        { level: 0, cost: 1, description: "治癒100%" }, // Fallback
      ],
    },
    {
      id: "cassius_starting_4",
      name: "ポップアイドポッパー", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.UPGRADE,
      statuses: [],
      imgUrl: "/images/cards/cassius_starting_4.png",
      isBasicCard: false,
      isStartingCard: true,
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 1, description: "4個のクエストのうちランダムで1個開始" },
        {
          level: 1,
          cost: 0,
          description: "4個のクエストのうちランダムで1個開始",
          statuses: [CardStatus.INITIATION],
        },
        {
          level: 2,
          cost: 0,
          description:
            "4個のクエストのうちランダムで1個開始<wbr/>クエストカード生成時、蒸発排除、保存付与",
        },
        {
          level: 3,
          cost: 0,
          description:
            "4個のクエストのうちランダムで1個開始<wbr/>クエスト完了時、より強力なクエストカード生成",
        },
        { level: 4, cost: 0, description: "4個のクエストのうち、1個を選択して開始" },
        {
          level: 5,
          cost: 0,
          description:
            "4個のクエストのうちランダムで1個開始<wbr/>クエスト完了時、ほかのランダムなクエストに変更",
        },
      ],
    },
    // Cassius's hirameki cards
    {
      id: "cassius_hirameki_1",
      name: "デビルダイス", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/cassius_hirameki_1.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 1, description: "ダメージ160%<wbr/>ドロー1" },
        { level: 1, cost: 1, description: "ダメージ200%<wbr/>クエストカード1枚生成" },
        {
          level: 2,
          cost: 1,
          description: "ダメージ160%<wbr/>ドロー1",
          statuses: [CardStatus.RETRIEVE3],
        },
        { level: 3, cost: 1, description: "敵全体にダメージ160%<wbr/>攻撃した対象に応じてドロー" },
        { level: 4, cost: 1, description: "ダメージ240%<wbr/>ドロー2<wbr/>破棄2" },
        {
          level: 5,
          cost: 0,
          description: "ドロー1<wbr/>そのカードのコストに応じて敵全体にダメージ80%",
        },
      ],
    },
    {
      id: "cassius_hirameki_2",
      name: "カードシャッフル", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [CardStatus.EXHAUST],
      imgUrl: "/images/cards/cassius_hirameki_2.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 1,
          description: "手札のすべてのカードを破棄<wbr/>その枚数に応じてドロー",
        },
        {
          level: 1,
          cost: 1,
          description: "手札のすべてのカードを破棄<wbr/>その枚数に応じてドロー",
          statuses: [CardStatus.EXHAUST2],
        },
        { level: 2, cost: 1, description: "手札を好きな枚数破棄<wbr/>その枚数に応じてドロー" },
        { level: 3, cost: 1, description: "手札と捨て札の全てのカードを山札に移動<wbr/>ドロー5" },
        { level: 4, cost: 0, description: "捨て札からカードを5枚まで選択、山札の一番上に移動" },
        {
          level: 5,
          cost: 0,
          description: "ドロー3<wbr/>ドローしたカードの合計コストが4以下の場合、全て破棄",
          statuses: [],
        },
      ],
    },
    {
      id: "cassius_hirameki_3",
      name: "ダイストリック", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/cassius_hirameki_3.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 2,
          description:
            "ダメージ240%<wbr/>1ターンの間、士気1減少<wbr/>完了したクエストの回数に応じてコスト減少",
        },
        {
          level: 1,
          cost: 2,
          description:
            "	ダメージ360%<wbr/>1ターンの間、士気1減少<wbr/>完了したクエストの回数に応じてコスト減少",
        },
        {
          level: 2,
          cost: 2,
          description:
            "敵全体にダメージ300%<wbr/>1ターンの間、士気1減少<wbr/>完了したクエストの回数に応じてコスト減少",
        },
        {
          level: 3,
          cost: 0,
          description: "ダメージ80%<wbr/>完了したクエストの回数に応じて、ダメージ量+80%(最大5回)",
        },
        {
          level: 4,
          cost: 2,
          category: CardCategory.UPGRADE,
          description: "クエストカード使用時、治癒100%、ランダムな敵に固定ダメージ100%",
          statuses: [CardStatus.UNIQUE],
        },
        {
          level: 5,
          cost: 2,
          category: CardCategory.UPGRADE,
          description: "ターン開始時、強化されたクエストカードを1枚生成",
          statuses: [CardStatus.UNIQUE],
        },
      ],
    },
    {
      id: "cassius_hirameki_4",
      name: "ジョーカー", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/cassius_hirameki_4.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 1, description: "山札2)から1枚選択、そのカードを手札に移動" },
      ],
    },
    // Owen's starting cards
    {
      id: "owen_starting_1",
      name: "打ち下ろし", // Fallback: See messages/*.json for translations
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/owen_starting_1.png",
      hiramekiVariations: [
        { level: 0, cost: 1, description: "ダメージ100%" }, // Fallback
      ],
    },
    {
      id: "owen_starting_2",
      name: "打ち下ろし", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/owen_starting_1.png",
      isBasicCard: true,
      isStartingCard: true,
      hiramekiVariations: [
        { level: 0, cost: 1, description: "ダメージ100%" }, // Fallback
      ],
    },
    {
      id: "owen_starting_3",
      name: "武器防ぎ", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/owen_starting_3.png",
      isBasicCard: true,
      isStartingCard: true,
      hiramekiVariations: [
        { level: 0, cost: 1, description: "シールド100%" }, // Fallback
      ],
    },
    {
      id: "owen_starting_4",
      name: "ウィンドチャージ", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/owen_starting_4.png",
      isBasicCard: false,
      isStartingCard: true,
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 1, description: "次に使用する自分の攻撃カードのヒット数が1回追加" },
        {
          level: 1,
          cost: 1,
          description: "次に使用する自分の攻撃カードのヒット数が1回追加",
          statuses: [CardStatus.RETRIEVE],
        },
        {
          level: 2,
          cost: 1,
          description: "次に使用する攻撃カードのヒット数が1回追加<wbr/>ダメージ量25%減少",
        },
        {
          level: 3,
          cost: 1,
          category: CardCategory.UPGRADE,
          description: "自分の攻撃カード使用時、30%の確率でヒット数1回追加",
          statuses: [CardStatus.UNIQUE],
        },
        {
          level: 4,
          cost: 1,
          description: "次に使用するスキルカードを1回さらに発動",
          statuses: [CardStatus.UNIQUE, CardStatus.EXHAUST],
        },
        {
          level: 5,
          cost: 1,
          description: "次に使用する自分の攻撃カードのヒット数が3回追加<wbr/>ダメージ量50%減少",
        },
      ],
    },
    // Owen's hirameki cards
    {
      id: "owen_hirameki_1",
      name: "風斬り", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/owen_hirameki_1.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 2, description: "敵全体にダメージ240%" },
        { level: 1, cost: 1, description: "敵全体にダメージ240%" },
        { level: 2, cost: 2, description: "ダメージ130%×3" },
        {
          level: 3,
          cost: 2,
          description: "敵全体にダメージ240%<wbr/>撃破：このカードがもう1回発動",
        },
        {
          level: 4,
          cost: 2,
          category: CardCategory.UPGRADE,
          description:
            "ターン開始時、アクションポイント1減少<wbr/>ターン終了時、敵全体にダメージ240%",
        },
        { level: 5, cost: 2, description: "敵全体にダメージ240%<wbr/>強靭度ダメージ100%増加" },
      ],
    },
    {
      id: "owen_hirameki_2",
      name: "防具壊し", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/owen_hirameki_2.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 1, description: "ダメージ140%<wbr/>脆弱2" },
        { level: 1, cost: 1, description: "ダメージ210%<wbr/>1ターンの間不屈4 減少" },
        { level: 2, cost: 0, description: "ダメージ140%<wbr/>脆弱2" },
        {
          level: 3,
          cost: 1,
          description: "ダメージ210%<wbr/>脆弱2<wbr/>対象が脆弱状態の場合、ダメージ量30%増加",
        },
        {
          level: 4,
          cost: 1,
          description:
            "ダメージ210%<wbr/>脆弱2<wbr/>対象がシールドを所持中の場合、ダメージ量30%増加",
        },
        {
          level: 5,
          cost: 1,
          description:
            "ダメージ140%<wbr/>脆弱3<wbr/>ウィンドチャージ使用時、このカードを捨て札から手札に移動",
        },
      ],
    },
    {
      id: "owen_hirameki_3",
      name: "風乗り", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/owen_hirameki_3.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 1,
          description: "シールド150%<wbr/>捨て札からウィンドチャージを手札に移動",
        },
        {
          level: 1,
          cost: 1,
          description: "シールド220%<wbr/>捨て札から自分のカード2枚を手札に移動",
        },
        {
          level: 2,
          cost: 1,
          category: CardCategory.UPGRADE,
          description: "ウィンドチャージ使用時シールド120%、敵全体にダメージ120%",
        },
        {
          level: 3,
          cost: 1,
          description: "シールド150%<wbr/>次に使用する自分の攻撃カードのヒット数1回追加",
        },
        { level: 4, cost: 1, description: "シールド220%<wbr/>ダメージ減少3" },
        {
          level: 5,
          cost: 1,
          description:
            "シールド220%<wbr/>今回のターンにウィンドチャージを使用した場合、このカードを1回さらに発動",
        },
      ],
    },
    {
      id: "owen_hirameki_4",
      name: "疾風の一撃", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/owen_hirameki_4.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 2, description: "ダメージ300%<wbr/>シールド130%" },
      ],
    },
    // Rei's starting cards
    {
      id: "rei_starting_1",
      name: "闇黒の刃", // Fallback: See messages/*.json for translations
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/rei_starting_1.png",
      hiramekiVariations: [
        { level: 0, cost: 1, description: "ダメージ100%" }, // Fallback
      ],
    },
    {
      id: "rei_starting_2",
      name: "闇黒の刃", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/rei_starting_1.png",
      isBasicCard: true,
      isStartingCard: true,
      hiramekiVariations: [
        { level: 0, cost: 1, description: "ダメージ100%" }, // Fallback
      ],
    },
    {
      id: "rei_starting_3",
      name: "物質再生", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/rei_starting_3.png",
      isBasicCard: true,
      isStartingCard: true,
      hiramekiVariations: [
        { level: 0, cost: 1, description: "治癒100%" }, // Fallback
      ],
    },
    {
      id: "rei_starting_4",
      name: "闇の斬撃", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [CardStatus.LEAD],
      imgUrl: "/images/cards/rei_starting_4.png",
      isBasicCard: false,
      isStartingCard: true,
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 1,
          description: "ダメージ100%<wbr/>1ターンの間、基本攻撃カードのダメージ量100%増加",
        },
        {
          level: 1,
          cost: 1,
          description: "ダメージ150%<wbr/>1ターンの間、基本攻撃カードのダメージ量150%増加",
        },
        {
          level: 2,
          cost: 1,
          description: "ダメージ350%\nダメージ依存回復20%\n1ターンの間、ダメージ量20%減少",
          statuses: [],
        },
        {
          level: 3,
          cost: 1,
          description: "ダメージ150%<wbr/>基本カードを全て破棄、その数に応じて、ヒット数1回追加",
        },
        {
          level: 4,
          cost: 1,
          category: CardCategory.UPGRADE,
          description: "基本カードのダメージ量80%増加",
          statuses: [CardStatus.UNIQUE],
        },
        {
          level: 5,
          cost: 0,
          category: CardCategory.SKILL,
          description: "手札の基本カードすべて発動",
          statuses: [CardStatus.RETAIN],
        },
      ],
    },
    // Rei's hirameki cards
    {
      id: "rei_hirameki_1",
      name: "共鳴する暗闇", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.UPGRADE,
      statuses: [CardStatus.UNIQUE],
      imgUrl: "/images/cards/rei_hirameki_1.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 1,
          description: "コスト1のカードのダメージ量+40%\nターン終了時、治癒60%",
        },
        {
          level: 1,
          cost: 1,
          description: "コスト1のカードのダメージ量+60%\nターン終了時、治癒90%",
        },
        { level: 2, cost: 1, description: "空虚カードのダメージ量+40%\nターン終了時、治癒90%" },
        {
          level: 3,
          cost: 1,
          description:
            "コスト1のカードのダメージ量、シールド獲得量、獲得量、治癒量+40%\nターン終了時、治癒90%",
        },
        {
          level: 4,
          cost: 1,
          description: "コスト1以下のカードのダメージ量+40%\nターン終了時、治癒90%",
        },
        {
          level: 5,
          cost: 0,
          category: CardCategory.SKILL,
          description: "治癒100%\n1ターンの間、コスト1のカードのダメージ量+80%",
          statuses: [],
        },
      ],
    },
    {
      id: "rei_hirameki_2",
      name: "おやつの時間", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [CardStatus.EXHAUST],
      imgUrl: "/images/cards/rei_hirameki_2.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 0,
          description: "手札のカードを1枚選択し、消滅<wbr/>治癒200%<wbr/>ドロー1",
        },
        {
          level: 1,
          cost: 0,
          description: "手札のカードを1枚選択し、消滅<wbr/>治癒200%<wbr/>ドロー1",
          statuses: [CardStatus.EXHAUST2],
        },
        {
          level: 2,
          cost: 0,
          description: "治癒200%<wbr/>ドロー2",
          statuses: [CardStatus.RETAIN, CardStatus.EXHAUST],
        },
        {
          level: 3,
          cost: 0,
          description: "治癒150%<wbr/>手札のカードを2枚まで選択し消滅、その数に応じてドロー",
        },
        {
          level: 4,
          cost: 0,
          description: "治癒150%<wbr/>山札から1枚まで選択し消滅、その数に応じてドロー",
        },
        {
          level: 5,
          cost: 0,
          description: "治癒150%<wbr/>手札のカードを2枚選択し、消滅\n空虚カードを1枚選択し、ドロー",
        },
      ],
    },
    {
      id: "rei_hirameki_3",
      name: "暗黒凝集", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/rei_hirameki_3.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 1,
          description: "手札の攻撃カードを1枚選択、1ターンの間、ダメージ量+100%",
        },
        {
          level: 1,
          cost: 1,
          description: "	手札の攻撃カードを1枚選択、1ターンの間、ダメージ量+150%",
        },
        {
          level: 2,
          cost: 1,
          description:
            "手札の攻撃カードを1枚選択、1ターンの間、ダメージ量、シールド獲得量、治癒量+100%",
        },
        { level: 3, cost: 1, description: "1ターンの間、空虚攻撃カードのダメージ量+50%" },
        { level: 4, cost: 1, description: "攻撃カードを1枚選択、使用するまでダメージ量+100%" },
        {
          level: 5,
          cost: 1,
          category: CardCategory.UPGRADE,
          description: "手札の攻撃カードを1枚選択、ダメージ量+50%",
        },
      ],
    },
    {
      id: "rei_hirameki_4",
      name: "捕食者の刃", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/rei_hirameki_4.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 1, description: "ダメージ250%<wbr/>1ターンの間、士気2" },
      ],
    },
    // Nine's starting cards
    {
      id: "nine_starting_1",
      name: "斬撃", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/nine_starting_1.png",
      hiramekiVariations: [
        { level: 0, cost: 1, description: "防御依存ダメージ100%" }, // Fallback
      ],
    },
    {
      id: "nine_starting_2",
      name: "斬撃", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/nine_starting_1.png",
      hiramekiVariations: [
        { level: 0, cost: 1, description: "防御依存ダメージ100%" }, // Fallback
      ],
    },
    {
      id: "nine_starting_3",
      name: "刀背受け", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      isBasicCard: true,
      isStartingCard: true,
      imgUrl: "/images/cards/nine_starting_3.png",
      hiramekiVariations: [
        { level: 0, cost: 1, description: "シールド100%" }, // Fallback
      ],
    },
    {
      id: "nine_starting_4",
      name: "破砕", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [
        CardStatus.UNIQUE,
        CardStatus.INITIATION,
        CardStatus.EXHAUST,
        CardStatus.EPHEMERAL,
      ],
      isBasicCard: false,
      isStartingCard: true,
      imgUrl: "/images/cards/nine_starting_4.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 3,
          name: "破砕",
          description: "防御依存ダメージ350%、焼却：破砕Lv.1を1枚生成",
        },
        {
          level: 1,
          cost: 3,
          name: "破砕(鉄甲)",
          description: "防御依存ダメージ400%、シールド200%、焼却：破砕(鉄甲)Lv.1を1枚生成",
        },
        {
          level: 2,
          cost: 3,
          name: "破砕(極強)",
          description: "防御依存ダメージ300%、焼却：破砕(極強)Lv.1を1枚生成",
        },
        {
          level: 3,
          cost: 3,
          name: "破砕(閃光)",
          description: "防御依存ダメージ400%、焼却：破砕(閃光)Lv.1を1枚生成",
          statuses: [
            CardStatus.UNIQUE,
            CardStatus.INITIATION,
            CardStatus.IGNITION,
            CardStatus.EXHAUST,
            CardStatus.RETAIN,
          ],
        },
        {
          level: 4,
          cost: 3,
          name: "破砕(根絶)",
          description:
            "敵全体に防御依存ダメージ400%、対象の数に応じて、ダメージ量10%減小、焼却：破砕(根絶)Lv.1を1枚生成",
        },
        {
          level: 5,
          cost: 3,
          name: "破砕(奇襲)",
          description:
            "防御依存ダメージ400%、味方が反撃時、このカード発動、焼却：破砕(奇襲)Lv.1を1枚生成",
          statuses: [
            CardStatus.UNIQUE,
            CardStatus.INITIATION,
            CardStatus.EXHAUST,
            CardStatus.RETAIN,
          ],
        },
      ],
    },
    // Nine's hirameki cards
    {
      id: "nine_hirameki_1",
      name: "熟練の一撃", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/nine_hirameki_1.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 1,
          description:
            "防御依存ダメージ140%、ダメージ依存シールド20%、1ターンの間消滅カードのダメージ量20%増加",
        },
        {
          level: 1,
          cost: 1,
          description:
            "防御依存ダメージ210%、ダメージ依存シールド20%、1ターンの間消滅カードのダメージ量30%増加",
        },
        {
          level: 2,
          cost: 1,
          description:
            "防御依存ダメージ210%、ダメージ依存シールド20%、今回のターンに消滅したカードがある場合、このカードを1ターンの間、使用時までダメージ量30%増加",
        },
        {
          level: 3,
          cost: 1,
          description:
            "防御依存ダメージ210%、ダメージ依存シールド20%、1ターンの間、スキルカードのシールド獲得量30%増加",
        },
        {
          level: 4,
          cost: 1,
          description:
            "防御依存ダメージ140%、ダメージ依存シールド20%、手札の消滅カード数に応じてダメージ量+60%",
        },
        {
          level: 5,
          cost: 1,
          description:
            "防御依存ダメージ210%、ダメージ依存シールド20%、1ターンの間消滅カード発動時、反撃1",
        },
      ],
    },
    {
      id: "nine_hirameki_2",
      name: "会心の一撃", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.ATTACK,
      statuses: [],
      imgUrl: "/images/cards/nine_hirameki_2.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 1,
          description:
            "防御依存ダメージ140%、手札のコストが最も高い消滅カードのコストに応じて、ダメージ量20%増加、そのカード消滅",
        },
        {
          level: 1,
          cost: 1,
          description:
            "防御依存ダメージ210%、手札のコストが最も高い消滅カードのコストに応じて、ダメージ量30%増加、そのカード消滅",
        },
        {
          level: 2,
          cost: 2,
          description:
            "防御依存ダメージ260%、手札のコストが最も高い消滅カードのコストに応じて、ダメージ量20%増加",
        },
        {
          level: 3,
          cost: 5,
          description: "手札の破砕カードを最終段階に変更",
          statuses: [CardStatus.UNIQUE, CardStatus.IGNITION, CardStatus.RETAIN],
        },
        {
          level: 4,
          cost: 1,
          category: CardCategory.SKILL,
          description:
            "手札のランダムな他の戦闘員の消滅カード2枚消滅、その数に応じて次に使用する自分の攻撃カード使用時までダメージ量30%増加",
        },
        {
          level: 5,
          cost: 1,
          description: "防御依存ダメージ210%、反撃を所持中の味方数に応じて、ダメージ量80%増加",
          statuses: [CardStatus.RETAIN],
        },
      ],
    },
    {
      id: "nine_hirameki_3",
      name: "逆転の刃", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.UPGRADE,
      statuses: [CardStatus.UNIQUE],
      imgUrl: "/images/cards/nine_hirameki_3.png",
      hiramekiVariations: [
        // Fallback descriptions
        { level: 0, cost: 0, description: "能力でシールド獲得時、刃研ぎ1" },
        { level: 1, cost: 0, description: "カード消滅時、刃研ぎ1" },
        { level: 2, cost: 0, description: "シールド獲得量15%増加、能力でシールド獲得時、刃研ぎ1" },
        {
          level: 3,
          cost: 0,
          description: "能力でシールド獲得時、刃研ぎ1",
          statuses: [CardStatus.INITIATION, CardStatus.UNIQUE],
        },
        { level: 4, cost: 0, description: "反撃獲得時、刃研ぎ+1" },
        { level: 5, cost: 0, description: "ターン開始時、手札の破砕カード1回発動" },
      ],
    },
    {
      id: "nine_hirameki_4",
      name: "闘志", // Fallback
      type: CardType.CHARACTER,
      category: CardCategory.SKILL,
      statuses: [],
      imgUrl: "/images/cards/nine_hirameki_4.png",
      hiramekiVariations: [
        // Fallback descriptions
        {
          level: 0,
          cost: 1,
          description: "手札のコストが最も高い自分の攻撃カード1枚発動、そのカード消滅",
        },
      ],
    },
  ] satisfies CznCard[]
).map(withOrganizedCardImage);
