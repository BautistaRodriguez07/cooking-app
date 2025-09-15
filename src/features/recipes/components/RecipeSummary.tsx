import { Separator } from "@/components/ui/separator";
import { useRecipeStore } from "../store/recipeStore";

export const RecipeSummary = () => {
  const { selectedRecipe } = useRecipeStore();

  return (
    <div>
      <h1 className="text-4xl merriweather">{selectedRecipe?.name}</h1>
      <div>
        <ul className="flex gap-5 flex-wrap py-10">
          {selectedRecipe?.tags.map(tag => (
            <li
              key={tag}
              className="flex bg-[#ffd509] text-black rounded-2xl px-2"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>

      {!!selectedRecipe && (
        <>
          <div className="space-y-1 text-sm ">
            <p>
              <span className="font-medium">Prep Time:</span>{" "}
              {selectedRecipe?.prepTimeMinutes} min
            </p>
            <p>
              <span className="font-medium">Cook Time:</span>{" "}
              {selectedRecipe?.cookTimeMinutes} min
            </p>
            <p>
              <span className="font-medium">Servings:</span>{" "}
              {selectedRecipe?.servings}
            </p>
            <p>
              <span className="font-medium">Difficulty:</span>{" "}
              {selectedRecipe?.difficulty}
            </p>
            <p>
              <span className="font-medium">Cuisine:</span>{" "}
              {selectedRecipe?.cuisine}
            </p>
            <p>
              <span className="font-medium">Calories:</span>{" "}
              {selectedRecipe?.caloriesPerServing} per serving
            </p>
          </div>
          <div className="px-15 py-10">
            <Separator />
          </div>
        </>
      )}
    </div>
  );
};
