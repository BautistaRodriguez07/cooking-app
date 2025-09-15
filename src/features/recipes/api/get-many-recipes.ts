import type { AllRecipesAPIResponse } from "@/features/recipes/types/recipes-api-response";

export async function getManyRecipes(
  query: string | null
): Promise<AllRecipesAPIResponse> {
  try {
    const queryString = query ? `q=${query}` : "";
    const baseUrl = `https://dummyjson.com/recipes${
      queryString ? "/search?" : "?"
    }`;
    const limitString = query ? "" : "limit=100";

    const response = await fetch(baseUrl + queryString + limitString);
    const data = await response.json();

    return data;
  } catch (e) {
    console.log(e);

    return {
      limit: 0,
      recipes: [],
      total: 0,
      skip: 0,
    };
  }
}
