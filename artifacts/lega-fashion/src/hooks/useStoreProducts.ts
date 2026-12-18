import { useQuery } from "@tanstack/react-query";
import { fetchStoreProducts } from "@/lib/woocommerce";

export function useStoreProducts(category?: string) {
  return useQuery({
    queryKey: ["lega-store-products", category || "all"],
    queryFn: () => fetchStoreProducts(category),
    staleTime: 60_000,
    retry: 1,
  });
}
