import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import PageWrapper from "../components/PageWrapper";
import ProtectedRoute from "../components/ProtectedRoute";
import Button from "../components/ui/Button";
import Title from "../components/ui/Title";
import { authService } from "../services/api/authService";

const ProfilePage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const openAdmin = () => {
    window.open("/admin", "_blank");
  };

  const handleLogout = () => {
    authService.logout();
    navigate("/login");
  };

  return (
    <ProtectedRoute>
      <PageWrapper>
        <main className="py-14">
          <div className="max-w-[1260px] px-[10px] mx-auto">
            <Title>{t("profile.title")}</Title>
            <div className="flex gap-3 mt-6">
              <Button onClick={openAdmin}>{t("profile.admin")}</Button>
              <Button
                onClick={handleLogout}
                className="bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white border-2 border-zinc-900 dark:border-white hover:bg-zinc-100 dark:hover:bg-zinc-700"
              >
                {t("profile.logout")}
              </Button>
            </div>
          </div>
        </main>
      </PageWrapper>
    </ProtectedRoute>
  );
};

export default ProfilePage;
