import { Sparkles } from "lucide-react";
import { useTranslation } from "react-i18next";

interface AIRecommendationProps {
  summary: string;
}

export const AIRecommendation = ({ summary }: AIRecommendationProps) => {
  const { t } = useTranslation();

  return (
    <div className="mb-8 p-6 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/30 dark:to-purple-950/30 border-2 border-blue-200 dark:border-blue-800 rounded-xl shadow-lg">
      <div className="flex items-start gap-3">
        <div className="p-2 bg-blue-500 rounded-lg shrink-0">
          <Sparkles size={24} className="text-white" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-blue-900 dark:text-blue-100 mb-2">
            {t("product.aiRecommendation", "AI Recommendation")}
          </h3>
          <p className="text-base text-blue-800 dark:text-blue-200 leading-relaxed">
            {summary}
          </p>
        </div>
      </div>
    </div>
  );
};

export default AIRecommendation;
