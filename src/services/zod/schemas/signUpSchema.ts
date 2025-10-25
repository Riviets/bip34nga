import { z } from "zod";

export const getSignupSchema = (t: (key: string) => string) =>
  z
    .object({
      name: z.string().min(2, t("validation.nameMin")),
      email: z.string().email(t("validation.email")),
      password: z
        .string()
        .min(6, t("validation.passwordMin"))
        .max(20, t("validation.passwordMax")),
      confirmPassword: z.string(),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: t("validation.passwordsDontMatch"),
      path: ["confirmPassword"],
    });
