export const SOLID_HEADER_SCROLL_THRESHOLD = 24;

export const shouldUseSolidHeader = (scrollY: number) => scrollY > SOLID_HEADER_SCROLL_THRESHOLD;
