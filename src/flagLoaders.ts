import type { FlagModule, SettlementSlug } from "./types.js";

export const flagLoaders = Object.freeze({
  "bryansk": () => import("./loaders/bryansk.js") as Promise<FlagModule>,
  "dyatkovo": () => import("./loaders/dyatkovo.js") as Promise<FlagModule>,
  "zhukovka": () => import("./loaders/zhukovka.js") as Promise<FlagModule>,
  "karachev": () => import("./loaders/karachev.js") as Promise<FlagModule>,
  "klintsy": () => import("./loaders/klintsy.js") as Promise<FlagModule>,
  "mglin": () => import("./loaders/mglin.js") as Promise<FlagModule>,
  "novozybkov": () => import("./loaders/novozybkov.js") as Promise<FlagModule>,
  "seltso": () => import("./loaders/seltso.js") as Promise<FlagModule>,
  "starodub": () => import("./loaders/starodub.js") as Promise<FlagModule>,
  "surazh": () => import("./loaders/surazh.js") as Promise<FlagModule>,
  "unecha": () => import("./loaders/unecha.js") as Promise<FlagModule>,
  "fokino": () => import("./loaders/fokino.js") as Promise<FlagModule>,
}) as Readonly<Record<SettlementSlug, () => Promise<FlagModule>>>;
