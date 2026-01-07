import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart } from "lucide-react";

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="flex justify-between items-center px-8 py-4 shadow">
      <Link to="/" className="text-2xl font-bold text-indigo-600">
        ShopEasy
      </Link>

      <div className="flex gap-6 items-center">
        <Link to="/products">Products</Link>
        {token ? (
          <button onClick={logout} className="text-red-500">
            Logout
          </button>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
        <Link to="/cart">
          <ShoppingCart className="cursor-pointer" />
        </Link>
        <Link to="/orders">My Orders</Link>
      </div>
    </nav>
  );
}
