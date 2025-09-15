import { createBrowserRouter, Navigate } from "react-router";
import { HomePage } from "@/pages/home/HomePage";
import { MainLayout } from "./components/common/MainLayout";
import { SearchPage } from "./pages/search/SearchPage";

export const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "search/:id",
        element: <SearchPage />,
      },
      {
        path: "search",
        element: <SearchPage />,
      },
    ],
  },
  {
    path: "*",
    element: <Navigate to="/" />,
  },
]);
