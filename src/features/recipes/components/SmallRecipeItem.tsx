import { Clock } from "lucide-react";
import type { RecipeAPIResponse } from "../types/recipes-api-response";
import { useRecipeStore } from "../store/recipeStore";
import { useNavigate, useParams, useSearchParams } from "react-router";
import { cn } from "@/lib/utils";

interface Props {
  recipe: RecipeAPIResponse;
}
export const SmallRecipeItem = ({ recipe }: Props) => {
  const { setSelectedRecipe } = useRecipeStore();
  const { id } = useParams();

  const isActive = (id ? Number(id) : 1) === recipe.id;

  const [searchParams] = useSearchParams();
  const query = searchParams.get("q");

  const navigate = useNavigate();

  const handleClick = () => {
    if (query) {
      navigate(`/search/${recipe.id}?q=${query}`);
    } else {
      navigate(`/search/${recipe.id}`);
    }
  };

  const buttonClass = cn(
    "h-35 flex gap-4 p-4 rounded-xl w-full",
    isActive && "bg-[#ffd509] text-black",
    !isActive && "focus:bg-[#ffd509] focus:text-black hover:bg-[#212123]"
  );

  return (
    <>
      {/* <div className="flex justify-end pr-10 first:hidden">
        <div className="bg-[#45403c] h-[1px] md:w-[60%] xl:w-[70%] w-[70%]"></div>
      </div> */}

      <button
        onClick={() => {
          setSelectedRecipe(recipe);
          handleClick();
        }}
        className={buttonClass}
      >
        <img
          src={recipe.image}
          alt=""
          className="h-full w-20 object-cover rounded-xl border"
        />

        <div className="flex-1 text-left">
          <h3 className="text-xl font-semibold">{recipe.name}</h3>
          <div className="flex gap-2 text-md items-center">
            <Clock className="size-4" />
            <p>
              {`${recipe.prepTimeMinutes + recipe.cookTimeMinutes} mins | ${
                recipe.difficulty
              }`}
            </p>
          </div>
          <p className="line-clamp-2 opacity-60 text-md pb-1">
            {`servings: ${recipe.servings} cuisine: ${recipe.cuisine} meal type: ${recipe.mealType}`}
          </p>
        </div>
      </button>
    </>
  );
};
