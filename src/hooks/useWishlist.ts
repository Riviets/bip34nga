import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { wishlistService } from "../services/api/wishlistService";
import { productService } from "../services/api/productService";
import type { Product } from "../types/product";
import type { WishlistResponse } from "../types/wishlist";

export const useWishlist = () => {
  const queryClient = useQueryClient();

  const { data: wishlistData, isLoading: isWishlistLoading } = useQuery({
    queryKey: ["wishlist"],
    queryFn: () => wishlistService.getMyWishlist() as Promise<WishlistResponse>,
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });

  const { data: products, isLoading: isProductsLoading } = useQuery({
    queryKey: ["wishlist-products", wishlistData?.items],
    queryFn: async () => {
      if (!wishlistData?.items || wishlistData.items.length === 0) {
        return [];
      }

      const productPromises = wishlistData.items.map((item) =>
        productService.getById(item.productId)
      );

      return await Promise.all(productPromises);
    },
    enabled: !!wishlistData?.items && wishlistData.items.length > 0,
    staleTime: 1000 * 60 * 5,
  });

  const addMutation = useMutation({
    mutationFn: (productId: number) => wishlistService.addItem({ productId }),
    onMutate: async (productId) => {
      await queryClient.cancelQueries({ queryKey: ["wishlist"] });

      const previousWishlist = queryClient.getQueryData(["wishlist"]);

      queryClient.setQueryData<WishlistResponse>(["wishlist"], (old) => {
        if (!old) return old;
        return {
          ...old,
          items: [
            ...(old.items || []),
            { id: 0, productId, productName: "", price: 0 },
          ],
        };
      });

      return { previousWishlist };
    },
    onError: (err, variables, context) => {
      if (context?.previousWishlist) {
        queryClient.setQueryData(["wishlist"], context.previousWishlist);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["wishlist"] });
      queryClient.invalidateQueries({ queryKey: ["wishlist-products"] });
    },
  });

  const removeMutation = useMutation({
    mutationFn: (productId: number) => wishlistService.removeItem(productId),
    onMutate: async (productId) => {
      await queryClient.cancelQueries({ queryKey: ["wishlist"] });

      const previousWishlist = queryClient.getQueryData(["wishlist"]);

      queryClient.setQueryData<WishlistResponse>(["wishlist"], (old) => {
        if (!old) return old;
        return {
          ...old,
          items: (old.items || []).filter(
            (item) => item.productId !== productId
          ),
        };
      });

      return { previousWishlist };
    },
    onError: (err, variables, context) => {
      if (context?.previousWishlist) {
        queryClient.setQueryData(["wishlist"], context.previousWishlist);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["wishlist"] });
      queryClient.invalidateQueries({ queryKey: ["wishlist-products"] });
    },
  });

  const isInWishlist = (productId: number): boolean => {
    return (
      wishlistData?.items?.some((item) => item.productId === productId) ?? false
    );
  };

  const toggleWishlist = async (product: Product) => {
    if (isInWishlist(product.id)) {
      await removeMutation.mutateAsync(product.id);
    } else {
      await addMutation.mutateAsync(product.id);
    }
  };

  return {
    wishlist: {
      ...wishlistData,
      items: products || [],
    },
    isLoading: isWishlistLoading || isProductsLoading,
    isInWishlist,
    toggleWishlist,
    addToWishlist: addMutation.mutateAsync,
    removeFromWishlist: removeMutation.mutateAsync,
  };
};
