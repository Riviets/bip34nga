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
import ProductDetailsPage from "../pages/ProductDetailsPage";
import ProtectedRoute from "../components/ProtectedRoute";
import OrdersPage from "../pages/OrdersPage";
import EmailConfirmation from "../pages/EmailConfirmation";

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
    element: (
      <ProtectedRoute>
        <ProfilePage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/admin/*",
    element: (
      <ProtectedRoute>
        <AdminPage />
      </ProtectedRoute>
    ),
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
    element: (
      <ProtectedRoute>
        <CartPage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/wishlist",
    element: (
      <ProtectedRoute>
        <WishlistPage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/product/:id",
    element: <ProductDetailsPage />,
  },
  {
    path: "/profile/orders",
    element: (
      <ProtectedRoute>
        <OrdersPage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/confirm-email",
    element: <EmailConfirmation />,
  },
  {
    path: "*",
    element: <NotFoundPage />,
  },
]);

export default router;
