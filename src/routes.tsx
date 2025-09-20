import Home from "./pages/Home/Home"
import About from "./pages/about/about"
import NotFound from "./pages/NotFound/NotFound"
import Index from "./pages/index/index";
import CustomerManagement from "./pages/customerManagement/CustomerManagement";

console.log("test ::", { Home, About, NotFound, Index });
export const routeConfig = [
  {
    path: "/",
    element: <Index />,
    auth: true,
  },
   {
    path: "/customer-menagement",
    element: <CustomerManagement />,
    auth: true,
  },
    {
    path: "/home",
    element: <Home />,
    auth: true,
  },
  {
    path: "/about",
    element: <About />,
    auth: true,
  },
  {
    path: "/not-found",
    element: <NotFound />,
    auth: true,
  },
 

];