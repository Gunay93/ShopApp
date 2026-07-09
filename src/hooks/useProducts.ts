import { getProducts } from "@/api/products";
import { Product } from "@/types/product";
import { useQuery } from "@tanstack/react-query";


export function useProducts() {

  return useQuery<Product[]>({
    queryKey: ["products"],
    queryFn: getProducts,
  });

}