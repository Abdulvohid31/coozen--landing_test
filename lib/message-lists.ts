export type LegalSection = {
  heading: string;
  paragraphs: string[];
};

function isStringList(value: unknown): value is string[] {
  return (
    Array.isArray(value) && value.every((item) => typeof item === "string")
  );
}

export function toStringList(value: unknown): string[] {
  return isStringList(value) ? value : [];
}

export function toLegalSections(value: unknown): LegalSection[] {
  if (!Array.isArray(value)) return [];

  return value.flatMap((item: unknown) => {
    if (typeof item !== "object" || item === null) return [];
    const { heading, paragraphs } = item as Record<string, unknown>;
    return typeof heading === "string" && isStringList(paragraphs)
      ? [{ heading, paragraphs }]
      : [];
  });
}
