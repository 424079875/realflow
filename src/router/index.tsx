import {BrowserRouter, Routes, Route} from "react-router-dom";
import {Suspense, FC, lazy} from "react";
import Home from "@/pages/Home/Home2";
import RootLayout from "@/components/Layout/RootLayout";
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
          path: "/trade",
          component: lazy(() => import("@/pages/Trade")),
        },
        {
          path: "/sell",
          component: lazy(() => import("@/pages/Trade/Sell")),
        },
        {
          path: "/mine/project",
          component: lazy(() => import("@/pages/Mine/Project")),
        },
        {
          path: "/mine/sell",
          component: lazy(() => import("@/pages/Mine/Sell")),
        },
        {
          path: "/mine/order",
          component: lazy(() => import("@/pages/Mine/Order")),
        },
        {
          path: "/invest/:id",
          component: lazy(() => import("@/pages/Explore/Detail")),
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
