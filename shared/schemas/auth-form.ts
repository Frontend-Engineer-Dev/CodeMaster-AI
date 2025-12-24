import { z } from "zod";

// ----------------------------------------
// Base Schema for Shared Auth Fields
// ----------------------------------------
export const authBaseSchema = z.object({
  fullName: z
    .string({ message: "Full name is required!" })
    .nonempty("Full name is required!") // prevents empty ""
    .min(3, { message: "Full name must be at least 3 characters" })
    .max(50, { message: "Full name must not exceed 50 characters" })
    .transform((val) => val.trim())
    .optional(), // Keep optional for login (correct)

  email: z
    .email({ message: "Invalid email address" })
    .nonempty("Email is required!")
    .transform((val) => val.trim()),

  password: z
    .string({ message: "Password is required!" })
    .nonempty("Password is required!")
    .min(8, { message: "Password must be at least 8 characters long" })
    .max(32, { message: "Password must be at most 32 characters long" })
    .regex(/[A-Z]/, {
      message: "Password must contain at least one uppercase letter",
    })
    .regex(/[a-z]/, {
      message: "Password must contain at least one lowercase letter",
    })
    .regex(/[0-9]/, { message: "Password must contain at least one number" })
    .regex(/[^A-Za-z0-9]/, {
      message: "Password must contain at least one special character",
    })
    .transform((val) => val.trim()),

  rememberMe: z.boolean().catch(false),
});

// ----------------------------------------
// SIGN-IN FORM SCHEMA
// ----------------------------------------
export const signInFormSchema = authBaseSchema.pick({
  email: true,
  password: true,
  rememberMe: true,
});

// Type
export type SignInFormType = z.infer<typeof signInFormSchema>;

// ----------------------------------------
// SIGN-UP FORM SCHEMA
// ----------------------------------------
export const signUpFormSchema = authBaseSchema
  .pick({
    fullName: true,
    email: true,
    password: true,
  })
  .extend({
    agreeToTerms: z.boolean().refine((val) => val === true, {
      message: "You must agree to the terms and conditions",
    }),
  });

// Type
export type SignUpFormType = z.infer<typeof signUpFormSchema>;

// ----------------------------------------
// PASSWORD RESET FORM SCHEMA
// ----------------------------------------
export const passwordResetFormSchema = authBaseSchema.pick({
  email: true,
});

// Type
export type PasswordResetFormType = z.infer<typeof passwordResetFormSchema>;

// ----------------------------------------
// PASSWORD CHANGE FORM SCHEMA
// ----------------------------------------
export const passwordChangeFormSchema = authBaseSchema.pick({
  password: true,
});

// Type
export type PasswordChangeFormType = z.infer<typeof passwordChangeFormSchema>;