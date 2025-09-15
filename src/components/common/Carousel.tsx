import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import type { RecipeAPIResponse } from "@/features/recipes/types/recipes-api-response";
import { useNavigate } from "react-router";

interface Props {
  recipes: RecipeAPIResponse[];
  isLoading: boolean;
  isError: boolean;
}

interface RecipeInfo {
  recipe: RecipeAPIResponse;
}

export function CarouselSpacing({ recipes }: Props) {
  const navigate = useNavigate();
  const handleClick = ({ recipe }: RecipeInfo) => {
    navigate(`/search/${recipe.id}`);
  };
  return (
    <Carousel
      className="w-full max-w-sm md:max-w-2xl lg:max-w-4xl xl:max-w-7xl"
      opts={{ loop: true }}
    >
      <CarouselContent className="-ml-1 p-0">
        {recipes.map(recipe => (
          <CarouselItem
            onClick={() => handleClick({ recipe })}
            key={recipe.id}
            className="pl-1 basis-sm md:basis-1/3 lg:basis-1/3  xl:basis-1/5 cursor-pointer"
          >
            <div className="p-1 h-full">
              <Card className="h-full p-0 w-full">
                <CardContent className="p-0 h-full relative overflow-hidden group">
                  <img
                    src={recipe.image}
                    alt={recipe.name}
                    className="rounded-xl w-full h-full object-cover"
                  />

                  {/* Overlay */}

                  <div className="bg-[#ffd509]/85 text-black absolute inset-2 rounded-xl bottom-2 p-3 text-center top-auto opacity-100 lg:opacity-0 lg:group-hover:opacity-100 duration-300">
                    <h3 className="text-lg font-medium line-clamp-1">
                      {recipe.name}
                    </h3>
                    <p className="text-sm opacity-70">{recipe.difficulty}</p>
                  </div>
                  {/* 
                  <div className="absolute inset-0 bg-[#ffd509]/50 text-black lg:hidden top-[80%]">
                    <h3 className="text-xl pt-3">{recipe.name}</h3>
                    <p className="text-sm opacity-70">{recipe.difficulty}</p>
                  </div> */}
                </CardContent>
              </Card>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <div className="hidden md:flex">
        <CarouselPrevious />
        <CarouselNext />
      </div>
    </Carousel>
  );
}
