import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { cartService } from "../services/api/cartService";
import type { Cart, AddToCartDto } from "../types/cart";

export const useCart = () => {
  const queryClient = useQueryClient();

  const { data: cart, isLoading } = useQuery({
    queryKey: ["cart"],
    queryFn: () => cartService.getMyCart(),
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });

  const addMutation = useMutation({
    mutationFn: (dto: AddToCartDto) => cartService.addItem(dto),
    onSuccess: (data) => {
      queryClient.setQueryData(["cart"], data);
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({
      productId,
      quantity,
    }: {
      productId: number;
      quantity: number;
    }) => cartService.updateQuantity(productId, quantity),
    onSuccess: (data) => {
      queryClient.setQueryData(["cart"], data);
    },
  });

  const removeMutation = useMutation({
    mutationFn: (productId: number) => cartService.removeItem(productId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });

  const totalItems =
    cart?.items?.reduce((sum, item) => sum + item.quantity, 0) ?? 0;

  return {
    cart,
    isLoading,
    totalItems,
    addToCart: addMutation.mutateAsync,
    updateQuantity: updateMutation.mutateAsync,
    removeFromCart: removeMutation.mutateAsync,
  };
};
