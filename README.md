# @russian-flags/bryansk-oblast

[English version](./README.en.md)

ESM-коллекция SVG-флагов городов Брянской области. Пакет можно использовать как npm-зависимость в JavaScript/TypeScript-проекте или как подключаемый набор SVG-файлов и ленивых загрузчиков.

В [списке городов](https://ru.wikipedia.org/wiki/Города_Брянской_области) Брянской области 16 городов. В пакет вошли 12 флагов городов и муниципальных образований. Посёлки и сёла исключены.

Для части городов указан флаг округа или района. Реконструкции могут отличаться от оригиналов в деталях.

Без подтверждённого отдельного флага в пакете остались Злынка, Почеп, Севск, Трубчевск.

Файлы находятся в `assets/<slug>/index.svg`; при сборке их копии попадают в `dist/flags/<slug>.svg`.

## Состав коллекции

Жуковка и Стародуб представлены флагами муниципальных округов. В Севске не удалось подтвердить флаг с надписью «Севск 1146 г.». Для четырёх городов удалось подтвердить только районные флаги — [Злынка](https://www.vexillographia.ru/russia/subjects/towns/zlynka1.htm), [Почеп](https://www.vexillographia.ru/russia/subjects/towns/pochep.htm), [Севск](https://www.vexillographia.ru/russia/subjects/towns/sevsk1.htm), [Трубчевск](https://www.vexillographia.ru/russia/subjects/towns/trubchev.htm).

Названия городов в таблице превью ведут к источникам флагов. Подписи для атрибута `alt` хранятся в поле `flagAlt` в [`src/settlements.ts`](./src/settlements.ts).

## Превью

| Город | Флаг | Размер | slug |
| --- | --- | ---: | --- |
| [Брянск](<https://commons.wikimedia.org/wiki/File:Flag_of_Bryansk.png>) | <img src="./assets/bryansk/index.svg" width="120" alt="Брянск"> | 2,91 Кбайт | `bryansk` |
| [Дятьково](<https://commons.wikimedia.org/wiki/File:Flag_of_the_city_of_Dyatkovo,_2020.gif>) | <img src="./assets/dyatkovo/index.svg" width="120" alt="Дятьково"> | 910 байт | `dyatkovo` |
| [Жуковка](<https://www.vexillographia.ru/russia/subjects/towns/zhukovka1.htm>) | <img src="./assets/zhukovka/index.svg" width="120" alt="Жуковка"> | 4,41 Кбайт | `zhukovka` |
| [Карачев](<https://commons.wikimedia.org/wiki/File:Флаг_города_Карачев.png>) | <img src="./assets/karachev/index.svg" width="120" alt="Карачев"> | 5,71 Кбайт | `karachev` |
| [Клинцы](<https://commons.wikimedia.org/wiki/File:Флаг_города_Клинцы.jpg>) | <img src="./assets/klintsy/index.svg" width="120" alt="Клинцы"> | 2,13 Кбайт | `klintsy` |
| [Мглин](<https://commons.wikimedia.org/wiki/File:Флаг_города_Мглина.jpg>) | <img src="./assets/mglin/index.svg" width="120" alt="Мглин"> | 1,15 Кбайт | `mglin` |
| [Новозыбков](<https://commons.wikimedia.org/wiki/File:Flag_of_Novozybkov_(Bryansk_oblast).png>) | <img src="./assets/novozybkov/index.svg" width="120" alt="Новозыбков"> | 5,90 Кбайт | `novozybkov` |
| [Сельцо](<https://commons.wikimedia.org/wiki/File:Флаг_города_Сельцо_Брянской_области.png>) | <img src="./assets/seltso/index.svg" width="120" alt="Сельцо"> | 4,11 Кбайт | `seltso` |
| [Стародуб](<https://commons.wikimedia.org/wiki/File:Flag_of_Starodub.png>) | <img src="./assets/starodub/index.svg" width="120" alt="Стародуб"> | 2,34 Кбайт | `starodub` |
| [Сураж](<https://commons.wikimedia.org/wiki/File:Флаг_города_Сураж_Брянской_области.png>) | <img src="./assets/surazh/index.svg" width="120" alt="Сураж"> | 4,50 Кбайт | `surazh` |
| [Унеча](<https://commons.wikimedia.org/wiki/File:Флаг_города_Унеча.png>) | <img src="./assets/unecha/index.svg" width="120" alt="Унеча"> | 1,46 Кбайт | `unecha` |
| [Фокино](<https://commons.wikimedia.org/wiki/File:Flag_of_Fokino_(Bryansk_Oblast).png>) | <img src="./assets/fokino/index.svg" width="120" alt="Фокино"> | 4,59 Кбайт | `fokino` |

## Возможности

- Метаданные и SVG-флаги 12 городов.
- ESM-сборка с TypeScript-типами.
- Ленивые загрузчики для каждого флага.
- Поиск флага по slug, коду, русскому/английскому названию или alias.
- Прямой импорт SVG-файлов через `flags/<slug>` или `svg/<slug>`.

## Установка

После публикации в npm:

```bash
npm install @russian-flags/bryansk-oblast
```

Для локальной проверки из другого проекта:

```bash
npm install /path/to/bryansk-oblast
```

## Быстрый старт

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
  alt: "Флаг Брянска",
  className: "flag",
});

document.body.append(image);
```

`loadFlag` — алиас для `loadFlagImage`. Функция лениво импортирует модуль нужного флага, создаёт `<img>` и по умолчанию задаёт `loading="lazy"` и `decoding="async"`.

API создания изображений (`loadFlag`, `loadFlagImage`, `createFlagImage`) рассчитан на браузер и требует глобальный `Image`/DOM. Метаданные и функции поиска можно использовать в Node.js без DOM.

## Подключение SVG напрямую

```js
import bryanskFlag from "@russian-flags/bryansk-oblast/flags/bryansk";
import bryanskSvg from "@russian-flags/bryansk-oblast/svg/bryansk";

console.log(bryanskFlag);
console.log(bryanskSvg);
```

Вариант с расширением тоже поддерживается:

```js
import bryanskFlag from "@russian-flags/bryansk-oblast/flags/bryansk.svg";
import bryanskSvg from "@russian-flags/bryansk-oblast/svg/bryansk.svg";
```

`flags/<slug>` и `svg/<slug>` указывают на один и тот же файл внутри пакета:

```text
dist/flags/<slug>.svg
```

Default-импорт SVG возвращает URL-строку и требует сборщик с поддержкой SVG-ассетов, например Vite, webpack или Parcel. Нативный Node.js не импортирует `.svg` как JavaScript-модуль; для него используйте API метаданных или обычный путь к файлу.

После публикации пакет также можно использовать как источник SVG через npm CDN:

```html
<img src="https://unpkg.com/@russian-flags/bryansk-oblast@0.1.0/dist/flags/bryansk.svg" alt="Флаг Брянска" />
```

## Поиск города

В большинство функций можно передавать:

- slug: `"dyatkovo"`;
- код: `"DYATKOVO"`;
- русское название: `"Дятьково"`;
- английское название: `"Dyatkovo"`;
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

Ввод нормализуется: пробелы по краям удаляются, регистр не важен, `ё` считается как `е`, пробелы и `_` заменяются на `-`.

## Preload

`preloadFlag` запускает загрузку модуля SVG без ожидания результата. Это удобно на `hover`, `focus` или перед появлением строки во viewport.

```js
import { preloadFlag } from "@russian-flags/bryansk-oblast";

button.addEventListener("pointerenter", () => {
  preloadFlag("bryansk");
});
```

Неизвестные значения игнорируются и не выбрасывают ошибку.

## API

| Экспорт | Описание |
| --- | --- |
| `settlements` | Массив метаданных `{ slug, code, nameRu, nameEn, flagAlt, aliases }`. |
| `settlementSlugs` | Массив всех доступных slug. |
| `normalizeSettlementInput(input)` | Нормализует пользовательский ввод перед поиском. |
| `resolveSettlementSlug(input)` | Возвращает slug по slug, коду, названию или alias. |
| `getFlagModuleLoader(input)` | Возвращает ленивый загрузчик модуля флага или `undefined`. |
| `loadFlagModule(input)` | Лениво импортирует модуль флага. Бросает ошибку для неизвестного значения. |
| `loadFlagImage(input, options)` | В браузере загружает флаг и возвращает `HTMLImageElement`; отклоняет Promise для неизвестного значения. |
| `loadFlag(input, options)` | Алиас для `loadFlagImage` с тем же поведением. |
| `preloadFlag(input)` | Запускает загрузку модуля без ожидания результата. |
| `createFlagImage(src, defaultAlt, options)` | Создаёт и настраивает `<img>` для SVG-флага. |

## Типы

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

## Демо

```bash
cd examples
npm install
npm run dev
```

Vite откроет страницу примера в браузере. В отличие от npm API пакета, пример отображает SVG напрямую из `assets`.

## Разработка

```bash
npm install
npm run build
npm test
npm run typecheck
npm run pack:dry
npm run release:check
```

Сборка:

1. `scripts/build-source.js` читает `src/settlements.ts`, проверяет `assets/<slug>/index.svg` и генерирует TypeScript-исходники.
2. `scripts/build.js` собирает JavaScript через `esbuild` и копирует SVG в `dist/flags/<slug>.svg`.
3. `tsc -p tsconfig.build.json` генерирует `.d.ts` в `dist`.

Чтобы обновить флаг, замените файл `assets/<slug>/index.svg` и запустите `npm run build`. Сохраните у SVG атрибуты `xmlns="http://www.w3.org/2000/svg"` и `viewBox`: они нужны для проверки и масштабирования.

Каталог `examples/` исключён из npm-пакета через поле `files` в `package.json` и дополнительно через `.npmignore`.

## Репозиторий

- GitHub: <https://github.com/russian-flags/bryansk-oblast>
- Issues: <https://github.com/russian-flags/bryansk-oblast/issues>

## Лицензия

Код пакета распространяется по лицензии MIT. SVG-флаги изображают официальные муниципальные символы и не лицензируются этим пакетом на условиях MIT. Использование названий, эмблем и официальных символов может регулироваться отдельно; подробности см. в [LICENSE](./LICENSE).
