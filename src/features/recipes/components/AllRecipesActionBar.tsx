import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ChevronLeftIcon, Filter, X } from "lucide-react";
import { useState } from "react";
import { Link, useSearchParams } from "react-router";
import { FilterDropDown } from "./FilterDropDown";

export const AllRecipesActionBar = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q");

  const [isOpen, setIsOpen] = useState(false);

  const handleClick = () => {
    setIsOpen(prev => !prev);
  };

  return (
    <>
      <div className="flex justify-between gap-2 items-center pb-3">
        {/* menu button  */}
        <Link to="/" className="hidden lg:order-1 lg:flex">
          <button type="button">
            <ChevronLeftIcon />
          </button>
        </Link>

        {/* search results  */}
        <div className="order-2">
          <h3 className="font-medium">
            {query ? `Search results for "${query}"` : "All Recipes"}
          </h3>
        </div>

        {/* filter button  */}
        <div className="order-1 lg:order-3">
          <Button variant="outline" onClick={() => handleClick()}>
            <Filter className={`${isOpen ? "flex" : "hidden"}`} />
            <X className={`${isOpen ? "hidden" : "flex"}`} />
          </Button>
        </div>
      </div>

      <div>
        <Separator />
        <div className={`mt-3 mb-1 ${isOpen ? "hidden" : "flex"}`}>
          <FilterDropDown />
        </div>
      </div>
    </>
  );
};
