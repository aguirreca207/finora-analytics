import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Enter a valid email."),
  password: z.string().min(8, "Password must be at least 8 characters.")
});

export const registerSchema = loginSchema.extend({
  name: z.string().min(2, "Name is required.")
});

export const filterSchema = z.object({
  range: z.enum(["7d", "30d", "90d", "12m"]).default("30d"),
  metric: z.string().optional()
});
