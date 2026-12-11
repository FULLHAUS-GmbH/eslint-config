// Minimal JSX typings so the fixtures don't depend on @types/react
declare global {
  namespace JSX {
    type Element = object;

    interface IntrinsicElements {
      [name: string]: Record<string, unknown>;
    }
  }
}

export {};
