export type Strength = "low" | "medium" | "high";

export function generatePassword(length: number, strength: Strength): string {
  if (length <= 0) throw new Error("Password length must be greater than 0");

  const lowerCase = "abcdefghijklmnopqrstuvwxyz";
  const upperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const numbers = "0123456789";
  const symbols = "!@#$%^&*()_+[]{}|;:,.<>?/";

  let chars = "";

  switch (strength) {
    case "low":
      chars = lowerCase;
      break;
    case "medium":
      chars = lowerCase + upperCase + numbers;
      break;
    case "high":
      chars = lowerCase + upperCase + numbers + symbols;
      break;
    default:
      throw new Error("Invalid strength level");
  }

  let password = "";
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * chars.length);
    password += chars[randomIndex];
  }

  return password;
}