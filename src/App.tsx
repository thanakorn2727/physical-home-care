
import {
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
  Route,
} from "react-router-dom";
import "./App.css";
import { routeConfig } from "./routes.tsx";
import AuthLayout from "./layouts/AuthLayout.tsx";

function App() {
  console.log("routeConfig ::", routeConfig)

const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route element={<AuthLayout />}>
        {routeConfig
          .filter((r) => r.auth)
          .map(({ path, element }) => (
            <Route key={path} path={path} element={element} />
          ))}
      </Route>

      <Route>
        {routeConfig
          .filter((r) => !r.auth)
          .map(({ path, element }) => (
            <Route key={path} path={path} element={element} />
          ))}
      </Route>
    </>
  )
);
  return <RouterProvider router={router} />;
}

export default App;
