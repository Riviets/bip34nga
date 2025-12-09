import { useParams, useLocation } from "react-router";
import PageWrapper from "../components/PageWrapper";
import Title from "../components/ui/Title";
import { useState } from "react";
import {
  Minus,
  Plus,
  ShoppingCart,
  Flag,
  Star,
  Gift,
  Percent,
  Sparkles,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { CommentsSection } from "../components/features/comments/CommentsSection";
import ReportModal from "../components/features/product/ReportModal";
import { useQuery } from "@tanstack/react-query";
import { productService } from "../services/api/productService";

const ProductDetailsPage = () => {
  const { t } = useTranslation();
  const { id } = useParams();
  const location = useLocation();
  const productId = Number(id);
  const [showReport, setShowReport] = useState(false);

  // Отримуємо AI summary з navigation state
  const aiSummary = location.state?.aiSummary as string | undefined;

  const {
    data: product,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["product", productId],
    queryFn: () => productService.getById(productId),
  });

  const [quantity, setQuantity] = useState(1);

  if (isLoading) {
    return (
      <PageWrapper>
        <div className="py-10 min-h-[100vh] bg-white dark:bg-zinc-800 flex items-center justify-center">
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            {t("common.loading")}...
          </p>
        </div>
      </PageWrapper>
    );
  }

  if (isError || !product) {
    return (
      <PageWrapper>
        <div className="py-10 min-h-[100vh] bg-white dark:bg-zinc-800 flex items-center justify-center">
          <Title>{t("product.notFound")}</Title>
        </div>
      </PageWrapper>
    );
  }

  const decrease = () => setQuantity((q) => Math.max(1, q - 1));
  const increase = () => setQuantity((q) => q + 1);

  const addToCart = () => {
    if (!product.isInStock) return;
    console.log("Added to cart:", product, "x", quantity);
  };

  const bonusAmount = (
    product.price *
    quantity *
    (product.bonusRate || 0)
  ).toFixed(2);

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

          {/* AI Summary Banner */}
          {aiSummary && (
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
                    {aiSummary}
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Image Section */}
            <div>
              <img
                src={
                  product.imageUrl ||
                  "https://placehold.co/600x600/e4e4e7/71717a?text=No+Image"
                }
                alt={product.name}
                className="w-full aspect-square rounded-xl shadow-lg object-cover bg-zinc-100 dark:bg-zinc-700"
              />
            </div>

            {/* Product Info Section */}
            <div className="flex flex-col gap-6">
              <div>
                <Title>{product.name}</Title>

                {/* Stock Status Badge */}
                <div className="mt-2 inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium">
                  <div
                    className={`w-2 h-2 rounded-full ${
                      product.isInStock ? "bg-green-500" : "bg-red-500"
                    }`}
                  />
                  <span
                    className={
                      product.isInStock
                        ? "text-green-600 dark:text-green-400"
                        : "text-red-600 dark:text-red-400"
                    }
                  >
                    {product.isInStock
                      ? t("product.inStock")
                      : t("product.outOfStock")}
                  </span>
                </div>
              </div>

              {/* Rating */}
              {product.rating && product.rating > 0 && (
                <div className="flex items-center gap-2">
                  <div className="flex items-center text-yellow-500">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={20}
                        fill={i < product.rating! ? "currentColor" : "none"}
                        className={
                          i < product.rating!
                            ? ""
                            : "text-zinc-300 dark:text-zinc-600"
                        }
                      />
                    ))}
                  </div>
                  <span className="text-sm text-zinc-600 dark:text-zinc-400">
                    ({product.rating}/5)
                  </span>
                </div>
              )}

              {/* Description */}
              <p className="text-zinc-700 dark:text-zinc-300 text-base leading-relaxed">
                {product.description || t("product.noDescription")}
              </p>

              {/* Price */}
              <div className="py-4 border-y border-zinc-200 dark:border-zinc-700">
                <p className="text-4xl font-bold text-zinc-900 dark:text-white">
                  ${product.price.toFixed(2)}
                </p>
              </div>

              {/* Categories */}
              {product.categories && product.categories.length > 0 && (
                <div>
                  <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400 mb-2">
                    {t("product.categories")}:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.categories.map((category, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-zinc-100 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-300 rounded-full text-sm"
                      >
                        {category}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Bonus Information */}
              {((product.bonusRate && product.bonusRate > 0) ||
                (product.maxBonusPaymentPercent &&
                  product.maxBonusPaymentPercent > 0)) && (
                <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4 space-y-2">
                  {product.bonusRate && product.bonusRate > 0 && (
                    <div className="flex items-center gap-2 text-green-700 dark:text-green-400">
                      <Gift size={18} />
                      <span className="text-sm font-medium">
                        {t("product.bonusEarn")}:{" "}
                        {(product.bonusRate * 100).toFixed(0)}%
                        {quantity > 0 && (
                          <span className="ml-2 font-bold">
                            (${bonusAmount} {t("product.forThisOrder")})
                          </span>
                        )}
                      </span>
                    </div>
                  )}
                  {product.maxBonusPaymentPercent &&
                    product.maxBonusPaymentPercent > 0 && (
                      <div className="flex items-center gap-2 text-green-700 dark:text-green-400">
                        <Percent size={18} />
                        <span className="text-sm font-medium">
                          {t("product.maxBonusPayment")}:{" "}
                          {product.maxBonusPaymentPercent.toFixed(0)}%
                        </span>
                      </div>
                    )}
                </div>
              )}

              {/* Quantity Selector */}
              {product.isInStock && (
                <div>
                  <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400 mb-2">
                    {t("product.quantity")}:
                  </p>
                  <div className="flex items-center gap-4">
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

                    <span className="text-xl font-medium text-zinc-900 dark:text-white min-w-[3rem] text-center">
                      {quantity}
                    </span>

                    <button
                      onClick={increase}
                      className="
                        p-2 rounded-md border
                        border-zinc-300 dark:border-zinc-600
                        transition
                        cursor-pointer hover:bg-zinc-100 dark:hover:bg-zinc-700
                        text-zinc-800 dark:text-white
                      "
                    >
                      <Plus size={18} />
                    </button>
                  </div>
                </div>
              )}

              {/* Add to Cart Button */}
              <button
                disabled={!product.isInStock}
                onClick={addToCart}
                className={`
                  w-full mt-4 py-3 
                  rounded-lg font-semibold text-base
                  flex items-center justify-center gap-2
                  transition 
                  text-white
                  ${
                    product.isInStock
                      ? "bg-green-600 hover:bg-green-700 cursor-pointer shadow-md hover:shadow-lg"
                      : "bg-zinc-400 cursor-not-allowed"
                  }
                `}
              >
                <ShoppingCart size={20} />
                {product.isInStock
                  ? t("product.addToCart")
                  : t("product.outOfStock")}
              </button>

              {/* Total Price */}
              {product.isInStock && quantity > 1 && (
                <div className="text-center pt-2 border-t border-zinc-200 dark:border-zinc-700">
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">
                    {t("product.total")}:{" "}
                    <span className="text-lg font-bold text-zinc-900 dark:text-white">
                      ${(product.price * quantity).toFixed(2)}
                    </span>
                  </p>
                </div>
              )}
            </div>
          </div>

          <CommentsSection productId={productId} />
        </div>
      </main>

      <ReportModal
        open={showReport}
        onOpenChange={setShowReport}
        productId={product.id}
        userId={"123"}
      />
    </PageWrapper>
  );
};

export default ProductDetailsPage;
