import { useQuery } from "@tanstack/react-query";
import { getManyRecipes } from "../api/get-many-recipes";
import type { AllRecipesAPIResponse } from "../types/recipes-api-response";
import type { GetManyRecipesDto } from "@/features/dtos/recipes-dto";

export const useRecipes = (dto?: GetManyRecipesDto) => {
  return useQuery<AllRecipesAPIResponse>({
    queryKey: ["recipes" + (dto ? JSON.stringify(dto) : "")],
    queryFn: () => getManyRecipes(dto),
    staleTime: 1000 * 60 * 10, //10min
  });
};
