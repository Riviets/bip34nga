import { useParams } from "react-router";
import PageWrapper from "../components/PageWrapper";
import Title from "../components/ui/Title";
import { productsMock } from "../mocks/productsMock";
import { useState } from "react";
import { Minus, Plus, ShoppingCart, Flag } from "lucide-react"; // Імпортуємо Flag
import { useTranslation } from "react-i18next";
import { CommentsSection } from "../components/features/comments/CommentsSection";
import { ReportModal } from "../components/features/product/ReportModal";

const ProductDetailsPage = () => {
  const { t } = useTranslation();
  const { id } = useParams();
  const productId = Number(id);
  const [showReport, setShowReport] = useState(false);

  const product = productsMock.find((p) => p.id === productId);

  // const { data: product, isLoading, isError } = useQuery({
  //   queryKey: ["product", productId],
  //   queryFn: () => productService.getById(productId),
  // });

  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <PageWrapper>
        <Title>{t("product.notFound")}</Title>
      </PageWrapper>
    );
  }

  const decrease = () => setQuantity((q) => Math.max(1, q - 1));
  const increase = () => setQuantity((q) => Math.min(product.stock, q + 1));

  const addToCart = () => {
    if (product.stock === 0) return;
    console.log("Added to cart:", product, "x", quantity);
  };

  return (
    <PageWrapper>
      <main className="py-10 min-h-[100vh] bg-white dark:bg-zinc-800 transition-colors">
        <div className="max-w-[1200px] mx-auto px-4 relative">
          <button
            onClick={() => setShowReport(true)}
            title={t("report.button")}
            className="
              absolute top-0 right-4 
              w-10 h-10 p-2 
              bg-red-600 text-white 
              rounded-lg font-medium 
              hover:bg-red-700 transition 
              flex items-center justify-center 
              shadow-lg z-10 
            "
          >
            <Flag size={20} />
          </button>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div>
              <img
                src={product.imageUrl!}
                alt={product.name}
                className="w-full rounded-xl shadow-lg object-cover"
              />
            </div>

            <div className="flex flex-col gap-6">
              <Title>{product.name}</Title>

              <p className="text-zinc-700 dark:text-zinc-300 text-lg">
                {product.description}
              </p>

              <p className="text-3xl font-semibold text-zinc-900 dark:text-white">
                ${product.price.toFixed(2)}
              </p>

              <div className="text-zinc-700 dark:text-zinc-400 space-y-1">
                <p>
                  <span className="font-medium">{t("product.category")}:</span>{" "}
                  {product.category}
                </p>
                <p>
                  <span className="font-medium">{t("product.bonusRate")}:</span>{" "}
                  {Math.round(product.bonusRate * 100)}%
                </p>
                <p>
                  <span className="font-medium">{t("product.maxBonus")}:</span>{" "}
                  {Math.round(product.maxBonusPaymentPercent * 100)}%
                </p>
                <p>
                  <span className="font-medium">{t("product.stock")}:</span>{" "}
                  {product.stock > 0 ? product.stock : t("product.outOfStock")}
                </p>
              </div>

              {product.stock > 0 && (
                <div className="flex items-center gap-4 mt-2">
                  <button
                    onClick={decrease}
                    disabled={quantity <= 1}
                    className={`
        p-2 rounded-md border
        border-zinc-300 dark:border-zinc-600
        transition
        ${
          quantity <= 1
            ? "opacity-40 cursor-not-allowed"
            : "cursor-pointer hover:bg-zinc-100 dark:hover:bg-zinc-700"
        }
        text-zinc-800 dark:text-white
      `}
                  >
                    <Minus size={18} />
                  </button>

                  <span className="text-xl font-medium text-zinc-900 dark:text-white">
                    {quantity}
                  </span>

                  <button
                    onClick={increase}
                    disabled={quantity >= product.stock}
                    className={`
        p-2 rounded-md border
        border-zinc-300 dark:border-zinc-600
        transition
        ${
          quantity >= product.stock
            ? "opacity-40 cursor-not-allowed"
            : "cursor-pointer hover:bg-zinc-100 dark:hover:bg-zinc-700"
        }
        text-zinc-800 dark:text-white
      `}
                  >
                    <Plus size={18} />
                  </button>
                </div>
              )}

              <button
                disabled={product.stock === 0}
                onClick={addToCart}
                className={`
                w-full mt-4 py-2 
                rounded-md font-medium flex items-center justify-center gap-2
                transition 
                text-white
                ${
                  product.stock > 0
                    ? "bg-green-600 hover:bg-green-700 cursor-pointer"
                    : "bg-zinc-400 cursor-not-allowed"
                }
              `}
              >
                <ShoppingCart size={20} />
                {product.stock > 0
                  ? t("product.addToCart")
                  : t("product.outOfStock")}
              </button>

              <ReportModal
                isOpen={showReport}
                onClose={() => setShowReport(false)}
                productId={product.id}
                userId={"123"}
              />
            </div>
          </div>
          <CommentsSection />
        </div>
      </main>
    </PageWrapper>
  );
};

export default ProductDetailsPage;
