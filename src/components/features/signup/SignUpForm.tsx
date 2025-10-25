import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Button from "../../ui/Button";
import PasswordInput from "../../ui/PasswordInput";
import { authService } from "../../../services/api/authService";
import { getSignupSchema } from "../../../services/zod/schemas/signUpSchema";
import LanguageSwitcher from "../i18n/LanguageSwitcher";
import ThemeSwitcher from "../../ThemeSwithcer";

type SignupFormData = z.infer<ReturnType<typeof getSignupSchema>>;

const SignupForm = () => {
  const { t } = useTranslation();

  const {
    register,
    handleSubmit,
    formState: { errors },
    trigger,
  } = useForm<SignupFormData>({
    resolver: zodResolver(getSignupSchema(t)),
    mode: "onChange",
  });

  const [loading, setLoading] = useState(false);

  const onSubmit = async (data: SignupFormData) => {
    setLoading(true);
    try {
      await authService.signup({
        Email: data.email,
        Name: data.name,
        Password: data.password,
        ConfirmPassword: data.confirmPassword,
        ClientConfirmationUrl: "http://localhost:5173/confirm-email",
      });
    } catch (error) {
      console.error("Signup error:", error);
    } finally {
      setLoading(false);
    }
  };

  const inputBaseClasses = `
    w-full px-4 py-2 rounded-lg 
    bg-gray-50 dark:bg-zinc-800 
    text-gray-900 dark:text-white 
    border ${
      errors.name ? "border-red-500" : "border-gray-300 dark:border-zinc-700"
    } 
    placeholder-gray-400 dark:placeholder-zinc-500
    focus:outline-none focus:ring-2 focus:ring-green-400
  `;

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-gray-50 dark:bg-zinc-900 px-8 pb-3 pt-10 rounded-2xl w-full max-w-xl shadow-xl space-y-6 relative"
    >
      <h2 className="text-2xl font-semibold text-center text-gray-900 dark:text-white mb-12">
        {t("signup.title")}
      </h2>

      <div className="flex gap-4 justify-center">
        <div className="flex flex-col gap-7 flex-1">
          <div className="relative w-full">
            <input
              type="text"
              {...register("name")}
              onChange={(e) => {
                register("name").onChange(e);
                trigger("name");
              }}
              placeholder={t("signup.name")}
              className={inputBaseClasses}
            />
            <div className="h-5 mt-1">
              <AnimatePresence mode="wait">
                {errors.name && (
                  <motion.p
                    className="text-red-500 text-sm"
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2 }}
                  >
                    {errors.name.message}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="relative w-full">
            <input
              type="email"
              {...register("email")}
              onChange={(e) => {
                register("email").onChange(e);
                trigger("email");
              }}
              placeholder={t("signup.email")}
              className={inputBaseClasses}
            />
            <div className="h-5 mt-1">
              <AnimatePresence mode="wait">
                {errors.email && (
                  <motion.p
                    className="text-red-500 text-sm"
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2 }}
                  >
                    {errors.email.message}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-7 flex-1">
          <PasswordInput
            {...register("password")}
            onChange={(e) => {
              register("password").onChange(e);
              trigger("password");
            }}
            placeholder={t("signup.password")}
            error={errors.password?.message}
            className="w-full"
          />

          <PasswordInput
            {...register("confirmPassword")}
            onChange={(e) => {
              register("confirmPassword").onChange(e);
              trigger("confirmPassword");
            }}
            placeholder={t("signup.confirmPassword")}
            error={errors.confirmPassword?.message}
            className="w-full"
          />
        </div>
      </div>

      <div className="flex justify-center">
        <Button
          type="submit"
          disabled={loading}
          className="w-full! min-h-11! max-w-[400px]"
        >
          {loading ? (
            <motion.span
              animate={{ rotate: 360 }}
              transition={{
                repeat: Infinity,
                ease: "linear",
                duration: 1,
              }}
              className="border-2 border-t-transparent border-white rounded-full w-5 h-5"
            />
          ) : (
            t("signup.signUp")
          )}
        </Button>
      </div>

      <p className="text-center text-gray-600 dark:text-zinc-400 text-sm">
        {t("signup.alreadyHaveAccount")}{" "}
        <Link
          to="/login"
          className="text-green-400 hover:text-green-300 transition-colors font-medium"
        >
          {t("signup.logIn")}
        </Link>
      </p>
      <div className="absolute top-4 right-4">
        <LanguageSwitcher />
      </div>
      <div className="absolute top-4 left-4">
        <ThemeSwitcher />
      </div>
    </form>
  );
};

export default SignupForm;
