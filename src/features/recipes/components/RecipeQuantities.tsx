import { useRecipeStore } from "../store/recipeStore";

export const RecipeQuantities = () => {
  const { selectedRecipe } = useRecipeStore();

  return (
    <div className="p-5">
      {!!selectedRecipe && (
        <div className="merriweather font-bold text-2xl flex justify-center pb-5">
          Ingredients
        </div>
      )}
      {selectedRecipe?.ingredients?.map((ingredient, index) => (
        <div className="pb-2" key={`${ingredient}-${index}`}>
          . {ingredient}
        </div>
      ))}
    </div>
  );
};
