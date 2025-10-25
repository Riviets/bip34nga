import PageWrapper from "../components/PageWrapper";
import ProtectedRoute from "../components/ProtectedRoute";
import Button from "../components/ui/Button";
import Title from "../components/ui/Title";
import { useTranslation } from "react-i18next";

const ProfilePage = () => {
  const { t } = useTranslation();

  const openAdmin = () => {
    window.open("/admin", "_blank");
  };

  return (
    <ProtectedRoute>
      <PageWrapper>
        <main className="py-14">
          <div className="max-w-[1260px] px-[10px] mx-auto">
            <Title>{t("profile.title")}</Title>
            <Button onClick={openAdmin}>{t("profile.admin")}</Button>
          </div>
        </main>
      </PageWrapper>
    </ProtectedRoute>
  );
};

export default ProfilePage;
