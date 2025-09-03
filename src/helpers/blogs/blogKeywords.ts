import { allowedKeywords } from "@/data/tagKeywords";

export function getBlogKeywords(title: string, content: string) {
  const keywords = new Set<string>();

  const allWords = title.split(/\s+/).concat(content.split(/\s+/));

  for (const word of allWords) {
    if (allowedKeywords.has(word.toLowerCase())) {
      keywords.add(word.toLowerCase());
    }
  }
  return Array.from(keywords);
}
