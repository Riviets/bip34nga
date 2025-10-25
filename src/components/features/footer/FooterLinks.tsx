import { useTranslation } from "react-i18next";

const FooterLinks = () => {
  const { t } = useTranslation();

  return (
    <div>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 transition-colors duration-300">
        {t("footer.contacts")}
      </h3>
      <ul className="space-y-2">
        <li>
          <a
            href="mailto:support@gamesstore.com"
            className="hover:text-green-500 dark:hover:text-green-400 transition-colors duration-200"
          >
            support@gamesstore.com
          </a>
        </li>
        <li>
          <a
            href="tel:+380991234567"
            className="hover:text-green-500 dark:hover:text-green-400 transition-colors duration-200"
          >
            +38 (044) 444-44-44
          </a>
        </li>
      </ul>
    </div>
  );
};

export default FooterLinks;
