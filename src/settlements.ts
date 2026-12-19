import type { SettlementMeta, SettlementSlug } from "./types.js";

export const settlements = Object.freeze([
  {
    "slug": "bryansk",
    "code": "BRYANSK",
    "nameRu": "Брянск",
    "nameEn": "Bryansk",
    "aliases": [
      "Briansk"
    ]
  },
  {
    "slug": "dyatkovo",
    "code": "DYATKOVO",
    "nameRu": "Дятьково",
    "nameEn": "Dyatkovo",
    "aliases": [
      "Diatkovo"
    ]
  },
  {
    "slug": "zhukovka",
    "code": "ZHUKOVKA",
    "nameRu": "Жуковка",
    "nameEn": "Zhukovka",
    "aliases": []
  },
  {
    "slug": "karachev",
    "code": "KARACHEV",
    "nameRu": "Карачев",
    "nameEn": "Karachev",
    "aliases": []
  },
  {
    "slug": "klintsy",
    "code": "KLINTSY",
    "nameRu": "Клинцы",
    "nameEn": "Klintsy",
    "aliases": [
      "Klincy"
    ]
  },
  {
    "slug": "mglin",
    "code": "MGLIN",
    "nameRu": "Мглин",
    "nameEn": "Mglin",
    "aliases": []
  },
  {
    "slug": "novozybkov",
    "code": "NOVOZYBKOV",
    "nameRu": "Новозыбков",
    "nameEn": "Novozybkov",
    "aliases": []
  },
  {
    "slug": "seltso",
    "code": "SELTSO",
    "nameRu": "Сельцо",
    "nameEn": "Seltso",
    "aliases": [
      "Selco"
    ]
  },
  {
    "slug": "starodub",
    "code": "STARODUB",
    "nameRu": "Стародуб",
    "nameEn": "Starodub",
    "aliases": []
  },
  {
    "slug": "surazh",
    "code": "SURAZH",
    "nameRu": "Сураж",
    "nameEn": "Surazh",
    "aliases": []
  },
  {
    "slug": "unecha",
    "code": "UNECHA",
    "nameRu": "Унеча",
    "nameEn": "Unecha",
    "aliases": []
  },
  {
    "slug": "fokino",
    "code": "FOKINO",
    "nameRu": "Фокино",
    "nameEn": "Fokino",
    "aliases": []
  }
]) as readonly SettlementMeta[];

export const settlementSlugs = Object.freeze(settlements.map((settlement) => settlement.slug)) as readonly SettlementSlug[];
