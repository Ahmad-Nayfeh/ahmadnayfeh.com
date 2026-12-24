// The owner's rule (2026-12-23): Arabic addresses the reader without gender, so no commands
// ("تنزيل التطبيق", not "نزّل التطبيق"). Only forms that cannot be anything but a command are
// listed ("استخدم" is also "he used"). Words quoted from an app's own screen, «...», are left out,
// and so is the name of the installer's file ("Windows - ثبّت شاشة").
import { test } from "node:test"
import assert from "node:assert/strict"
import { readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"

const COMMANDS = "اضغط|انقر|افتح|اختر|انسخ|اكتب|احذف|اقرأ|ابحث|اسحب|انظر|اسمح|انتظر|ارجع|اطلب|ادخل|ابدأ|اترك|اذهب|احفظ|احصل|اجعل|اتبع|ادعم|اطّلع|تأكّد|حمّل|نزّل|ثبّت|جرّب|راسلني|تذكّر"
const command = new RegExp(`(?<![\\p{L}\\p{M}])[وف]?(?:${COMMANDS})(?:ي|وا|ه|ها)?(?![\\p{L}\\p{M}])`, "gu")

function files(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = join(dir, e.name)
    return e.isDirectory() ? files(p) : /\.(tsx?|mdx?|html)$/.test(e.name) ? [p] : []
  })
}

export function commands(text: string): string[] {
  return text.replace(/«[^»\n]*»|- ثبّت شاشة/g, "").match(command) ?? []
}

test("the search for commands finds them and nothing else", () => {
  assert.deepEqual(commands("ثبّت التطبيق، ثم اضغط الزر وافتحه"), ["ثبّت", "اضغط", "وافتحه"])
  assert.deepEqual(commands("تثبيت المثبّت والضغط على «افتح»، ثم يفتح المفتاح"), [])
})

test("Arabic texts give the reader no commands", () => {
  // The pages written by hand; the apps' own builds under public/apps are their projects' matter.
  const pages = ["voxa/privacy", "marathon/join", "marathon/privacy", "marathon/admin"].flatMap((d) => files(join("public/apps", d)))
  const found = [...["content", "i18n", "components", "app"].flatMap(files), ...pages]
    .filter((f) => !f.endsWith("search-words.ts")) // what people type, never shown
    .flatMap((f) => readFileSync(f, "utf8").split("\n").flatMap((line, i) => commands(line).map((w) => `${f}:${i + 1} ${w}`)))
  assert.deepEqual(found, [])
})
