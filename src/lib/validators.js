import { z } from "zod";

// tight regex whitelists
export const fullNameSchema = z.string()
  .min(3, "Full name required")
  .regex(/^[A-Za-z ,.'-]{3,60}$/, "Only letters and basic punctuation");

export const emailSchema = z.string().email("Invalid email");

export const passwordSchema = z.string().min(8, "Min 8 chars")
  .regex(/[A-Z]/, "At least one uppercase")
  .regex(/[a-z]/, "At least one lowercase")
  .regex(/\d/, "At least one number")
  .regex(/[^A-Za-z0-9]/, "At least one symbol");

export const amountSchema = z.string()
  .regex(/^(?:0|[1-9]\d*)(?:\.\d{1,2})?$/, "Money e.g. 1234.56");

export const currencySchema = z.string()
  .regex(/^(USD|EUR|GBP|ZAR|JPY|CNY|INR|AED)$/, "Unsupported currency");

export const swiftSchema = z.string()
  .regex(/^[A-Za-z]{4}[A-Za-z]{2}[A-Za-z0-9]{2}([A-Za-z0-9]{3})?$/, "Invalid SWIFT/BIC");

export const accountSchema = z.string()
  .regex(/^[0-9\-]{6,20}$/, "Digits and dashes only");

export const nameSchema = z.string()
  .regex(/^[A-Za-z ,.'-]{2,60}$/, "Only letters and basic punctuation");

export const referenceSchema = z.string()
  .max(35, "Max 35 chars")
  .regex(/^[A-Za-z0-9 ,.'-]*$/, "Alphanumeric + basic punctuation only");
