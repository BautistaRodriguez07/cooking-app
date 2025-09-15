import type { GetManyRecipesDto } from "@/features/dtos/recipes-dto";
import type {
  AllRecipesAPIResponse,
  RecipeAPIResponse,
} from "@/features/recipes/types/recipes-api-response";

export type FilteredRecipeType = "mealType" | "tag";

export async function getManyRecipes(
  dto?: GetManyRecipesDto
): Promise<AllRecipesAPIResponse> {
  try {
    let allRecipes: RecipeAPIResponse[] = [];

    const response = await fetch("https://dummyjson.com/recipes?limit=100");
    const data = await response.json();
    allRecipes = data.recipes;

    if (dto?.query) {
      allRecipes = allRecipes.filter(r =>
        r.name.toLowerCase().includes(dto.query!.toLowerCase())
      );
    }

    if (dto?.filters?.mealType) {
      allRecipes = allRecipes.filter(r =>
        r.mealType.includes(dto.filters!.mealType!)
      );
    }

    if (dto?.filters?.tag) {
      allRecipes = allRecipes.filter(r => r.tags.includes(dto.filters!.tag!));
    }

    return {
      limit: 0,
      recipes: allRecipes,
      total: allRecipes.length,
      skip: 0,
    };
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
