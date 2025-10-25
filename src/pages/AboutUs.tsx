import PageWrapper from "../components/PageWrapper";
import { Dice5, Users, Star } from "lucide-react";
import { useTranslation } from "react-i18next";

const AboutUsPage = () => {
  const { t } = useTranslation();

  return (
    <PageWrapper>
      <main className="py-16 px-4 text-gray-900 dark:text-white transition-colors duration-300">
        <div className="max-w-[900px] mx-auto space-y-12">
          <section className="text-center space-y-4">
            <h1 className="text-4xl font-bold">{t("about.title")}</h1>
            <p className="text-gray-600 dark:text-zinc-300 text-lg transition-colors duration-300">
              {t("about.welcome")}
            </p>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center cursor-default">
            {[
              {
                Icon: Dice5,
                title: t("about.wideSelection.title"),
                desc: t("about.wideSelection.description"),
              },
              {
                Icon: Users,
                title: t("about.community.title"),
                desc: t("about.community.description"),
              },
              {
                Icon: Star,
                title: t("about.qualityService.title"),
                desc: t("about.qualityService.description"),
              },
            ].map(({ Icon, title, desc }, i) => (
              <div
                key={i}
                className="flex flex-col items-center gap-3 
                  bg-gray-100 dark:bg-zinc-800 
                  hover:bg-gray-200 dark:hover:bg-zinc-700
                  p-6 rounded-lg 
                  shadow-sm dark:shadow-md 
                  transition-colors duration-300 ease-in-out"
              >
                <Icon className="w-10 h-10 text-green-500 dark:text-green-400" />
                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="text-gray-600 dark:text-zinc-400 text-sm transition-colors duration-300">
                  {desc}
                </p>
              </div>
            ))}
          </section>

          <section className="text-center mt-12">
            <p className="text-gray-600 dark:text-zinc-400 transition-colors duration-300">
              {t("about.mission")}
            </p>
          </section>
        </div>
      </main>
    </PageWrapper>
  );
};

export default AboutUsPage;
