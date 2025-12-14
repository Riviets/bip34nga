import { useParams, useLocation } from "react-router";
import PageWrapper from "../components/PageWrapper";
import Title from "../components/ui/Title";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { CommentsSection } from "../components/features/comments/CommentsSection";
import ReportModal from "../components/features/product/ReportModal";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { productService } from "../services/api/productService";
import { cartService } from "../services/api/cartService";
import { authService } from "../services/api/authService";
import { ProductInfo } from "../components/features/product/ProductInfo";
import { ProductActions } from "../components/features/product/ProductActions";
import { SimilarProducts } from "../components/features/product/SimilarProducts";
import AIRecommendation from "../components/features/product/AIRecommendation";

const ProductDetailsPage = () => {
  const { t } = useTranslation();
  const { id } = useParams();
  const location = useLocation();
  const productId = Number(id);
  const [showReport, setShowReport] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const queryClient = useQueryClient();

  const aiSummary = location.state?.aiSummary as string | undefined;

  const {
    data: product,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["product", productId],
    queryFn: () => productService.getById(productId),
  });

  const { data: user } = useQuery({
    queryKey: ["me"],
    queryFn: authService.getMe,
    retry: false,
  });

  const addToCartMutation = useMutation({
    mutationFn: (data: { productId: number; quantity: number }) =>
      cartService.addItem(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      setQuantity(1);
    },
  });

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
    addToCartMutation.mutate({ productId, quantity });
  };

  const bonusRate = product.bonusRate ?? 0;
  const maxBonusPayment = product.maxBonusPaymentPercent ?? 0;
  const rating = product.rating ?? 0;
  const bonusAmount = (product.price * quantity * bonusRate).toFixed(2);

  const placeholderImage =
    "https://placehold.co/600x600/e4e4e7/71717a?text=No+Image";

  return (
    <PageWrapper>
      <main className="py-10 min-h-[100vh] bg-white dark:bg-zinc-800 transition-colors">
        <div className="max-w-[1200px] mx-auto px-4 relative">
          {aiSummary && <AIRecommendation summary={aiSummary} />}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div>
              <img
                src={product.imageUrl || placeholderImage}
                alt={product.name}
                className="w-full aspect-square rounded-xl shadow-lg object-cover bg-zinc-100 dark:bg-zinc-700"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = placeholderImage;
                }}
              />
            </div>

            <div className="flex flex-col gap-6">
              <ProductInfo
                product={{
                  id: product.id,
                  name: product.name,
                  description: product.description,
                  price: product.price,
                  isInStock: product.isInStock || false,
                  rating: rating,
                  categories: product.categories || [],
                  bonusRate: bonusRate,
                  maxBonusPaymentPercent: maxBonusPayment,
                  imageUrl: product.imageUrl || undefined,
                  stockQuantity: product.stockQuantity,
                }}
                quantity={quantity}
                bonusAmount={bonusAmount}
                onReportClick={() => setShowReport(true)}
              />

              <ProductActions
                isInStock={product.isInStock || false}
                quantity={quantity}
                price={product.price}
                onDecrease={decrease}
                onIncrease={increase}
                onAddToCart={addToCart}
                isPending={addToCartMutation.isPending}
              />
            </div>
          </div>

          <SimilarProducts productId={productId} />

          <CommentsSection productId={productId} />
        </div>
      </main>

      <ReportModal
        open={showReport}
        onOpenChange={setShowReport}
        productId={product.id}
        userId={user?.id ?? null}
      />
    </PageWrapper>
  );
};

export default ProductDetailsPage;
