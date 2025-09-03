export { };

declare global {
  namespace PlaywrightTest {
    interface Matchers<R> {
      toPassLLMRubric(expected: string): R;
      toBeNumber(): R;
    }
  }
}
