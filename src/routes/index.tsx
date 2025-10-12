import { createBrowserRouter } from "react-router";
import HomePage from "../pages/Home";
import NotFoundPage from "../pages/NotFound";
import AboutUsPage from "../pages/AboutUs";
import FAQPage from "../pages/FAQPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
  },
  {
    path: "/about",
    element: <AboutUsPage />,
  },
  {
    path: "/faq",
    element: <FAQPage />,
  },
  {
    path: "*",
    element: <NotFoundPage />,
  },
]);

export default router;
