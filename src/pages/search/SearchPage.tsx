"use client";
import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { RecipeInstructions } from "@/features/recipes/components/RecipeInstructions";
import { RecipeQuantities } from "@/features/recipes/components/RecipeQuantities";
import { RecipesList } from "@/features/recipes/components/RecipesList";
import { RecipeSummary } from "@/features/recipes/components/RecipeSummary";
import { RecipeThumbnail } from "@/features/recipes/components/RecipeThumbnail";
import { useRecipes } from "@/features/recipes/hooks/useRecipes";
import { useRecipeStore } from "@/features/recipes/store/recipeStore";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

export const SearchPage = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q");
  const mealType = searchParams.get("mealType");
  const tag = searchParams.get("tag");

  const {
    data: allRecipes,
    isError: allRecipesError,
    isLoading: allRecipesLoading,
  } = useRecipes({
    query,
    filters: {
      mealType,
      tag,
    },
  });

  const { setSelectedRecipe } = useRecipeStore();
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    if (!allRecipes?.recipes.length) {
      return;
    }
    if (id) {
      const recipe = allRecipes.recipes.find(r => String(r.id) === id);

      if (recipe) setSelectedRecipe(recipe);
    } else {
      setSelectedRecipe(allRecipes.recipes[0]);
    }
  }, [id, allRecipes, setSelectedRecipe]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 md:grid-rows-2 lg:grid-cols-3 h-full w-full flex-1 overflow-hidden">
      {/* Button mobile */}
      <Button
        variant="outline"
        size="sm"
        className="fixed top-3 left-2 z-40 lg:hidden"
        onClick={() => setShowFilters(!showFilters)}
      >
        {showFilters ? <X className="size-4" /> : <Menu className="size-4" />}
      </Button>

      {/* Filters */}
      <div
        className={cn(
          "h-full p-5 flex-col row-span-4 lg:row-span-2 lg:w-auto bg-[#1c1c1c] overflow-y-auto",
          showFilters && "fixed lg:static  z-30 inset-0 top-0 pt-14",
          !showFilters && "relative hidden lg:flex"
        )}
      >
        <div className="w-full flex flex-col">
          <RecipesList
            recipes={allRecipes?.recipes}
            loading={allRecipesLoading}
            error={allRecipesError}
          />
        </div>
        <Separator
          orientation="vertical"
          className="absolute right-0 top-0 hidden lg:flex"
        />
      </div>

      {/* Summary */}
      <div className="relative h-full p-5 overflow-y-auto row-span-2 order-1 lg:order-0">
        <RecipeSummary />
        <div className="order-3">
          <RecipeInstructions />
        </div>
        <Separator
          orientation="vertical"
          className="absolute right-0 top-0 hidden md:flex"
        />
      </div>

      {/* Thumbnail */}
      <div className="md:order-4 lg:order-2 bg-[#212123] overflow-hidden flex items-center justify-center">
        <RecipeThumbnail />
      </div>

      {/* Quantities */}
      <div className="order-1 md:order-5 bg-[#212123] overflow-y-auto">
        <RecipeQuantities />
      </div>
    </div>
  );
};
