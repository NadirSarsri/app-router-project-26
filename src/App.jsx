import { Routes, Route } from "react-router-dom";

import Home from "./components/home";
import Products from "./components/products";
import Login from "./components/login";
import ProductDetails from "./components/productDetails";
import NotFound from "./components/notFound";
import Profile from "./components/profile";

import { AuthProvider } from "./utils/auth.jsx";
import ProtectedComponent from "./components/protectedComponent.jsx";
import Navbar from "./components/navbar.jsx";
import Logout from "./components/logout.jsx";
import Register from "./components/register.jsx";

export default function App() {
  return (
    <AuthProvider>
      <Navbar />
      {/* definition des routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />}>
          <Route path=":id" element={<ProductDetails />} />
        </Route>
        <Route path="/login" element={<Login />} />
        <Route path="/logout" element={<Logout />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/profile"
          element={
            <ProtectedComponent>
              <Profile />
            </ProtectedComponent>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AuthProvider>
  );
}
