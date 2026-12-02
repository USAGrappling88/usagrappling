export interface TextPart { text: string; href?: string }

export function faqTextParts(text: string): TextPart[] {
  const pattern = /https?:\/\/[^\s]+|[\w.+-]+@[\w.-]+\.[a-z]{2,}|512-886-3151|\b911\b|\/(?:coaches-officials|world-team-petition|team-usa|collegiate|events|rules)\b/g;
  const parts: TextPart[] = [];
  let position = 0;
  for (const match of text.matchAll(pattern)) {
    const index = match.index ?? 0;
    if (index > position) parts.push({ text: text.slice(position, index) });
    const label = match[0].replace(/[.,;:)]+$/, "");
    const href = label.includes("@") ? `mailto:${label}` : label === "512-886-3151" ? "tel:+15128863151" : label === "911" ? "tel:911" : label;
    parts.push({ text: label, href });
    position = index + label.length;
  }
  if (position < text.length) parts.push({ text: text.slice(position) });
  return parts;
}