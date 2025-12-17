import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { CheckCircle, XCircle, Loader2 } from "lucide-react";
import Button from "../components/ui/Button";
import LanguageSwitcher from "../components/features/i18n/LanguageSwitcher";
import ThemeSwitcher from "../components/ThemeSwithcer";
import { authService } from "../services/api/authService";

const EmailConfirmation = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [status, setStatus] = useState<"loading" | "success" | "error">(
    "loading"
  );
  const [errorMessage, setErrorMessage] = useState<string>("");

  useEffect(() => {
    const confirmEmail = async () => {
      const email = searchParams.get("email");
      const token = searchParams.get("token");

      if (!email || !token) {
        setStatus("error");
        setErrorMessage(t("emailConfirm.missingParameters"));
        return;
      }

      try {
        await authService.confirmEmail({ email, token });
        setStatus("success");
      } catch (error: any) {
        console.error("Email confirmation error:", error);
        setStatus("error");

        if (error.response?.status === 400) {
          setErrorMessage(t("emailConfirm.invalidToken"));
        } else if (error.response?.status === 404) {
          setErrorMessage(t("emailConfirm.userNotFound"));
        } else {
          setErrorMessage(t("emailConfirm.errorOccurred"));
        }
      }
    };

    confirmEmail();
  }, [searchParams, t]);

  const handleNavigateToLogin = () => {
    navigate("/login");
  };

  const handleNavigateToHome = () => {
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 dark:from-zinc-900 dark:via-zinc-800 dark:to-zinc-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white dark:bg-zinc-900 px-8 py-10 rounded-2xl shadow-xl relative"
        >
          <div className="absolute top-4 right-4">
            <LanguageSwitcher />
          </div>
          <div className="absolute top-4 left-4">
            <ThemeSwitcher />
          </div>

          <div className="flex flex-col items-center space-y-6 mt-8">
            {status === "loading" && (
              <>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    repeat: Infinity,
                    ease: "linear",
                    duration: 1,
                  }}
                >
                  <Loader2 className="w-16 h-16 text-green-400" />
                </motion.div>
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white text-center">
                  {t("emailConfirm.confirming")}
                </h2>
                <p className="text-gray-600 dark:text-zinc-400 text-center">
                  {t("emailConfirm.pleaseWait")}
                </p>
              </>
            )}

            {status === "success" && (
              <>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", duration: 0.6 }}
                >
                  <CheckCircle className="w-16 h-16 text-green-500" />
                </motion.div>
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white text-center">
                  {t("emailConfirm.success")}
                </h2>
                <p className="text-gray-600 dark:text-zinc-400 text-center">
                  {t("emailConfirm.successMessage")}
                </p>
                <div className="flex flex-col w-full gap-3 pt-4">
                  <Button onClick={handleNavigateToLogin} className="w-full">
                    {t("emailConfirm.goToLogin")}
                  </Button>
                  <button
                    onClick={handleNavigateToHome}
                    className="text-gray-600 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                  >
                    {t("emailConfirm.goToHome")}
                  </button>
                </div>
              </>
            )}

            {status === "error" && (
              <>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", duration: 0.6 }}
                >
                  <XCircle className="w-16 h-16 text-red-500" />
                </motion.div>
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white text-center">
                  {t("emailConfirm.error")}
                </h2>
                <p className="text-red-600 dark:text-red-400 text-center">
                  {errorMessage}
                </p>
                <div className="flex flex-col w-full gap-3 pt-4">
                  <Button onClick={handleNavigateToHome} className="w-full">
                    {t("emailConfirm.goToHome")}
                  </Button>
                </div>
              </>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default EmailConfirmation;
