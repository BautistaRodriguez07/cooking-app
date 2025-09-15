import { Link } from "react-router";

import { Button } from "@/components/ui/button";
import { SearchBar } from "./SearchBar";
import { LogIn } from "lucide-react";

export const MainNavbar = () => {
  return (
    <div className="bg-[#242425] w-full top-0 h-14 flex items-center justify-between p-5 gap-2 z-10">
      {/* Logo  */}
      <Link to="/">
        <button type="button" className="size-10 cursor-pointer ml-8 lg:ml-0">
          <img
            src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIGNsYXNzPSJsdWNpZGUgbHVjaWRlLWJvb2stdGV4dC1pY29uIGx1Y2lkZS1ib29rLXRleHQiPjxwYXRoIGQ9Ik00IDE5LjV2LTE1QTIuNSAyLjUgMCAwIDEgNi41IDJIMTlhMSAxIDAgMCAxIDEgMXYxOGExIDEgMCAwIDEtMSAxSDYuNWExIDEgMCAwIDEgMC01SDIwIi8+PHBhdGggZD0iTTggMTFoOCIvPjxwYXRoIGQ9Ik04IDdoNiIvPjwvc3ZnPg=="
            alt="logo"
            className="bg-[#bdbdbd] rounded-2xl p-1 size-10 border-2"
          />
        </button>
      </Link>

      {/* Search  */}
      <SearchBar />

      {/* Log in  */}
      <Button className="bg-[#181614] hover:bg-[#211e1d]">
        <LogIn />
      </Button>
    </div>
  );
};
