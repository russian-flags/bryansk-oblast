import assert from "node:assert/strict";
import {
  getFlagModuleLoader,
  loadFlag,
  loadFlagImage,
  loadFlagModule,
  preloadFlag,
} from "../dist/dynamic.js";
import { settlements } from "../dist/index.js";
import { installTestImage } from "./helpers/test-image.js";

const ImageCtor = installTestImage();

assert.equal(loadFlag, loadFlagImage);

const bryanskLoader = getFlagModuleLoader("bryansk");
assert.equal(typeof bryanskLoader, "function");
assert.equal(getFlagModuleLoader(" BRYANSK "), bryanskLoader);
assert.equal(getFlagModuleLoader("Брянск"), bryanskLoader);
assert.equal(getFlagModuleLoader("DYATKOVO"), getFlagModuleLoader("dyatkovo"));
assert.equal(getFlagModuleLoader("Diatkovo"), getFlagModuleLoader("dyatkovo"));
assert.equal(getFlagModuleLoader("unknown"), undefined);

assert.doesNotThrow(() => preloadFlag("bryansk"));
assert.doesNotThrow(() => preloadFlag("unknown"));

const bryanskModule = await loadFlagModule("Bryansk");
assert.equal(bryanskModule.default, bryanskModule.createImage);
assert.equal(typeof bryanskModule.createImage, "function");
assert.ok(bryanskModule.src.endsWith("/flags/bryansk.svg"));

const moduleImage = bryanskModule.createImage({ className: "module-image" });
assert.ok(moduleImage instanceof ImageCtor);
assert.equal(moduleImage.className, "module-image");
assert.ok(moduleImage.src.endsWith("/flags/bryansk.svg"));

const loadedImage = await loadFlagImage("BRYANSK", {
  alt: "Lazy Bryansk",
  className: "loaded-image",
});
assert.ok(loadedImage instanceof ImageCtor);
assert.equal(loadedImage.alt, "Lazy Bryansk");
assert.equal(loadedImage.className, "loaded-image");
assert.equal(loadedImage.loading, "lazy");
assert.equal(loadedImage.decoding, "async");
assert.ok(loadedImage.src.endsWith("/flags/bryansk.svg"));

const aliasImage = await loadFlag("Diatkovo", { alt: "Alias Dyatkovo" });
assert.ok(aliasImage instanceof ImageCtor);
assert.equal(aliasImage.alt, "Alias Dyatkovo");

await assert.rejects(
  () => loadFlagModule("unknown"),
  /Unknown Bryansk Oblast settlement: unknown/
);
await assert.rejects(
  () => loadFlagImage("unknown"),
  /Unknown Bryansk Oblast settlement: unknown/
);

for (const { slug, code, nameRu, flagAlt } of settlements) {
  const mod = await loadFlagModule(code);
  assert.equal(mod, await loadFlagModule(nameRu));
  assert.ok(mod.src.endsWith("/flags/" + slug + ".svg"));
  const image = await loadFlag(slug);
  assert.equal(image.src, mod.src);
  assert.match(flagAlt, /^Флаг(?: |: )\S/);
  assert.equal(image.alt, flagAlt);
}
