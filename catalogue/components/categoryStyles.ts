import type { CategoryId } from "@/lib/catalogue";

// Full class names, so Tailwind can find them in the source.
export const categoryStyles: Record<CategoryId, { tint: string; glyph: string; text: string }> = {
  build: {
    tint: "bg-category-build",
    glyph: "bg-category-build-glyph",
    text: "text-category-build-glyph",
  },
  testing: {
    tint: "bg-category-testing",
    glyph: "bg-category-testing-glyph",
    text: "text-category-testing-glyph",
  },
  packaging: {
    tint: "bg-category-packaging",
    glyph: "bg-category-packaging-glyph",
    text: "text-category-packaging-glyph",
  },
  quality: {
    tint: "bg-category-quality",
    glyph: "bg-category-quality-glyph",
    text: "text-category-quality-glyph",
  },
};
