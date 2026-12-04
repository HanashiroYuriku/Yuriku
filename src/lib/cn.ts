/** Join class names, skipping falsy values. Tiny on purpose: no merging logic needed here. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
