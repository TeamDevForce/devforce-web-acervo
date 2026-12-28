import '@testing-library/jest-dom/vitest'

// jsdom não implementa matchMedia, usado por useTheme
if (!window.matchMedia) {
  window.matchMedia = (query: string) =>
    ({
      matches: false,
      media: query,
      addEventListener: () => {},
      removeEventListener: () => {},
    }) as unknown as MediaQueryList
}
