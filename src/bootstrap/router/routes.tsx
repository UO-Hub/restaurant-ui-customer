import { RouteObject } from "react-router-dom";

export const publicRoutes: RouteObject = {
  element: null,
  children: [
    {
      path: "/",
      element: <>Hello World</>,
    },
  ],
};
