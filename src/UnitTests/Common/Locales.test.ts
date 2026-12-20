import { readFileSync } from "node:fs";
import { join } from "node:path";

const workspaceRoot = process.cwd();
const locales = {
  de: JSON.parse(readFileSync(join(workspaceRoot, "public/_locales/de/messages.json"), "utf8")),
  en: JSON.parse(readFileSync(join(workspaceRoot, "public/_locales/en/messages.json"), "utf8")),
} as Record<string, Record<string, { message?: unknown; [key: string]: unknown }>>;
const resourceSource = readFileSync(join(workspaceRoot, "src/Common/Ressource.ts"), "utf8");
const manifestSource = readFileSync(join(workspaceRoot, "src/manifest.json"), "utf8");
const resourceKeys = new Set(
  [...resourceSource.matchAll(/super\("([^"]+)"\)|new Ressource\('([^']+)'\)/g)]
    .map((match) => match[1] ?? match[2]),
);
const manifestKeys = new Set(
  [...manifestSource.matchAll(/__MSG_(.*?)__/g)].map((match) => match[1]),
);
const usedKeys = new Set([...resourceKeys, ...manifestKeys]);

function placeholders(message: string): string[] {
  return [...message.matchAll(/(?<!\$)\$([1-9])(?!\d)/g)]
    .map((match) => match[1])
    .sort();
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

test("placeholder numbers match between locales for every key", () => {
  for (const key of Object.keys(locales.de)) {
    const deMessage = locales.de[key].message;
    const enMessage = locales.en[key].message;
    if (typeof deMessage === "string" && typeof enMessage === "string") {
      expect({ key, de: placeholders(deMessage), en: placeholders(enMessage) }).toEqual({
        key,
        de: placeholders(enMessage),
        en: placeholders(enMessage),
      });
    }
  }
});

test("unused locale keys are reported", () => {
  const unusedKeys = [...new Set([...Object.keys(locales.de), ...Object.keys(locales.en)])]
    .filter((key) => !usedKeys.has(key))
    .sort();

  if (unusedKeys.length > 0) {
    console.warn(`Locale keys not referenced in Ressource.ts or manifest.json: ${unusedKeys.join(", ")}`);
  }
});
