import { CarouselSpacing } from "@/components/common/Carousel";
import { useRecipes } from "@/features/recipes/hooks/useRecipes";

export const HomePage = () => {
  const {
    data: allRecipes,
    isError: allRecipesError,
    isLoading: allRecipesLoading,
  } = useRecipes(null);

  if (!allRecipes?.recipes) return null;
  if (allRecipesLoading) return <div>Loading...</div>;
  if (allRecipesError) return <div>Error</div>;

  const asianRecipes = allRecipes.recipes.filter(r => r.tags.includes("Asian"));
  const easyRecipes = allRecipes.recipes.filter(r =>
    r.difficulty.includes("Easy")
  );

  return (
    <div className="flex flex-col items-center py-5">
      <div className="mb-10 flex flex-col items-center justify-center w-full">
        <div className="merriweather text-xl md:text-2xl lg:text-3xl pb-4">
          Easy Recipes
        </div>
        <CarouselSpacing
          recipes={easyRecipes}
          isLoading={allRecipesLoading}
          isError={allRecipesError}
        />
      </div>
      <div className="mb-10 flex flex-col items-center justify-center w-full">
        <div className="merriweather text-xl md:text-2xl lg:text-3xl pb-4 ">
          Asian Recipes
        </div>
        <CarouselSpacing
          recipes={asianRecipes}
          isLoading={allRecipesLoading}
          isError={allRecipesError}
        />
      </div>
    </div>
  );
};
