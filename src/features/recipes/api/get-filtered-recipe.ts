import type { AllRecipesAPIResponse } from "@/features/recipes/types/recipes-api-response";

export async function getFilteredRecipe(
  mealType?: string,
  tag?: string
): Promise<AllRecipesAPIResponse> {
  try {
    let url = "https://dummyjson.com/recipes";

    if (mealType) {
      url = `https://dummyjson.com/recipes/meal-type/${mealType}`;
    } else if (tag) {
      url = `https://dummyjson.com/recipes/tag/${tag}`;
    }

    const response = await fetch(url);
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
