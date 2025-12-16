import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useMutation } from "@tanstack/react-query";
import { CreditCard, Package, ChevronDown, ChevronUp } from "lucide-react";
import { paymentsService } from "../../../services/api/paymentsService";
import { OrderStatus, PaymentStatus } from "../../../types/enums";
import OrderItemCard from "./OrderItemCard";
import type { Order } from "../../../types/orders";

interface OrderCardProps {
  order: Order;
  onUpdate: () => void;
}

const OrderCard = ({ order, onUpdate }: OrderCardProps) => {
  const { t } = useTranslation();
  const [isExpanded, setIsExpanded] = useState(false);

  const paymentMutation = useMutation({
    mutationFn: (orderId: number) => paymentsService.createForOrder(orderId),
    onSuccess: (payment) => {
      if (payment.paymentUrl) {
        window.open(payment.paymentUrl, "_blank");
      }
      onUpdate();
    },
    onError: (error) => {
      console.error("Payment creation failed:", error);
      alert("Failed to create payment. Please try again.");
    },
  });

  const getStatusColor = (statusId: number | undefined) => {
    if (!statusId)
      return "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400";

    const colors: Record<number, string> = {
      [OrderStatus.New]:
        "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",
      [OrderStatus.Processing]:
        "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
      [OrderStatus.Shipped]:
        "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400",
      [OrderStatus.Delivered]:
        "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
      [OrderStatus.Completed]:
        "bg-teal-100 text-teal-800 dark:bg-teal-900/30 dark:text-teal-400",
      [OrderStatus.Cancelled]:
        "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
      [OrderStatus.Returned]:
        "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400",
    };

    return colors[statusId] || colors[OrderStatus.New];
  };

  const getPaymentStatusColor = (statusId: number | undefined) => {
    if (!statusId)
      return "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400";

    const colors: Record<number, string> = {
      [PaymentStatus.Pending]:
        "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400",
      [PaymentStatus.Paid]:
        "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
      [PaymentStatus.Failed]:
        "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
      [PaymentStatus.Refunded]:
        "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400",
    };
    return colors[statusId] || colors[PaymentStatus.Pending];
  };

  const displayTotal = order.totalAmount ?? order.total ?? 0;
  const displayStatus =
    order.statusName || t(`orderStatus.${order.statusId || 1}`);

  const showPayButton =
    order.paymentStatusId === PaymentStatus.Pending ||
    order.paymentStatusId === undefined ||
    order.paymentStatusId === null;

  return (
    <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl p-6 shadow-md">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
            {t("orders.orderNumber")} {order.id}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            {new Date(order.createdAt).toLocaleDateString()}
          </p>
        </div>

        <div className="text-right">
          <p className="text-2xl font-bold text-gray-900 dark:text-white">
            ${Number(displayTotal).toFixed(2)}
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {order.items?.length ?? 0} {t("orders.items")}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${getStatusColor(
            order.statusId
          )}`}
        >
          <Package size={14} />
          {displayStatus}
        </span>

        {order.paymentStatusId !== undefined && (
          <span
            className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${getPaymentStatusColor(
              order.paymentStatusId
            )}`}
          >
            <CreditCard size={14} />
            {t(
              `paymentStatus.${order.paymentStatusId}`,
              `Payment ${order.paymentStatusId}`
            )}
          </span>
        )}
      </div>

      {showPayButton && (
        <button
          onClick={() => paymentMutation.mutate(order.id)}
          disabled={paymentMutation.isPending}
          className="
            w-full bg-blue-600 hover:bg-blue-700 
            text-white py-3 rounded-lg transition-colors 
            flex items-center justify-center gap-2 mb-4
            disabled:opacity-50 disabled:cursor-not-allowed
          "
        >
          <CreditCard size={18} />
          {paymentMutation.isPending ? t("processing") : t("orders.payNow")}
        </button>
      )}

      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-center gap-2 py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
      >
        {isExpanded ? (
          <div className="flex items-center gap-2 -mr-2">
            {t("orders.hideDetails")}
            <ChevronUp size={16} />
          </div>
        ) : (
          <div className="flex items-center gap-2 -mr-2">
            {t("orders.viewDetails")}
            <ChevronDown size={16} />
          </div>
        )}
      </button>

      {isExpanded && (
        <div className="mt-4 space-y-2 border-t border-gray-200 dark:border-zinc-700 pt-4">
          {order.items?.map((item, index) => (
            <OrderItemCard key={`${item.productId}-${index}`} item={item} />
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderCard;
