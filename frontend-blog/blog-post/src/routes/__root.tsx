import { createRootRoute, Link, Outlet } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";

const RootLayout = () => (
  <>
    <div className="">
      {/* <Link to="/signUp" className="[&.active]:font-bold">
        Sing_Up
      </Link>{" "}
      <Link to="/signIn" className="[&.active]:font-bold">
        Sign_In
      </Link> */}
    </div>
    {/* <hr /> */}
    <Outlet />
    <TanStackRouterDevtools />
  </>
);

export const Route = createRootRoute({ component: RootLayout });
