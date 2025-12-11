import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowLeft, AlertCircle } from "lucide-react";
import Button from "../../ui/Button";
import { authService } from "../../../services/api/authService";
import PasswordInput from "../../ui/PasswordInput";
import { getLoginSchema } from "../../../services/zod/schemas/loginSchema";
import LanguageSwitcher from "../i18n/LanguageSwitcher";
import ThemeSwitcher from "../../ThemeSwithcer";

type LoginFormData = z.infer<ReturnType<typeof getLoginSchema>>;

const LoginForm = () => {
  const { t } = useTranslation();

  const {
    register,
    handleSubmit,
    formState: { errors },
    trigger,
  } = useForm<LoginFormData>({
    resolver: zodResolver(getLoginSchema(t)),
    mode: "onChange",
  });

  const [loading, setLoading] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const navigate = useNavigate();

  const onSubmit = async (data: LoginFormData) => {
    setLoading(true);
    setLoginError(null);

    try {
      const res = await authService.login({
        email: data.email,
        password: data.password,
      });
      navigate("/");
    } catch (error: any) {
      console.error("Login error:", error);

      if (error.response?.status === 401) {
        setLoginError(t("login.invalidCredentials"));
      } else if (error.response?.status === 400) {
        setLoginError(t("login.invalidInput"));
      } else {
        setLoginError(t("login.errorOccurred"));
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative w-full max-w-md">
      <Link
        to="/"
        className="absolute -top-12 left-0 p-2 rounded-full 
          text-gray-600 dark:text-zinc-400 
          hover:text-gray-900 dark:hover:text-white 
          hover:bg-gray-200/50 dark:hover:bg-zinc-800/50 
          transition-all duration-300"
      >
        <ArrowLeft className="w-6 h-6" />
      </Link>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-gray-100 dark:bg-zinc-900 px-8 pt-10 pb-14 rounded-2xl w-full shadow-xl space-y-6 relative transition-colors duration-300"
      >
        <h2 className="text-2xl font-semibold text-center text-gray-900 dark:text-white">
          {t("login.title")}
        </h2>

        <div className="relative">
          <input
            type="email"
            {...register("email")}
            onChange={(e) => {
              register("email").onChange(e);
              trigger("email");
              if (loginError) setLoginError(null);
            }}
            placeholder={t("login.email")}
            className={`w-full px-4 py-2 rounded-lg
            bg-gray-50 dark:bg-zinc-800
            text-gray-900 dark:text-white
            border placeholder:text-gray-400 dark:placeholder:text-zinc-500
            ${
              errors.email
                ? "border-red-500"
                : "border-gray-300 dark:border-zinc-700"
            }
            focus:outline-none focus:ring-2 focus:ring-green-400
          `}
          />

          <AnimatePresence mode="wait">
            {errors.email && (
              <motion.p
                className="absolute left-0 top-full mt-1 text-red-500 text-xs font-medium pointer-events-none"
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

        <div className="relative">
          <PasswordInput
            {...register("password")}
            onChange={(e) => {
              register("password").onChange(e);
              trigger("password");
              if (loginError) setLoginError(null);
            }}
            placeholder={t("login.password")}
            className="bg-gray-50 dark:bg-zinc-800 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-zinc-500"
          />

          <AnimatePresence mode="wait">
            {errors.password && (
              <motion.p
                className="absolute left-0 top-full mt-1 text-red-500 text-xs font-medium pointer-events-none"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
              >
                {errors.password.message}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <div className="flex justify-center">
          <Button type="submit" disabled={loading} className="w-full min-h-11">
            {loading ? (
              <motion.span
                animate={{ rotate: 360 }}
                transition={{
                  repeat: Infinity,
                  ease: "linear",
                  duration: 1,
                }}
                className="border-2 border-t-transparent border-gray-900 dark:border-white rounded-full w-5 h-5"
              />
            ) : (
              t("login.logIn")
            )}
          </Button>
        </div>

        <p className="text-center text-gray-600 dark:text-zinc-400 text-sm">
          {t("login.dontHaveAccount")}{" "}
          <Link
            to="/signup"
            className="text-green-500 dark:text-green-400 hover:text-green-400 dark:hover:text-green-300 transition-colors font-medium"
          >
            {t("login.signUp")}
          </Link>
        </p>

        <AnimatePresence mode="wait">
          {loginError && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.3 }}
              className="absolute bottom-3 left-0 right-0 px-8 flex justify-center"
            >
              <div className="flex items-center gap-2 p-2 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 w-full justify-center">
                <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400 flex-shrink-0" />
                <p className="text-xs text-red-600 dark:text-red-400 font-medium">
                  {loginError}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="absolute top-4 right-4">
          <LanguageSwitcher />
        </div>
        <div className="absolute top-4 left-4">
          <ThemeSwitcher />
        </div>
      </form>
    </div>
  );
};

export default LoginForm;
