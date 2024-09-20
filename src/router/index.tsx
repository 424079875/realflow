import {BrowserRouter, Routes, Route} from "react-router-dom";
import {Suspense, FC, lazy} from "react";
import Home from "@/pages/Home/Home2";
import RootLayout from "@/components/Layout/RootLayout";
import DaoLayout from "@/components/Layout/DaoLayout";
import RouterLoading from "./Loading";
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
          path: "/explore",
          component: lazy(() => import("@/pages/Explore")),
        },
        {
          path: "/create",
          component: lazy(() => import("@/pages/Create")),
        },
        {
          path: "/timeline",
          component: lazy(() => import("@/pages/Timeline")),
        },
        {
          path: "/:id",
          component: DaoLayout,
          children: [
            {
              path: "/:id",
              component: lazy(() => import("@/pages/Dao/Proposals")),
            },
            // {
            //   path: "/:id/proposals",
            //   component: lazy(() => import("@/pages/Dao/Proposals")),
            // },
            {
              path: "/:id/treasury",
              component: lazy(() => import("@/pages/Dao/Treasury")),
            },
            {
              path: "/:id/member",
              component: lazy(() => import("@/pages/Dao/Member")),
            },
            {
              path: "/:id/settings",
              component: lazy(() => import("@/pages/Dao/Settings")),
            },
          ],
        },
        // {
        //   path: "/setting",
        //   component: SettingLayout,
        //   children: [
        //     // {
        //     //   path: "/setting",
        //     //   component: lazy(() => import("@/pages/Setting")),
        //     // },
        //     {
        //       path: "/setting/contracts",
        //       component: lazy(() => import("@/pages/Setting/Contacts")),
        //     },
        //   ],
        // },

        {
          path: "/:id/create",
          component: lazy(() => import("@/pages/Proposals/Create")),
        },
        {
          path: "/:id/proposals/:proposalsId",
          component: lazy(() => import("@/pages/Proposals/Detail")),
        },
      ],
    },
    {
      path: "/graph",
      component: lazy(() => import("@/pages/graph1")),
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
      <Suspense fallback={<RouterLoading />}>
        <Routes>{renderRoutes(routerList)}</Routes>
      </Suspense>
    </BrowserRouter>
  );
};

export default MyRoute;
