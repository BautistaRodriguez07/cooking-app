import { create } from "zustand";
import type { RecipeAPIResponse } from "../types/recipes-api-response";

type Store = {
  selectedRecipe: RecipeAPIResponse | null;
  setSelectedRecipe: (recipe: RecipeAPIResponse) => void;

  allRecipes: RecipeAPIResponse[];
  setAllRecipes: (recipe: RecipeAPIResponse[]) => void;
};

export const useRecipeStore = create<Store>()(set => ({
  selectedRecipe: null,
  setSelectedRecipe: (recipe: RecipeAPIResponse) =>
    set(() => ({ selectedRecipe: recipe })),

  allRecipes: [],
  setAllRecipes: (recipe: RecipeAPIResponse[]) =>
    set(() => ({ allRecipes: recipe })),
}));
