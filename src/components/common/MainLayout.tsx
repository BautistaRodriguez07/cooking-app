import { Outlet } from "react-router";
import { MainFooter } from "./MainFooter";
import { MainNavbar } from "./MainNavbar";

export const MainLayout = () => {
  return (
    <div className="md:w-screen md:h-screen lg:overflow-hidden flex flex-col">
      <MainNavbar />

      <main className="flex-1 lg:overflow-hidden">
        <Outlet />
      </main>

      <MainFooter />
    </div>
  );
};
