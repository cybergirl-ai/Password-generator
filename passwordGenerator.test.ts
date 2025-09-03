import { generatePassword } from "./passwordGenerator";

describe("generatePassword function", () => {
  test("should generate password with correct length", () => {
    const pwd = generatePassword(12, "medium");
    expect(pwd.length).toBe(12);
  });

  test("should throw error for length <= 0", () => {
    expect(() => generatePassword(0, "low")).toThrow("Password length must be greater than 0");
  });

  test("should generate only lowercase for low strength", () => {
    const pwd = generatePassword(15, "low");
    expect(/^[a-z]+$/.test(pwd)).toBe(true);
  });

  test("should include uppercase and numbers for medium strength", () => {
    const pwd = generatePassword(20, "medium");
    expect(/^[A-Za-z0-9]+$/.test(pwd)).toBe(true);
  });

  test("should include symbols for high strength", () => {
    const pwd = generatePassword(25, "high");
    expect(/^[A-Za-z0-9!@#$%^&*()_+\[\]{}|;:,.<>?/]+$/.test(pwd)).toBe(true);
  });

  test("should throw error for invalid strength", () => {
    // @ts-expect-error testing invalid input
    expect(() => generatePassword(10, "super")).toThrow("Invalid strength level");
  });
});