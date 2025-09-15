import { AllRecipesActionBar } from "./AllRecipesActionBar";
import { SmallRecipeItem } from "./SmallRecipeItem";
import type { RecipeAPIResponse } from "../types/recipes-api-response";

interface Props {
  recipes?: RecipeAPIResponse[];
  loading: boolean;
  error: boolean;
}

export const RecipesList = (props: Props) => {
  const { recipes, loading, error } = props;

  if (error) {
    return <div className="p-4 text-center">Error fetching recipes</div>;
  }

  if (loading) {
    return <div className="p-4 text-center">Loading recipes...</div>;
  }

  if (!recipes || recipes.length === 0) {
    return <div className="p-4 text-center">No results found</div>;
  }

  return (
    <div className="flex flex-col h-full w-full">
      <div className="shrink-0 mb-2">
        <AllRecipesActionBar />
      </div>

      <div className="flex-1 space-y-3 pr-1">
        {recipes.map(recipe => (
          <SmallRecipeItem key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </div>
  );
};
