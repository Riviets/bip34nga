import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { useTranslation } from "react-i18next";
import { faqItemIds } from "../../../constants/faq";

const FAQSection = () => {
  const { t } = useTranslation();

  const faqItems = faqItemIds.map((id) => ({
    question: t(`faq.${id}.question`),
    answer: t(`faq.${id}.answer`),
  }));

  return (
    <section className="py-16 px-4 text-gray-900 dark:text-white transition-colors duration-300">
      <div className="max-w-[900px] mx-auto space-y-8">
        <h2 className="text-3xl font-bold text-center mb-8">
          {t("footer.faq")}
        </h2>

        <Accordion.Root type="multiple" className="space-y-4">
          {faqItems.map((item, index) => (
            <Accordion.Item
              key={index}
              value={`item-${index}`}
              className="border border-gray-300 dark:border-zinc-700 rounded-lg overflow-hidden transition-colors duration-300"
            >
              <Accordion.Header className="flex">
                <Accordion.Trigger
                  className="flex justify-between items-center w-full px-4 py-3
                    bg-gray-100 dark:bg-zinc-800 
                    hover:bg-gray-200 dark:hover:bg-zinc-700
                    text-left font-medium cursor-pointer group
                    transition-colors duration-300"
                >
                  {item.question}
                  <ChevronDown className="w-5 h-5 text-green-500 dark:text-green-400 transition-transform duration-300 group-data-[state=open]:rotate-180" />
                </Accordion.Trigger>
              </Accordion.Header>

              <Accordion.Content className="overflow-hidden data-[state=open]:animate-slideDown data-[state=closed]:animate-slideUp">
                <div
                  className="px-4 py-3 bg-gray-50 dark:bg-zinc-700 
                    text-gray-700 dark:text-zinc-300
                    transition-colors duration-300"
                >
                  {item.answer}
                </div>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </div>
    </section>
  );
};

export default FAQSection;
