import { createBrowserRouter } from "react-router";
import HomePage from "../pages/Home";
import NotFoundPage from "../pages/NotFound";
import AboutUsPage from "../pages/AboutUs";
import FAQPage from "../pages/FAQPage";
import ProfilePage from "../pages/Profile";
import AdminPage from "../pages/Admin";
import LoginPage from "../pages/Login";
import SignupPage from "../pages/SignUp";
import CartPage from "../pages/Cart";
import WishlistPage from "../pages/Wishlist";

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
    path: "/profile",
    element: <ProfilePage />,
  },
  {
    path: "/admin/*",
    element: <AdminPage />,
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/signup",
    element: <SignupPage />,
  },
  {
    path: "/cart",
    element: <CartPage />,
  },
  {
    path: "/wishlist",
    element: <WishlistPage />,
  },
  {
    path: "*",
    element: <NotFoundPage />,
  },
]);

export default router;
