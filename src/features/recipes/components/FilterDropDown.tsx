"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MEAL_TYPES } from "@/constants/mealTypes";
import { RECIPE_TAGS } from "@/constants/recipeTags";
import { useNavigate, useSearchParams } from "react-router";

export function FilterDropDown() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const currentMealType = searchParams.get("mealType") || "";
  const currentTag = searchParams.get("tag") || "";

  const handleSelect = (type: "mealType" | "tag", value: string) => {
    const params = new URLSearchParams(searchParams);

    if (value) {
      params.set(type, value);
    } else {
      params.delete(type);
    }

    navigate(`/search?${params.toString()}`);
  };

  return (
    <div className="flex items-center gap-2">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline">{currentMealType || "Meal Type"}</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56" align="start">
          <DropdownMenuLabel className="text-center font-medium">
            By Meal Type
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuRadioGroup
            value={currentMealType}
            onValueChange={val => handleSelect("mealType", val)}
          >
            <DropdownMenuRadioItem value="">All</DropdownMenuRadioItem>
            {MEAL_TYPES.map(meal => (
              <DropdownMenuRadioItem key={meal} value={meal}>
                {meal}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline">{currentTag || "Tag"}</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56" align="start">
          <DropdownMenuLabel className="text-center font-medium">
            By Tag
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuRadioGroup
            value={currentTag}
            onValueChange={val => handleSelect("tag", val)}
          >
            <DropdownMenuRadioItem value="">All</DropdownMenuRadioItem>
            {RECIPE_TAGS.map(tag => (
              <DropdownMenuRadioItem key={tag} value={tag}>
                {tag}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
