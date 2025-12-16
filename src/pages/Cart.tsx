import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

import PageWrapper from "../components/PageWrapper";
import Title from "../components/ui/Title";
import CartItem from "../components/features/cart/CartItem";
import CreateOrderModal from "../components/features/orders/CreateOrderModal";
import { cartService } from "../services/api/cartService";

const CartPage = () => {
  const [showModal, setShowModal] = useState(false);
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const { data: cart, isLoading } = useQuery({
    queryKey: ["cart"],
    queryFn: cartService.getMyCart,
  });

  const quantityMutation = useMutation({
    mutationFn: ({
      productId,
      quantity,
    }: {
      productId: number;
      quantity: number;
    }) => cartService.updateQuantity(productId, quantity),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });

  const removeMutation = useMutation({
    mutationFn: cartService.removeItem,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });

  const items = cart?.items ?? [];
  const totalSum = cart?.totalSum ?? 0;
  const isUpdating = quantityMutation.isPending || removeMutation.isPending;

  const increase = (productId: number) => {
    const item = items.find((i) => i.productId === productId);
    if (item) {
      quantityMutation.mutate({ productId, quantity: item.quantity + 1 });
    }
  };

  const decrease = (productId: number) => {
    const item = items.find((i) => i.productId === productId);
    if (item && item.quantity > 1) {
      quantityMutation.mutate({ productId, quantity: item.quantity - 1 });
    }
  };

  const remove = (productId: number) => {
    removeMutation.mutate(productId);
  };

  const handleOrderSuccess = () => {
    queryClient.invalidateQueries({ queryKey: ["cart"] });

    setShowModal(false);

    navigate("/profile/orders");
  };

  return (
    <PageWrapper>
      <main className="py-16 px-4 text-gray-900 dark:text-white transition-colors duration-300 min-h-[80vh]">
        <div className="max-w-[900px] mx-auto space-y-8">
          <div className="flex justify-center">
            <Title>{t("cart.title")}</Title>
          </div>

          <div className="max-w-[800px] mx-auto space-y-4">
            {isLoading ? (
              <div className="text-center py-20 animate-pulse">
                Loading cart...
              </div>
            ) : items.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-10 space-y-4">
                <p className="text-center text-zinc-600 dark:text-zinc-400">
                  {t("cart.empty")}
                </p>
                {/* Можна додати кнопку "Повернутись до покупок" */}
                <button
                  onClick={() => navigate("/products")}
                  className="text-blue-600 hover:underline"
                >
                  Go to products
                </button>
              </div>
            ) : (
              items.map((item) => (
                <CartItem
                  key={item.productId}
                  item={item}
                  onIncrease={increase}
                  onDecrease={decrease}
                  onRemove={remove}
                  isUpdating={isUpdating}
                />
              ))
            )}

            {items.length > 0 && (
              <div className="mt-6 p-4 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl shadow-md">
                <div className="flex justify-between text-lg font-semibold">
                  <span className="text-zinc-800 dark:text-white">
                    {t("cart.total")}
                  </span>
                  <span className="text-green-600 dark:text-green-400">
                    ${totalSum.toFixed(2)}
                  </span>
                </div>

                <button
                  className="w-full mt-4 py-2 bg-green-600 text-white rounded-md font-medium hover:bg-green-700 transition disabled:opacity-50"
                  onClick={() => setShowModal(true)}
                  disabled={isLoading || isUpdating}
                >
                  {t("cart.checkout")}
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Тут ми підключаємо реальне модальне вікно.
        CreateOrderModal вже має в собі Dialog.Root та Portal, 
        тому його не треба обгортати в AnimatePresence або інші div-и.
      */}
      <CreateOrderModal
        open={showModal}
        onOpenChange={setShowModal}
        onSuccess={handleOrderSuccess}
      />
    </PageWrapper>
  );
};

export default CartPage;
