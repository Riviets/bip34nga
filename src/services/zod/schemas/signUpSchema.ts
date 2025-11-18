import { z } from "zod";

export const getSignupSchema = (t: (key: string) => string) =>
  z
    .object({
      name: z.string().min(2, t("validation.nameMin")),
      email: z.string().email(t("validation.email")),
      password: z
        .string()
        .min(8, t("validation.passwordMin"))
        .regex(/[a-z]/, t("validation.passwordLowercase"))
        .regex(/[A-Z]/, t("validation.passwordUppercase"))
        .regex(/[0-9]/, t("validation.passwordNumber"))
        .regex(/[^a-zA-Z0-9]/, t("validation.passwordSpecial")),
      confirmPassword: z.string(),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: t("validation.passwordsDontMatch"),
      path: ["confirmPassword"],
    });
