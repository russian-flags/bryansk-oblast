# @russian-flags/bryansk-oblast

[Русская версия](./README.md)

Native ESM collection of SVG city flags and city metadata for Bryansk Oblast, Russia. The package can be used as an npm dependency in JavaScript/TypeScript projects or as a local set of SVG files and lazy loaders.

The [city list](https://ru.wikipedia.org/wiki/Города_Брянской_области) covers 16 cities. The package includes 12 city and municipal flags. Townships and villages are excluded.

Some entries represent the surrounding municipality. Reconstructions may differ in detail.

No verified city flag is included for Zlynka, Pochep, Sevsk, Trubchevsk.

Files live at `assets/<slug>/index.svg`, and the build copies them to `dist/flags/<slug>.svg`.

## Coverage

Zhukovka and Starodub use municipal flags. The flag bearing the words “Севск 1146 г.” could not be verified. Only district flags could be verified for [Zlynka](https://www.vexillographia.ru/russia/subjects/towns/zlynka1.htm), [Pochep](https://www.vexillographia.ru/russia/subjects/towns/pochep.htm), [Sevsk](https://www.vexillographia.ru/russia/subjects/towns/sevsk1.htm), and [Trubchevsk](https://www.vexillographia.ru/russia/subjects/towns/trubchev.htm).

The city names in the preview link to the flag sources. The default image descriptions (`flagAlt`) are in [`src/settlements.ts`](./src/settlements.ts).

## Preview

| City | Flag | Size | slug |
| --- | --- | ---: | --- |
| [Bryansk](<https://commons.wikimedia.org/wiki/File:Flag_of_Bryansk.png>) | <img src="./assets/bryansk/index.svg" width="120" alt="Bryansk"> | 2.91 KB | `bryansk` |
| [Dyatkovo](<https://commons.wikimedia.org/wiki/File:Flag_of_the_city_of_Dyatkovo,_2020.gif>) | <img src="./assets/dyatkovo/index.svg" width="120" alt="Dyatkovo"> | 910 bytes | `dyatkovo` |
| [Zhukovka](<https://www.vexillographia.ru/russia/subjects/towns/zhukovka1.htm>) | <img src="./assets/zhukovka/index.svg" width="120" alt="Zhukovka"> | 4.41 KB | `zhukovka` |
| [Karachev](<https://commons.wikimedia.org/wiki/File:Флаг_города_Карачев.png>) | <img src="./assets/karachev/index.svg" width="120" alt="Karachev"> | 5.71 KB | `karachev` |
| [Klintsy](<https://commons.wikimedia.org/wiki/File:Флаг_города_Клинцы.jpg>) | <img src="./assets/klintsy/index.svg" width="120" alt="Klintsy"> | 2.13 KB | `klintsy` |
| [Mglin](<https://commons.wikimedia.org/wiki/File:Флаг_города_Мглина.jpg>) | <img src="./assets/mglin/index.svg" width="120" alt="Mglin"> | 1.15 KB | `mglin` |
| [Novozybkov](<https://commons.wikimedia.org/wiki/File:Flag_of_Novozybkov_(Bryansk_oblast).png>) | <img src="./assets/novozybkov/index.svg" width="120" alt="Novozybkov"> | 5.90 KB | `novozybkov` |
| [Seltso](<https://commons.wikimedia.org/wiki/File:Флаг_города_Сельцо_Брянской_области.png>) | <img src="./assets/seltso/index.svg" width="120" alt="Seltso"> | 4.11 KB | `seltso` |
| [Starodub](<https://commons.wikimedia.org/wiki/File:Flag_of_Starodub.png>) | <img src="./assets/starodub/index.svg" width="120" alt="Starodub"> | 2.34 KB | `starodub` |
| [Surazh](<https://commons.wikimedia.org/wiki/File:Флаг_города_Сураж_Брянской_области.png>) | <img src="./assets/surazh/index.svg" width="120" alt="Surazh"> | 4.50 KB | `surazh` |
| [Unecha](<https://commons.wikimedia.org/wiki/File:Флаг_города_Унеча.png>) | <img src="./assets/unecha/index.svg" width="120" alt="Unecha"> | 1.46 KB | `unecha` |
| [Fokino](<https://commons.wikimedia.org/wiki/File:Flag_of_Fokino_(Bryansk_Oblast).png>) | <img src="./assets/fokino/index.svg" width="120" alt="Fokino"> | 4.59 KB | `fokino` |

## Features

- Metadata and SVG flags for 12 cities.
- ESM build with TypeScript types.
- Lazy loaders for every flag.
- Flag lookup by slug, code, Russian/English name, or alias.
- Direct SVG imports through `flags/<slug>` or `svg/<slug>`.

## Installation

After publication to npm:

```bash
npm install @russian-flags/bryansk-oblast
```

For a local check from a separate consumer project:

```bash
npm install /path/to/bryansk-oblast
```

## Quick Start

```js
import { loadFlag, settlements } from "@russian-flags/bryansk-oblast";

console.log(settlements[0]);
// {
//   "slug": "bryansk",
//   "code": "BRYANSK",
//   "nameRu": "Брянск",
//   "nameEn": "Bryansk",
//   "flagAlt": "Флаг: Город Брянск",
//   "aliases": [
//     "Briansk"
//   ]
// }

const image = await loadFlag("bryansk", {
  alt: "Flag of Bryansk",
  className: "flag",
});

document.body.append(image);
```

`loadFlag` is an alias for `loadFlagImage`. It lazily imports the requested flag module, creates an `<img>`, and sets `loading="lazy"` and `decoding="async"` by default.

The image creation APIs target browsers and require a global `Image`/DOM. Metadata and lookup helpers work in Node.js without a DOM.

## Direct SVG Imports

```js
import bryanskFlag from "@russian-flags/bryansk-oblast/flags/bryansk";
import bryanskSvg from "@russian-flags/bryansk-oblast/svg/bryansk";

console.log(bryanskFlag);
console.log(bryanskSvg);
```

The extension variant is supported too:

```js
import bryanskFlag from "@russian-flags/bryansk-oblast/flags/bryansk.svg";
import bryanskSvg from "@russian-flags/bryansk-oblast/svg/bryansk.svg";
```

`flags/<slug>` and `svg/<slug>` point to the same package file:

```text
dist/flags/<slug>.svg
```

Default-importing an SVG returns a URL string and requires a bundler with SVG asset support, such as Vite, webpack, or Parcel. Native Node.js does not import `.svg` files as JavaScript modules; use the metadata API or a regular file path there.

After publication, the package can also serve SVG files through an npm CDN:

```html
<img src="https://unpkg.com/@russian-flags/bryansk-oblast@0.1.0/dist/flags/bryansk.svg" alt="Flag of Bryansk" />
```

## City Lookup

Most functions accept:

- slug: `"dyatkovo"`;
- code: `"DYATKOVO"`;
- Russian name: `"Дятьково"`;
- English name: `"Dyatkovo"`;
- alias: `"Diatkovo"`.

```js
import {
  resolveSettlementSlug,
  settlementSlugs,
  settlements,
} from "@russian-flags/bryansk-oblast";

console.log(settlements.length); // 12
console.log(settlementSlugs.includes("bryansk")); // true

console.log(resolveSettlementSlug("BRYANSK")); // "bryansk"
console.log(resolveSettlementSlug("Брянск")); // "bryansk"
console.log(resolveSettlementSlug("DYATKOVO")); // "dyatkovo"
console.log(resolveSettlementSlug("Diatkovo")); // "dyatkovo"
console.log(resolveSettlementSlug("unknown")); // undefined
```

Input is normalized: leading/trailing whitespace is trimmed, case does not matter, `ё` is treated as `е`, and spaces or `_` are replaced with `-`.

## Preload

`preloadFlag` starts loading an SVG module without waiting for it. This is useful on `hover`, `focus`, or before a row enters the viewport.

```js
import { preloadFlag } from "@russian-flags/bryansk-oblast";

button.addEventListener("pointerenter", () => {
  preloadFlag("bryansk");
});
```

Unknown values are ignored and do not throw.

## API

| Export | Description |
| --- | --- |
| `settlements` | Metadata array `{ slug, code, nameRu, nameEn, flagAlt, aliases }`. |
| `settlementSlugs` | Array of all available slugs. |
| `normalizeSettlementInput(input)` | Normalizes user input before lookup. |
| `resolveSettlementSlug(input)` | Returns a slug by slug, code, name, or alias. |
| `getFlagModuleLoader(input)` | Returns a lazy flag module loader or `undefined`. |
| `loadFlagModule(input)` | Lazily imports a flag module and throws for unknown input. |
| `loadFlagImage(input, options)` | Loads a flag in the browser and returns an `HTMLImageElement`; rejects for unknown input. |
| `loadFlag(input, options)` | Alias for `loadFlagImage` with the same behavior. |
| `preloadFlag(input)` | Starts module loading without awaiting it. |
| `createFlagImage(src, defaultAlt, options)` | Creates and configures an `<img>` for an SVG flag. |

## Types

```ts
import type {
  FlagImageOptions,
  FlagImageAttributeValue,
  FlagImageFactory,
  FlagModule,
  SettlementInput,
  SettlementMeta,
  SettlementSlug,
} from "@russian-flags/bryansk-oblast";
```

## Demo

```bash
cd examples
npm install
npm run dev
```

Vite opens the example page in the browser. Unlike the package npm API, the example displays SVG directly from `assets`.

## Development

```bash
npm install
npm run build
npm test
npm run typecheck
npm run pack:dry
npm run release:check
```

Build flow:

1. `scripts/build-source.js` reads `src/settlements.ts`, checks `assets/<slug>/index.svg`, and generates TypeScript sources.
2. `scripts/build.js` builds JavaScript with `esbuild` and copies SVG files to `dist/flags/<slug>.svg`.
3. `tsc -p tsconfig.build.json` emits `.d.ts` files into `dist`.

To update a flag, replace `assets/<slug>/index.svg` and run `npm run build`. Keep the `xmlns="http://www.w3.org/2000/svg"` and `viewBox` attributes for validation and scaling.

The `examples/` directory is excluded from the npm package by `package.json#files` and explicitly by `.npmignore`.

## Repository

- GitHub: <https://github.com/russian-flags/bryansk-oblast>
- Issues: <https://github.com/russian-flags/bryansk-oblast/issues>

## License

Package code is MIT-licensed. The SVG flags depict official municipal symbols and are not licensed under MIT by this package. Use of names, emblems, and official symbols may be regulated separately; see [LICENSE](./LICENSE) for details.
