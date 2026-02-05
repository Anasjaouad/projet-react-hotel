import { createBrowserRouter } from "react-router-dom";

import MainLayout from "../layout/MainLayout";
import Layout from "../layout/Layout";

import Home from "../pages/Home";
import Listings from "../pages/Listings";
import Details from "../pages/Details";
import Login from "../pages/Login";
import Register from "../pages/Register";
import About from "../pages/About";
import Dashboard from "../pages/Dashboard";
import Profile from "../pages/Profile";
import Bookings from "../pages/Bookings";
import Faq from "../pages/Faq";
import NotFound from "../pages/NotFound";

const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "listings", element: <Listings /> },
      { path: "listings/:id", element: <Details /> },
      { path: "login", element: <Login /> },
      {path: "Register", element:<Register/>},
      { path: "about", element: <About /> },
      {
        path: "faq",
        element: <Faq/>,
      }
    ],
  },
  {
    path: "/dashboard", // 🔴 مهم
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path:"profile",
        element:<Profile/>
      },
      {
        path: "bookings", element: <Bookings />
      }
    ],
  },{
  path: "*",
  element: <NotFound/>,
}
]);

export default router;
