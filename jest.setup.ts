import '@testing-library/jest-dom';

jest.mock('nanoid', () => {
  let c = 0;

  return {
    // Incrementing id to keep some uniqueness across a test run
    nanoid: () => `test-id-${++c}`,
    // If your code imports customAlphabet, provide a lightweight mock
    customAlphabet: (alphabet: string, size: number) => () => {
      // Deterministic pseudo id using first char of alphabet repeated
      const ch = (alphabet && alphabet[0]) || 'x';

      return ch.repeat(Math.min(size, 10));
    }
  };
});
