import { describe, expect, it } from "vitest";

import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

/**
 * 離線 AI 腔調 Linter。
 *
 * 概念參考 sloptrim / quaiwei：以確定性模式掃描全站文案，
 * 一旦 AI 套話回流就讓 `npm run check` 直接失敗。
 *
 * 規範來源：docs/COPYWRITING_HUMANIZER.md
 */

const PROJECT_ROOT = join(__dirname, "..", "..");

/** 需要掃描的目錄。 */
const SCAN_TARGETS = ["src/app", "src/components", "src/data", "content"];

/** 需要掃描的獨立檔案（保留供明確指定時使用）。 */
const SCAN_FILES = ["content/wines/rocca-parelli-appassimento.md"];

const SCAN_EXTENSIONS = [".tsx", ".ts", ".md"];

export interface BannedAiCopyPattern {
  label: string;
  pattern: RegExp;
}

/**
 * 典型 AI 腔與元敘事套話。
 *
 * 對應 docs/COPYWRITING_HUMANIZER.md 第 1–4 節。
 */
export const BANNED_AI_COPY_PATTERNS: BannedAiCopyPattern[] = [
  // 旅遊稿／散文腔
  { label: "旅遊稿套話「在探索…的旅程中」", pattern: /在探索.{0,12}的旅程中/ },
  { label: "膨脹修辭「得天獨厚」", pattern: /得天獨厚/ },
  { label: "膨脹修辭「完美詮釋／完美展現」", pattern: /完美詮釋|完美展現/ },
  { label: "膨脹修辭「意想不到的共鳴」", pattern: /意想不到的共鳴/ },
  { label: "膨脹修辭「物超所值」", pattern: /物超所值/ },

  // 元敘事／設計自述
  {
    label: "元敘事「夜色檔案／收藏館／卡片清單」",
    pattern: /夜色檔案|夜色收藏館|更像收藏館|不只是卡片清單/,
  },
  { label: "程式碼變數名外洩「category 篩選器」", pattern: /category 篩選器/ },
  { label: "元敘事「方法論層面」", pattern: /方法論層面/ },
  { label: "承諾式套話「建立你自己的」", pattern: /建立你自己的/ },
  { label: "元敘事「升級成閱讀索引」", pattern: /升級成閱讀索引/ },
  { label: "技術自述「以本地 Markdown」", pattern: /以本地 Markdown/ },

  // SaaS 行銷語
  { label: "SaaS 行銷語「一鍵複製」", pattern: /一鍵複製/ },
];

function collectFiles(target: string): string[] {
  const absolute = join(PROJECT_ROOT, target);

  let stats: ReturnType<typeof statSync>;
  try {
    stats = statSync(absolute);
  } catch {
    return [];
  }

  if (stats.isFile()) {
    return [absolute];
  }

  const collected: string[] = [];

  for (const entry of readdirSync(absolute)) {
    const child = join(absolute, entry);

    if (statSync(child).isDirectory()) {
      collected.push(...collectFiles(relative(PROJECT_ROOT, child)));
      continue;
    }

    if (SCAN_EXTENSIONS.some((extension) => entry.endsWith(extension))) {
      collected.push(child);
    }
  }

  return collected;
}

function describePath(absolutePath: string): string {
  return relative(PROJECT_ROOT, absolutePath).split(sep).join("/");
}

describe("AI 腔調品管防線（copy-humanizer）", () => {
  const files = Array.from(
    new Set([
      ...SCAN_TARGETS.flatMap((target) => collectFiles(target)),
      ...SCAN_FILES.flatMap((file) => collectFiles(file)),
    ]),
  );

  it("有實際掃描到檔案，避免規則因路徑錯誤而空轉", () => {
    expect(files.length).toBeGreaterThan(0);
  });

  it.each(BANNED_AI_COPY_PATTERNS)(
    "全站文案不得出現「$label」",
    ({ pattern }) => {
      const violations: string[] = [];

      for (const file of files) {
        const content = readFileSync(file, "utf-8");

        content.split("\n").forEach((line, index) => {
          if (pattern.test(line)) {
            violations.push(
              `${describePath(file)}:${index + 1}  ${line.trim()}`,
            );
          }
        });
      }

      expect(
        violations,
        violations.length > 0
          ? `偵測到 ${violations.length} 處 AI 套話，請依 docs/COPYWRITING_HUMANIZER.md 改寫：\n${violations.join("\n")}`
          : undefined,
      ).toEqual([]);
    },
  );
});
