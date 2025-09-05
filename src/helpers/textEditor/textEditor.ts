/**
 * Text editor utility functions for markdown formatting
 */

/**
 * Wraps text with bold markdown syntax
 */
export function makeBold(text: string): string {
  return `**${text.trim()}**`;
}

/**
 * Checks if text is wrapped with bold markdown syntax
 */
export function isBold(text: string): boolean {
  return text.startsWith("**") && text.endsWith("**");
}

/**
 * Wraps text with italic markdown syntax
 */
export function makeItalic(text: string): string {
  return `*${text.trim()}*`;
}

/**
 * Checks if text is wrapped with italic markdown syntax
 */
export function isItalic(text: string): boolean {
  return (
    (text.startsWith("*") && text.endsWith("*") && !text.startsWith("**")) ||
    (text.startsWith("_") && text.endsWith("_") && !text.startsWith("__"))
  );
}

/**
 * Wraps text with code markdown syntax
 */
export function makeCode(text: string): string {
  return `\`${text.trim()}\``;
}

/**
 * Checks if text is wrapped with code markdown syntax
 */
export function isCode(text: string): boolean {
  return text.startsWith("`") && text.endsWith("`");
}
