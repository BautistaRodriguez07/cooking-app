"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Filter } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router";
import { RECIPE_TAGS } from "@/constants/recipeTags";
import { MEAL_TYPES } from "@/constants/mealTypes";

export function FilterButton() {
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
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">
          <Filter />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="w-30 lg:w-56 absolute -left-5 lg:-right-5">
        <DropdownMenuLabel>Filter</DropdownMenuLabel>
        <DropdownMenuSeparator />

        {/* Meal Types */}
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>By Meal Type</DropdownMenuSubTrigger>
          <DropdownMenuSubContent className="w-30 lg:w-56 absolute left-1 -top-[5px]">
            <DropdownMenuRadioGroup
              value={currentMealType}
              onValueChange={val => handleSelect("mealType", val)}
            >
              {MEAL_TYPES.map(meal => (
                <DropdownMenuRadioItem key={meal} value={meal}>
                  {meal}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuSubContent>
        </DropdownMenuSub>

        <DropdownMenuSeparator />

        {/* Tags */}
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>By Tag</DropdownMenuSubTrigger>
          <DropdownMenuSubContent className="w-30 lg:w-56 absolute left-1 -top-[5px]">
            <DropdownMenuRadioGroup
              value={currentTag}
              onValueChange={val => handleSelect("tag", val)}
            >
              {RECIPE_TAGS.map(tag => (
                <DropdownMenuRadioItem key={tag} value={tag}>
                  {tag}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
