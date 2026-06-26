import { z } from "zod";

/**
 * Base user schema for validation.
 * All fields are required strings with minimum length validation.
 */
const userSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email format"),
  phone: z.string().min(1, "Phone is required"),
  website: z.string().min(1, "Website is required"),
  company: z.string().min(1, "Company is required"),
  city: z.string().min(1, "City is required"),
});

/**
 * Zod schema for validating user creation requests.
 * Validates request body with all required user fields.
 */
export const createUserSchema = z.object({
  body: userSchema,
});

/**
 * Zod schema for validating user update requests.
 * Validates request body with optional user fields (partial update).
 */
export const updateUserSchema = z.object({
  body: userSchema.partial(),
});

/**
 * Zod schema for validating user replacement requests.
 * Validates request body with all required user fields (full replacement).
 */
export const replaceUserSchema = z.object({
  body: userSchema,
});

/**
 * Zod schema for validating user ID in route parameters.
 * Ensures the ID is a valid number string.
 */
export const userIdSchema = z.object({
  params: z.object({
    id: z.string().refine((val) => !Number.isNaN(Number(val)), {
      message: "User ID must be a number",
    }),
  }),
});