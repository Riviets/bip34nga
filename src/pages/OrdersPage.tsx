import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import PageWrapper from "../components/PageWrapper";
import OrderCard from "../components/features/orders/OrderCard";
import { ordersService } from "../services/api/ordersService";

const OrdersPage = () => {
  const { t } = useTranslation();

  const {
    data: ordersData,
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["orders", "my"],
    queryFn: () => ordersService.getMy(),
    staleTime: 1000 * 30,
  });

  const orders = ordersData?.items ?? [];

  return (
    <PageWrapper>
      <main className="py-14 transition-colors duration-300 bg-white dark:bg-zinc-800 min-h-screen">
        <div className="max-w-[1260px] px-4 mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              {t("orders.title")}
            </h1>
          </div>

          {isLoading && (
            <div className="text-center text-gray-600 dark:text-gray-400 py-12">
              {t("common.loading")}
            </div>
          )}

          {isError && (
            <div className="text-center text-red-500 py-12">
              {t("errors.loadingFailed")}
            </div>
          )}

          {!isLoading && orders.length === 0 && (
            <div className="text-center text-gray-600 dark:text-gray-400 py-12">
              {t("orders.noOrders")}
            </div>
          )}

          <div className="grid gap-6">
            {orders.map((order: any) => (
              <OrderCard key={order.id} order={order} onUpdate={refetch} />
            ))}
          </div>
        </div>
      </main>
    </PageWrapper>
  );
};

export default OrdersPage;
