const KHMER_REGEX = /[\u1780-\u17FF]/;

export function containsKhmer(text: string): boolean {
  return KHMER_REGEX.test(text);
}

export function segmentGraphemes(text: string, locale = "en"): string[] {
  if (containsKhmer(text)) return [text];

  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    const segmenter = new Intl.Segmenter(locale, { granularity: "grapheme" });
    return Array.from(segmenter.segment(text), (part) => part.segment);
  }

  return Array.from(text);
}

export function segmentWords(text: string, locale = "en"): string[] {
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    const segmenter = new Intl.Segmenter(locale, { granularity: "word" });
    const words = Array.from(segmenter.segment(text), (part) => part.segment.trim());
    return words.filter(Boolean);
  }

  return text.split(/\s+/).filter(Boolean);
}

export function shouldAnimateTextByParts(text: string, locale: string): boolean {
  if (locale === "km") return false;
  return !containsKhmer(text);
}

export function segmentForTypewriter(text: string, locale: string): string[] {
  const segmentLocale = locale === "km" || containsKhmer(text) ? "km" : "en";

  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    const segmenter = new Intl.Segmenter(segmentLocale, {
      granularity: "grapheme",
    });
    return Array.from(segmenter.segment(text), (part) => part.segment);
  }

  return Array.from(text);
}
