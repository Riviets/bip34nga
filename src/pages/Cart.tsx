import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import PageWrapper from "../components/PageWrapper";
import Title from "../components/ui/Title";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import CartItem from "../components/features/cart/CartItem";
import { cartService } from "../services/api/cartService";

const CartPage = () => {
  const [showModal, setShowModal] = useState(false);
  const { t } = useTranslation();
  const queryClient = useQueryClient();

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
              <p className="text-center text-zinc-600 dark:text-zinc-400 py-10">
                {t("cart.empty")}
              </p>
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

      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white dark:bg-zinc-900 p-6 rounded-xl shadow-xl w-[400px]"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">
                {t("cart.checkoutModalTitle")}
              </h3>

              <p className="text-zinc-600 dark:text-zinc-400">
                {t("cart.checkoutPlaceholder")}
              </p>

              <button
                className="mt-6 w-full py-2 rounded-md bg-zinc-200 dark:bg-zinc-700 text-zinc-900 dark:text-white hover:bg-zinc-300 dark:hover:bg-zinc-600 transition"
                onClick={() => setShowModal(false)}
              >
                {t("cart.close")}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageWrapper>
  );
};

export default CartPage;
