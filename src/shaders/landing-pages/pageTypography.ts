import type { CSSProperties } from "react";

export type LandingPageCustomization = Record<string, unknown>;

export type PageTypographyProps = {
  headingFont?: string;
  bodyFont?: string;
  headingWeight?: number;
  bodyWeight?: number;
  letterSpacing?: number;
  lineHeight?: number;
};

export type TypographyRecipe = Record<string, unknown>;

/**
 * Typography customization is optional. Without explicit values, the source
 * landing page keeps its authored typography unchanged.
 */
export function applyPageCustomization(
  _frame: HTMLIFrameElement | null,
  _customization?: LandingPageCustomization,
): void {
  // No overrides are applied by default.
}

export function usePageTypography(
  _recipe: TypographyRecipe,
  _type?: PageTypographyProps,
): LandingPageCustomization | undefined {
  return undefined;
}

type SplitProps = PageTypographyProps & {
  className?: string;
  srcDoc?: string;
  style?: CSSProperties;
};

export function splitTypographyProps<T extends SplitProps>(
  props: T,
): [PageTypographyProps, Omit<T, keyof PageTypographyProps>] {
  const {
    headingFont,
    bodyFont,
    headingWeight,
    bodyWeight,
    letterSpacing,
    lineHeight,
    ...frame
  } = props;
  return [
    { headingFont, bodyFont, headingWeight, bodyWeight, letterSpacing, lineHeight },
    frame as Omit<T, keyof PageTypographyProps>,
  ];
}
