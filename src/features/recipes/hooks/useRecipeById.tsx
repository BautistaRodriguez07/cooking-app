import { useQuery } from "@tanstack/react-query";
import type { RecipeAPIResponse } from "../types/recipes-api-response";
import { getSingleRecipe } from "../api/get-single-recipe";

export const useRecipeById = (id: string) => {
  return useQuery<RecipeAPIResponse | null>({
    queryKey: ["recipe" + id],
    queryFn: () => getSingleRecipe(id),
    staleTime: 1000 * 60 * 10, //10min
  });
};
