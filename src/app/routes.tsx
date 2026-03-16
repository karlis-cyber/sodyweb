import { createBrowserRouter, Outlet } from "react-router-dom";
import { Home } from "./Home";
import Privacy from "./Privacy";
import Terms from "./Terms";
import AnalyticsTracker from "./components/AnalyticsTracker";

const Root = () => (
  <>
    <AnalyticsTracker />
    <Outlet />
  </>
);

export const router = createBrowserRouter([
  {
    element: <Root />,
    children: [
      {
        path: "/",
        Component: Home,
      },
      {
        path: "/policy",
        Component: Privacy,
      },
      {
        path: "/terms",
        Component: Terms,
      },
    ]
  }
]);
