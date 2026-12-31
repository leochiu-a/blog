import type { KeyboardEvent } from "react";

/**
 * Whether a keydown belongs to an input method, like the Enter that commits a
 * Zhuyin candidate, and so is not the field's to act on. Safari reports that
 * keydown as keyCode 229 with `isComposing` already false.
 */
export function isComposing(event: KeyboardEvent): boolean {
  return event.nativeEvent.isComposing || event.keyCode === 229;
}
