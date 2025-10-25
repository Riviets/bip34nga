import { z } from "zod";

export const getLoginSchema = (t: (key: string) => string) =>
  z.object({
    email: z.string().email(t("validation.email")),
    password: z
      .string()
      .min(6, t("validation.passwordMin"))
      .max(20, t("validation.passwordMax")),
  });
