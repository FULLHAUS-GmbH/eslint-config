// Minimal JSX typings so the fixtures don't depend on @types/react
declare global {
  namespace JSX {
    type Element = object;
    type IntrinsicElements = Record<string, Record<string, unknown>>;
  }
}

export {};
