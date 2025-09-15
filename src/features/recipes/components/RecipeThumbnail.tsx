import { useRecipeStore } from "../store/recipeStore";

export const RecipeThumbnail = () => {
  const { selectedRecipe } = useRecipeStore();
  if (!selectedRecipe) return null;
  return (
    <img
      src={selectedRecipe.image}
      alt=""
      className="object-cover w-full md:max-h-100 md:w-full"
    />
  );
};
