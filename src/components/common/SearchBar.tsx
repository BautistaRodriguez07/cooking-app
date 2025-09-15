import { Search } from "lucide-react";
import { Input } from "../ui/input";
import { useNavigate } from "react-router";

export const SearchBar = () => {
  const navigate = useNavigate();

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      navigate("/search?q=" + e.currentTarget.value);
    }
  };

  return (
    <div className="relative md:w-2/5 w-full flex items-center">
      <Search className="absolute size-5 left-2" />
      <Input
        type="search"
        placeholder="Search..."
        className="indent-5"
        onKeyDown={handleKeyDown}
      />
    </div>
  );
};
