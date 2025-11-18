import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import type { ProductSearchParams } from "../types/product";
import { productService } from "../services/api/productService";
import { DEBOUNCE_DELAY } from "../constants/common";

export const useProducts = (params: ProductSearchParams = {}) => {
  const [debouncedParams, setDebouncedParams] = useState(params);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedParams(params);
    }, DEBOUNCE_DELAY);
    return () => clearTimeout(timeout);
  }, [params]);

  return useQuery({
    queryKey: ["products", debouncedParams],
    queryFn: async () => productService.search(debouncedParams),
    staleTime: 1000 * 60,
  });
};
