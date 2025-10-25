import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Button from "../../ui/Button";
import { authService } from "../../../services/api/authService";
import PasswordInput from "../../ui/PasswordInput";
import { loginSchema } from "../../../services/zod/schemas/loginSchema";
import LanguageSwitcher from "../i18n/LanguageSwitcher";

type LoginFormData = z.infer<typeof loginSchema>;

const LoginForm = () => {
  const { t } = useTranslation();

  const {
    register,
    handleSubmit,
    formState: { errors },
    trigger,
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: "onChange",
  });

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onSubmit = async (data: LoginFormData) => {
    setLoading(true);

    try {
      const res = await authService.login({
        Email: data.email,
        Password: data.password,
      });
      localStorage.setItem("authToken", res.token);
      navigate("/");
    } catch (error) {
      console.error("Login error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-zinc-900 p-8 rounded-2xl w-full max-w-md shadow-xl space-y-6 relative"
    >
      <h2 className="text-2xl font-semibold text-center text-white">
        {t("login.title")}
      </h2>

      <div className="relative">
        <input
          type="email"
          {...register("email")}
          onChange={(e) => {
            register("email").onChange(e);
            trigger("email");
          }}
          placeholder={t("login.email")}
          className={`w-full px-4 py-2 rounded-lg bg-zinc-800 text-white border placeholder-zinc-500
              ${
                errors.email ? "border-red-500" : "border-zinc-700"
              } focus:outline-none focus:ring-2 focus:ring-zinc-600`}
        />

        <div className="h-5 mt-1">
          <AnimatePresence mode="wait">
            {errors.email && (
              <motion.p
                className="text-red-400 text-sm"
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

      <PasswordInput
        {...register("password")}
        onChange={(e) => {
          register("password").onChange(e);
          trigger("password");
        }}
        placeholder={t("login.password")}
        error={errors.password?.message}
      />

      <div className="flex justify-center">
        <Button type="submit" disabled={loading} className="w-full! min-h-11!">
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
            t("login.logIn")
          )}
        </Button>
      </div>

      <p className="text-center text-zinc-400 text-sm">
        {t("login.dontHaveAccount")}{" "}
        <Link
          to="/signup"
          className="text-green-400 hover:text-green-300 transition-colors font-medium"
        >
          {t("login.signUp")}
        </Link>
      </p>
      <div className="absolute top-4 right-4">
        <LanguageSwitcher />
      </div>
    </form>
  );
};

export default LoginForm;
