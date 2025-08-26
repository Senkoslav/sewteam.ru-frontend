/// <reference types="vite/client" />

interface ImportMeta {
  readonly glob: <T = { default: string }>(
    pattern: string,
    options?: { eager: boolean }
  ) => Record<string, () => Promise<T>>;
}
