import type { CSSProperties } from "react";

/** Stagger delay for [data-reveal] elements, in milliseconds. */
export function delay(ms: number): CSSProperties {
  return { "--d": `${ms}ms` } as CSSProperties;
}

/** Custom properties for an element, e.g. vars({ "--step": 2 }). */
export function vars(v: Record<`--${string}`, string | number>): CSSProperties {
  return v as CSSProperties;
}
