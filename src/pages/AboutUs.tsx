import PageWrapper from "../components/PageWrapper";
import { Dice5, Users, Star } from "lucide-react";
import { useTranslation } from "react-i18next";

const AboutUsPage = () => {
  const { t } = useTranslation();

  return (
    <PageWrapper>
      <main className="text-white py-16 px-4">
        <div className="max-w-[900px] mx-auto space-y-12">
          <section className="text-center space-y-4">
            <h1 className="text-4xl font-bold">{t("about.title")}</h1>
            <p className="text-zinc-300 text-lg">{t("about.welcome")}</p>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center cursor-default">
            <div className="flex flex-col items-center gap-3 bg-zinc-800 p-6 rounded-lg hover:bg-zinc-700 transition-color duration-300 ease-in-out">
              <Dice5 className="w-10 h-10 text-green-400" />
              <h3 className="text-xl font-semibold">
                {t("about.wideSelection.title")}
              </h3>
              <p className="text-zinc-400 text-sm">
                {t("about.wideSelection.description")}
              </p>
            </div>

            <div className="flex flex-col items-center gap-3 bg-zinc-800 p-6 rounded-lg hover:bg-zinc-700 transition-color duration-300 ease-in-out">
              <Users className="w-10 h-10 text-green-400" />
              <h3 className="text-xl font-semibold">
                {t("about.community.title")}
              </h3>
              <p className="text-zinc-400 text-sm">
                {t("about.community.description")}
              </p>
            </div>

            <div className="flex flex-col items-center gap-3 bg-zinc-800 p-6 rounded-lg hover:bg-zinc-700 transition-color duration-300 ease-in-out">
              <Star className="w-10 h-10 text-green-400" />
              <h3 className="text-xl font-semibold">
                {t("about.qualityService.title")}
              </h3>
              <p className="text-zinc-400 text-sm">
                {t("about.qualityService.description")}
              </p>
            </div>
          </section>

          <section className="text-center mt-12">
            <p className="text-zinc-400">{t("about.mission")}</p>
          </section>
        </div>
      </main>
    </PageWrapper>
  );
};

export default AboutUsPage;
