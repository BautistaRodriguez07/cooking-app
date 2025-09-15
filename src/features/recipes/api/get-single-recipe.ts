import type { RecipeAPIResponse } from "@/features/recipes/types/recipes-api-response";

export async function getSingleRecipe(
  id: string
): Promise<RecipeAPIResponse | null> {
  try {
    const response = await fetch(`https://dummyjson.com/recipes/${id}`);
    const data = await response.json();

    return data;
  } catch (e) {
    console.log(e);
    return null;
  }
}
