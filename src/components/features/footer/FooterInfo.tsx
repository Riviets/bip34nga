import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const FooterInfo = () => {
  const { t } = useTranslation();

  return (
    <div>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 transition-colors duration-300">
        {t("footer.title")}
      </h3>
      <ul className="space-y-2">
        <li>
          <Link
            to="/about"
            className="hover:text-green-500 dark:hover:text-green-400 transition-colors duration-300"
          >
            {t("footer.about")}
          </Link>
        </li>
        <li>
          <Link
            to="/faq"
            className="hover:text-green-500 dark:hover:text-green-400 transition-colors duration-300"
          >
            {t("footer.faq")}
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default FooterInfo;
