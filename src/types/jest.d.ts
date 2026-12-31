export {};

// expo-router/testing-library adds this matcher but ships no types for it
declare global {
  namespace jest {
    interface Matchers<R> {
      toHavePathname(pathname: string): R;
    }
  }
}
