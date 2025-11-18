import { Dice5, Users, Star } from "lucide-react";
import { useTranslation } from "react-i18next";

export const useAboutItems = () => {
  const { t } = useTranslation();

  const ABOUT_ITEMS = [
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
  ];

  return ABOUT_ITEMS;
};
