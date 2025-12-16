import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import * as Dialog from "@radix-ui/react-dialog";
import { X, Loader2 } from "lucide-react";
import { ordersService } from "../../../services/api/ordersService";
import { cartService } from "../../../services/api/cartService";
import { DeliveryMethod, DeliveryMethodNames } from "../../../types/enums";
import type { CreateOrderDto } from "../../../types/orders";
import type { CartItem } from "../../../types/cart";

interface CreateOrderModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: () => void;
}

const CreateOrderModal = ({
  open,
  onOpenChange,
  onSuccess,
}: CreateOrderModalProps) => {
  const { t } = useTranslation();

  const { data: cart } = useQuery({
    queryKey: ["cart"],
    queryFn: () => cartService.getMyCart(),
    enabled: open,
  });

  const [formData, setFormData] = useState<CreateOrderDto>({
    recipientName: "",
    recipientPhone: "",
    deliveryAddress: {
      city: "",
      street: "",
      building: "",
      apartment: "",
      postalCode: "",
      region: "",
    },
    deliveryMethod: DeliveryMethod.NovaPoshtaOffice,
    items: [],
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const createMutation = useMutation({
    mutationFn: (dto: CreateOrderDto) => ordersService.create(dto),
    onSuccess: () => {
      onSuccess();
      onOpenChange(false);
      setFormData({
        recipientName: "",
        recipientPhone: "",
        deliveryAddress: {
          city: "",
          street: "",
          building: "",
          apartment: "",
          postalCode: "",
          region: "",
        },
        deliveryMethod: DeliveryMethod.NovaPoshtaOffice,
        items: [],
      });
      setErrors({});
    },
    onError: (error: any) => {
      console.error("Order creation failed:", error);
    },
  });

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.recipientName.trim()) {
      newErrors.recipientName = t("orderForm.errors.required");
    }

    if (!formData.recipientPhone.trim()) {
      newErrors.recipientPhone = t("orderForm.errors.required");
    } else if (!/^\+?[\d\s-()]+$/.test(formData.recipientPhone)) {
      newErrors.recipientPhone = t("orderForm.errors.phoneInvalid");
    }

    if (!formData.deliveryAddress.city.trim()) {
      newErrors.city = t("orderForm.errors.required");
    }

    if (!formData.deliveryAddress.street.trim()) {
      newErrors.street = t("orderForm.errors.required");
    }

    if (!formData.deliveryAddress.building.trim()) {
      newErrors.building = t("orderForm.errors.required");
    }

    if (!cart || cart.items.length === 0) {
      newErrors.cart = t("orderForm.errors.emptyCart");
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    const orderData: CreateOrderDto = {
      ...formData,
      items:
        cart?.items.map((item: CartItem) => ({
          productId: item.productId,
          quantity: item.quantity,
        })) || [],
    };

    createMutation.mutate(orderData);
  };

  const updateField = (field: string, value: any) => {
    if (field.startsWith("deliveryAddress.")) {
      const addressField = field.split(".")[1];
      setFormData((prev) => ({
        ...prev,
        deliveryAddress: {
          ...prev.deliveryAddress,
          [addressField]: value,
        },
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [field]: value,
      }));
    }

    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="z-30 fixed inset-0 bg-black/50 backdrop-blur-sm data-[state=open]:animate-fadeIn data-[state=closed]:animate-fadeOut" />

        <Dialog.Content className="z-40 fixed top-1/2 left-1/2 w-[90%] max-w-2xl max-h-[85vh] -translate-x-1/2 -translate-y-1/2 bg-white dark:bg-zinc-900 rounded-xl p-6 shadow-2xl outline-none border border-zinc-300 dark:border-zinc-700 overflow-y-auto data-[state=open]:animate-modalIn data-[state=closed]:animate-modalOut">
          <div className="flex justify-between items-center mb-6">
            <Dialog.Title className="text-2xl font-semibold text-black dark:text-white">
              {t("orderForm.title")}
            </Dialog.Title>

            <Dialog.Close asChild>
              <button
                aria-label="Close"
                disabled={createMutation.isPending}
                className="text-zinc-800 dark:text-zinc-200 hover:text-red-500 transition-colors disabled:opacity-50"
              >
                <X size={24} />
              </button>
            </Dialog.Close>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {errors.cart && (
              <div className="p-3 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 rounded-lg text-sm">
                {errors.cart}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                {t("orderForm.recipientName")}
              </label>
              <input
                type="text"
                value={formData.recipientName}
                onChange={(e) => updateField("recipientName", e.target.value)}
                disabled={createMutation.isPending}
                className={`w-full p-3 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-black dark:text-white border ${
                  errors.recipientName
                    ? "border-red-500"
                    : "border-zinc-300 dark:border-zinc-600"
                } focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50`}
              />
              {errors.recipientName && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.recipientName}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                {t("orderForm.recipientPhone")}
              </label>
              <input
                type="tel"
                value={formData.recipientPhone}
                onChange={(e) => updateField("recipientPhone", e.target.value)}
                disabled={createMutation.isPending}
                className={`w-full p-3 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-black dark:text-white border ${
                  errors.recipientPhone
                    ? "border-red-500"
                    : "border-zinc-300 dark:border-zinc-600"
                } focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50`}
              />
              {errors.recipientPhone && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.recipientPhone}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                {t("orderForm.deliveryMethod")}
              </label>
              <select
                value={formData.deliveryMethod}
                onChange={(e) =>
                  updateField("deliveryMethod", Number(e.target.value))
                }
                disabled={createMutation.isPending}
                className="w-full p-3 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-black dark:text-white border border-zinc-300 dark:border-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
              >
                {Object.entries(DeliveryMethodNames).map(([id, name]) => (
                  <option key={id} value={id}>
                    {name}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  {t("orderForm.city")}
                </label>
                <input
                  type="text"
                  value={formData.deliveryAddress.city}
                  onChange={(e) =>
                    updateField("deliveryAddress.city", e.target.value)
                  }
                  disabled={createMutation.isPending}
                  className={`w-full p-3 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-black dark:text-white border ${
                    errors.city
                      ? "border-red-500"
                      : "border-zinc-300 dark:border-zinc-600"
                  } focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50`}
                />
                {errors.city && (
                  <p className="text-red-500 text-xs mt-1">{errors.city}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  {t("orderForm.region")}
                </label>
                <input
                  type="text"
                  value={formData.deliveryAddress.region}
                  onChange={(e) =>
                    updateField("deliveryAddress.region", e.target.value)
                  }
                  disabled={createMutation.isPending}
                  className="w-full p-3 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-black dark:text-white border border-zinc-300 dark:border-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                {t("orderForm.street")}
              </label>
              <input
                type="text"
                value={formData.deliveryAddress.street}
                onChange={(e) =>
                  updateField("deliveryAddress.street", e.target.value)
                }
                disabled={createMutation.isPending}
                className={`w-full p-3 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-black dark:text-white border ${
                  errors.street
                    ? "border-red-500"
                    : "border-zinc-300 dark:border-zinc-600"
                } focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50`}
              />
              {errors.street && (
                <p className="text-red-500 text-xs mt-1">{errors.street}</p>
              )}
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  {t("orderForm.building")}
                </label>
                <input
                  type="text"
                  value={formData.deliveryAddress.building}
                  onChange={(e) =>
                    updateField("deliveryAddress.building", e.target.value)
                  }
                  disabled={createMutation.isPending}
                  className={`w-full p-3 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-black dark:text-white border ${
                    errors.building
                      ? "border-red-500"
                      : "border-zinc-300 dark:border-zinc-600"
                  } focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50`}
                />
                {errors.building && (
                  <p className="text-red-500 text-xs mt-1">{errors.building}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  {t("orderForm.apartment")}
                </label>
                <input
                  type="text"
                  value={formData.deliveryAddress.apartment}
                  onChange={(e) =>
                    updateField("deliveryAddress.apartment", e.target.value)
                  }
                  disabled={createMutation.isPending}
                  className="w-full p-3 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-black dark:text-white border border-zinc-300 dark:border-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  {t("orderForm.postalCode")}
                </label>
                <input
                  type="text"
                  value={formData.deliveryAddress.postalCode}
                  onChange={(e) =>
                    updateField("deliveryAddress.postalCode", e.target.value)
                  }
                  disabled={createMutation.isPending}
                  className="w-full p-3 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-black dark:text-white border border-zinc-300 dark:border-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
                />
              </div>
            </div>

            {cart && cart.items.length > 0 && (
              <div className="p-4 bg-gray-50 dark:bg-zinc-800 rounded-lg">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Cart Summary: {cart.items.length} items
                </p>
                <p className="text-lg font-bold text-gray-900 dark:text-white">
                  Total: ${cart.totalSum.toFixed(2)}
                </p>
              </div>
            )}

            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                disabled={createMutation.isPending}
                className="flex-1 px-4 py-3 border border-gray-300 dark:border-zinc-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors disabled:opacity-50"
              >
                {t("orderForm.cancel")}
              </button>

              <button
                type="submit"
                disabled={createMutation.isPending}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {createMutation.isPending ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    {t("orderForm.creating")}
                  </>
                ) : (
                  t("orderForm.submit")
                )}
              </button>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default CreateOrderModal;
