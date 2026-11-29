import { pinyin } from "pinyin-pro";

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export const majorInitialLetters = LETTERS;

/** 取中文专业名拼音首字母（A-Z），无法识别时归为 # */
export function getPinyinInitial(text: string): string {
  const first = text.trim().charAt(0);
  if (!first) {
    return "#";
  }
  if (/[A-Za-z]/.test(first)) {
    return first.toUpperCase();
  }
  const initial = pinyin(first, {
    pattern: "first",
    toneType: "none",
    type: "string",
  })
    .trim()
    .charAt(0)
    .toUpperCase();
  return /[A-Z]/.test(initial) ? initial : "#";
}
