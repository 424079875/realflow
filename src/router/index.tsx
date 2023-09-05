import {BrowserRouter, Routes, Route} from "react-router-dom";
import {Suspense, FC, lazy} from "react";
import Home from "@/pages/Home";
import RootLayout from "@/components/Layout/RootLayout";
import DaoLayout from "@/components/Layout/DaoLayout";
interface IRoute {
  path: string;
  component: FC; // Use FC (FunctionComponent) type for component
  children?: IRoute[];
}

const MyRoute: FC = () => {
  const routerList: IRoute[] = [
    {
      path: "/",
      component: RootLayout,
      children: [
        {
          path: "/", // This should be the index route of the Layout
          component: Home,
        },
        {
          path: "/setting",
          component: lazy(() => import("@/pages/Setting")),
        },
        {
          path: "/explore",
          component: lazy(() => import("@/pages/Explore")),
        },
        {
          path: "/create",
          component: lazy(() => import("@/pages/Create")),
        },
        {
          path: "/:id",
          component: DaoLayout,
          children: [
            {
              path: "/:id",
              component: lazy(() => import("@/pages/Dao/Overview")),
            },
            {
              path: "/:id/proposals",
              component: lazy(() => import("@/pages/Dao/Proposals")),
            },
            {
              path: "/:id/treasury",
              component: lazy(() => import("@/pages/Dao/Treasury")),
            },
            {
              path: "/:id/settings",
              component: lazy(() => import("@/pages/Dao/Settings")),
            },
          ],
        },
        {
          path: "/:id/create/:draftsId",
          component: lazy(() => import("@/pages/Proposals/Create")),
        },
        {
          path: "/:id/proposals/:proposalsId",
          component: lazy(() => import("@/pages/Proposals/Detail")),
        },
      ],
    },
  ];

  const renderRoutes = (routes: IRoute[]) => {
    return routes.map((item, index) => {
      return (
        <Route key={index} path={item.path} element={<item.component />}>
          {item.children && item.children.length > 0 ? renderRoutes(item.children) : null}
        </Route>
      );
    });
  };

  return (
    <BrowserRouter>
      <Suspense fallback={<></>}>
        <Routes>{renderRoutes(routerList)}</Routes>
      </Suspense>
    </BrowserRouter>
  );
};

export default MyRoute;
