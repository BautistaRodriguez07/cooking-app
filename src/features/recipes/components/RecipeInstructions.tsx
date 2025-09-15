import { Dot } from "lucide-react";
import { useRecipeStore } from "../store/recipeStore";

export const RecipeInstructions = () => {
  const { selectedRecipe } = useRecipeStore();
  return (
    <div>
      {!!selectedRecipe && (
        <div className="merriweather font-bold text-2xl flex justify-center pb-5">
          Instructions
        </div>
      )}
      {selectedRecipe?.instructions.map((instruction, index) => (
        <div className="pb-2 flex items-center justify-start gap-2" key={index}>
          <Dot /> {instruction}
        </div>
      ))}
    </div>
  );
};
