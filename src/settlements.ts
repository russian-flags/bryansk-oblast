import type { SettlementMeta, SettlementSlug } from "./types.js";

export const settlements = Object.freeze([
  {
    "slug": "bryansk",
    "code": "BRYANSK",
    "nameRu": "Брянск",
    "nameEn": "Bryansk",
    "flagAlt": "Флаг: Город Брянск",
    "aliases": [
      "Briansk"
    ]
  },
  {
    "slug": "dyatkovo",
    "code": "DYATKOVO",
    "nameRu": "Дятьково",
    "nameEn": "Dyatkovo",
    "flagAlt": "Флаг: Город Дятьково",
    "aliases": [
      "Diatkovo"
    ]
  },
  {
    "slug": "zhukovka",
    "code": "ZHUKOVKA",
    "nameRu": "Жуковка",
    "nameEn": "Zhukovka",
    "flagAlt": "Флаг: Жуковский муниципальный округ",
    "aliases": []
  },
  {
    "slug": "karachev",
    "code": "KARACHEV",
    "nameRu": "Карачев",
    "nameEn": "Karachev",
    "flagAlt": "Флаг: Город Карачев",
    "aliases": []
  },
  {
    "slug": "klintsy",
    "code": "KLINTSY",
    "nameRu": "Клинцы",
    "nameEn": "Klintsy",
    "flagAlt": "Флаг: Город Клинцы",
    "aliases": [
      "Klincy"
    ]
  },
  {
    "slug": "mglin",
    "code": "MGLIN",
    "nameRu": "Мглин",
    "nameEn": "Mglin",
    "flagAlt": "Флаг: Город Мглин",
    "aliases": []
  },
  {
    "slug": "novozybkov",
    "code": "NOVOZYBKOV",
    "nameRu": "Новозыбков",
    "nameEn": "Novozybkov",
    "flagAlt": "Флаг: Новозыбковский городской округ",
    "aliases": []
  },
  {
    "slug": "seltso",
    "code": "SELTSO",
    "nameRu": "Сельцо",
    "nameEn": "Seltso",
    "flagAlt": "Флаг: Сельцовский городской округ",
    "aliases": [
      "Selco"
    ]
  },
  {
    "slug": "starodub",
    "code": "STARODUB",
    "nameRu": "Стародуб",
    "nameEn": "Starodub",
    "flagAlt": "Флаг: Стародубский муниципальный округ",
    "aliases": []
  },
  {
    "slug": "surazh",
    "code": "SURAZH",
    "nameRu": "Сураж",
    "nameEn": "Surazh",
    "flagAlt": "Флаг: Город Сураж",
    "aliases": []
  },
  {
    "slug": "unecha",
    "code": "UNECHA",
    "nameRu": "Унеча",
    "nameEn": "Unecha",
    "flagAlt": "Флаг: Город Унеча",
    "aliases": []
  },
  {
    "slug": "fokino",
    "code": "FOKINO",
    "nameRu": "Фокино",
    "nameEn": "Fokino",
    "flagAlt": "Флаг: Город Фокино",
    "aliases": []
  }
]) as readonly SettlementMeta[];

export const settlementSlugs = Object.freeze(settlements.map((settlement) => settlement.slug)) as readonly SettlementSlug[];
