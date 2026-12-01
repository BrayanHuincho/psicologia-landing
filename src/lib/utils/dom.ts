export const qs = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  root.querySelector<T>(sel);

export const qsa = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T>(sel));

export const MQ = {
  desktop: "(min-width: 1001px)",
  mobile: "(max-width: 1000px)",
  reduce: "(prefers-reduced-motion: reduce)",
} as const;
