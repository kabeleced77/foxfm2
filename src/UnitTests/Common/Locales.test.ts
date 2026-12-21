import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const workspaceRoot = process.cwd();
const locales = {
  de: JSON.parse(readFileSync(join(workspaceRoot, "public/_locales/de/messages.json"), "utf8")),
  en: JSON.parse(readFileSync(join(workspaceRoot, "public/_locales/en/messages.json"), "utf8")),
} as Record<string, Record<string, { message?: unknown; [key: string]: unknown }>>;
const resourceSource = readFileSync(join(workspaceRoot, "src/Common/Ressource.ts"), "utf8");
// all source files (without the unit tests): texts are also used directly via new Ressource("key")
const sourceFiles = (directory: string): string[] =>
  readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return entry.name === "UnitTests" ? [] : sourceFiles(path);
    return /\.tsx?$/.test(entry.name) ? [path] : [];
  });
const sourceCode = sourceFiles(join(workspaceRoot, "src"))
  .map((path) => readFileSync(path, "utf8"))
  .join("\n");
const manifestSource = readFileSync(join(workspaceRoot, "src/manifest.json"), "utf8");
const resourceKeys = new Set([
  // the classes of Ressource.ts: super("key")
  ...[...resourceSource.matchAll(/super\("([^"]+)"\)|new Ressource\('([^']+)'\)/g)]
    .map((match) => match[1] ?? match[2]),
  // direct usages anywhere else: new Ressource("key")
  ...[...sourceCode.matchAll(/new Ressource\(\s*(["'])([^"']+)\1\s*,?\s*\)/g)]
    .map((match) => match[2]),
]);
const manifestKeys = new Set(
  [...manifestSource.matchAll(/__MSG_(.*?)__/g)].map((match) => match[1]),
);
const usedKeys = new Set([...resourceKeys, ...manifestKeys]);

/**
 * Names of the placeholders of a locale entry: the ones used in the message ($NAME$)
 * and the ones defined in its "placeholders" object. A number like $1 only occurs
 * inside of the definitions, so the names are what has to match between the locales.
 */
function placeholderNames(entry: { message?: unknown; placeholders?: unknown }): string[] {
  const used =
    typeof entry.message === "string"
      ? [...entry.message.matchAll(/\$([A-Za-z_@][A-Za-z0-9_@]*)\$/g)].map((match) =>
          match[1].toLowerCase(),
        )
      : [];
  const defined = Object.keys((entry.placeholders as object | undefined) ?? {}).map((name) =>
    name.toLowerCase(),
  );
  return [...new Set([...used, ...defined])].sort();
}

test("German and English locale files have identical keys", () => {
  const deKeys = new Set(Object.keys(locales.de));
  const enKeys = new Set(Object.keys(locales.en));
  const missingInEn = [...deKeys].filter((key) => !enKeys.has(key)).sort();
  const missingInDe = [...enKeys].filter((key) => !deKeys.has(key)).sort();

  expect({ missingInEn, missingInDe }).toEqual({ missingInEn: [], missingInDe: [] });
});

test("every resource and manifest message key exists in both locales", () => {
  const missingInDe = [...usedKeys].filter((key) => !(key in locales.de)).sort();
  const missingInEn = [...usedKeys].filter((key) => !(key in locales.en)).sort();

  expect({ missingInDe, missingInEn }).toEqual({ missingInDe: [], missingInEn: [] });
});

test("every locale entry has a string message", () => {
  for (const [locale, entries] of Object.entries(locales)) {
    for (const [key, entry] of Object.entries(entries)) {
      expect({ locale, key, message: entry.message }).toEqual({
        locale,
        key,
        message: expect.any(String),
      });
    }
  }
});

test("placeholders match between locales for every key", () => {
  for (const key of Object.keys(locales.de)) {
    if (!(key in locales.en)) continue; // reported by the test of the keys
    expect({ key, placeholders: placeholderNames(locales.de[key]) }).toEqual({
      key,
      placeholders: placeholderNames(locales.en[key]),
    });
  }
});

test("unused locale keys are reported", () => {
  const unusedKeys = [...new Set([...Object.keys(locales.de), ...Object.keys(locales.en)])]
    .filter((key) => !usedKeys.has(key))
    .sort();

  if (unusedKeys.length > 0) {
    console.warn(`Locale keys not referenced in the source code or manifest.json: ${unusedKeys.join(", ")}`);
  }
});
