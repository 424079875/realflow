import {BrowserRouter, Routes, Route} from "react-router-dom";
import {Suspense, FC, lazy} from "react";
import Home from "@/pages/Home";
import Layout from "@components/Layout";
interface IRoute {
  path: string;
  component: FC; // Use FC (FunctionComponent) type for component
  children?: IRoute[];
}

const MyRoute: FC = () => {
  const routerList: IRoute[] = [
    {
      path: "/",
      component: Layout,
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
          component: lazy(() => import("@/pages/Dao/Detail")),
        },
      ],
    },
  ];

  return (
    <BrowserRouter>
      <Suspense fallback={<></>}>
        <Routes>
          {routerList.map((item, index) => (
            <Route key={index} path={item.path} element={<item.component />}>
              {item.children?.map((children, childrenIndex) => (
                <Route
                  key={childrenIndex}
                  path={`${children.path}`}
                  element={<children.component />}
                />
              ))}
            </Route>
          ))}
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
};

export default MyRoute;
