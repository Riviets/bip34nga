import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import PageWrapper from "../components/PageWrapper";
import ProtectedRoute from "../components/ProtectedRoute";
import Button from "../components/ui/Button";
import Title from "../components/ui/Title";
import { authService } from "../services/api/authService";
import { useQuery } from "@tanstack/react-query";
import { jwtDecode } from "jwt-decode";

interface JwtPayload {
  role?: string;
  [key: string]: any;
}

const ProfilePage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const {
    data: user,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["me"],
    queryFn: () => authService.getMe(),
  });

  const isAdmin = () => {
    try {
      const token = localStorage.getItem("authToken");
      if (!token) return false;

      const decoded = jwtDecode<JwtPayload>(token);
      return decoded.role === "Admin";
    } catch (error) {
      console.error("Error decoding token:", error);
      return false;
    }
  };

  const openAdmin = () => {
    window.open("/admin");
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

            {isLoading && (
              <div className="mt-8 flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-zinc-900 dark:border-white"></div>
              </div>
            )}

            {error && (
              <div className="mt-8 p-6 bg-red-50 dark:bg-red-900/20 border-2 border-red-500 rounded-xl">
                <p className="text-red-600 dark:text-red-400 text-lg font-medium">
                  {t("profile.loadError")}
                </p>
              </div>
            )}

            {user && (
              <div className="mt-8 bg-gradient-to-br from-white to-zinc-50 dark:from-zinc-900 dark:to-zinc-800 rounded-2xl shadow-xl border border-zinc-200 dark:border-zinc-700 overflow-hidden">
                <div className="h-32 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>

                <div className="px-8 pb-8 -mt-16">
                  <div className="relative inline-block">
                    <img
                      src={
                        user.avatarUrl ||
                        `https://ui-avatars.com/api/?name=${encodeURIComponent(
                          user.userName
                        )}&background=random`
                      }
                      alt="avatar"
                      className="w-32 h-32 rounded-full border-4 border-white dark:border-zinc-900 shadow-lg object-cover"
                    />
                    {!user.avatarUrl && (
                      <div className="absolute -bottom-2 -right-2 bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1 rounded-full shadow-md">
                        {t("profile.noAvatarBadge")}
                      </div>
                    )}
                  </div>

                  <div className="mt-6">
                    <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-2">
                      {user.userName}
                    </h2>
                    <p className="text-zinc-600 dark:text-zinc-400 text-lg mb-6">
                      {user.email}
                    </p>

                    <div className="inline-flex items-center gap-3 bg-gradient-to-r from-amber-400 to-orange-500 text-white px-6 py-4 rounded-xl shadow-lg">
                      <svg
                        className="w-8 h-8"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <div>
                        <p className="text-sm font-medium opacity-90">
                          {t("profile.bonus")}
                        </p>
                        <p className="text-2xl font-bold">
                          {user.bonusBalance}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 bg-white dark:bg-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-700">
                      <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-1">
                        {t("profile.username")}
                      </p>
                      <p className="text-lg font-semibold text-zinc-900 dark:text-white">
                        {user.userName}
                      </p>
                    </div>

                    <div className="p-4 bg-white dark:bg-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-700">
                      <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-1">
                        {t("profile.email")}
                      </p>
                      <p className="text-lg font-semibold text-zinc-900 dark:text-white break-all">
                        {user.email}
                      </p>
                    </div>
                  </div>
                  <div className="flex w-full justify-center mt-7">
                    <Button onClick={() => navigate("/profile/orders")}>
                      {t("profile.viewOrders")}
                    </Button>
                  </div>
                </div>
              </div>
            )}

            <div className="flex flex-wrap gap-3 mt-8">
              {isAdmin() && (
                <Button onClick={openAdmin} className="flex items-center gap-2">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  {t("profile.admin")}
                </Button>
              )}

              <Button
                onClick={handleLogout}
                className="bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white border-2 border-zinc-900 dark:border-white hover:bg-zinc-100 dark:hover:bg-zinc-700 flex items-center gap-2"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                  />
                </svg>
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
