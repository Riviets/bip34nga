import { useState } from "react";
import PageWrapper from "../components/PageWrapper";
import Title from "../components/ui/Title";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import CartItem from "../components/features/cart/CartItem";
import type { CartItemType } from "../types/cartItem";
import { mockCartItems } from "../constants/mockCartItems";

const CartPage = () => {
  const [items, setItems] = useState<CartItemType[]>(mockCartItems);
  const [showModal, setShowModal] = useState(false);
  const { t } = useTranslation();

  const increase = (id: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decrease = (id: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity - 1) }
          : item
      )
    );
  };

  const remove = (id: number) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const total = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <PageWrapper>
      <main className="py-16 px-4 text-gray-900 dark:text-white transition-colors duration-300">
        <div className="max-w-[900px] mx-auto space-y-8">
          <div className="flex justify-center">
            <Title>{t("cart.title")}</Title>
          </div>

          <div className="max-w-[800px] mx-auto space-y-4">
            {items.length === 0 ? (
              <p className="text-center text-zinc-600 dark:text-zinc-400 py-10">
                {t("cart.empty")}
              </p>
            ) : (
              items.map((item: CartItemType) => (
                <CartItem
                  key={item.id}
                  item={item}
                  onIncrease={increase}
                  onDecrease={decrease}
                  onRemove={remove}
                />
              ))
            )}

            {items.length > 0 && (
              <div
                className="
                mt-6 p-4 
                bg-white dark:bg-zinc-900 
                border border-gray-200 dark:border-zinc-800 
                rounded-xl shadow-md"
              >
                <div className="flex justify-between text-lg font-semibold">
                  <span className="text-zinc-800 dark:text-white">
                    {t("cart.total")}
                  </span>
                  <span className="text-green-600 dark:text-green-400">
                    ${total.toFixed(2)}
                  </span>
                </div>

                <button
                  className="
                    w-full mt-4 py-2 
                    bg-green-600 text-white 
                    rounded-md font-medium
                    hover:bg-green-700 transition"
                  onClick={() => setShowModal(true)}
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
            className="
            fixed inset-0 bg-black/60 
            flex items-center justify-center z-50"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="
              bg-white dark:bg-zinc-900 
              p-6 rounded-xl shadow-xl 
              w-[400px]"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">
                {t("cart.checkoutModalTitle")}
              </h3>

              <p className="text-zinc-600 dark:text-zinc-400">
                {t("cart.checkoutPlaceholder")}
              </p>

              <button
                className="
                  mt-6 w-full py-2 rounded-md 
                  bg-zinc-200 dark:bg-zinc-700 
                  text-zinc-900 dark:text-white
                  hover:bg-zinc-300 dark:hover:bg-zinc-600 
                  transition"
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
