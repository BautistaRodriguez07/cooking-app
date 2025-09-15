import { useQuery } from "@tanstack/react-query";
import { getManyRecipes } from "../api/get-many-recipes";
import type { AllRecipesAPIResponse } from "../types/recipes-api-response";

export const useRecipes = (query: string | null) => {
  return useQuery<AllRecipesAPIResponse>({
    queryKey: ["recipes" + (query ?? "")],
    queryFn: () => getManyRecipes(query),
    staleTime: 1000 * 60 * 10, //10min
  });
};
