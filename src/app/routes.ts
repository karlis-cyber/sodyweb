import { createBrowserRouter } from "react-router";
import { Home } from "./Home";
import Privacy from "./Privacy";
import Terms from "./Terms";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Home,
  },
  {
    path: "/privacy",
    Component: Privacy,
  },
  {
    path: "/terms",
    Component: Terms,
  },
]);
