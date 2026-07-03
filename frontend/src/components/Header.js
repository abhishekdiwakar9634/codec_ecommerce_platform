import { Link, NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';

const Header = () => {
  const { cartItems } = useSelector((state) => state.cart);
  const { userInfo } = useSelector((state) => state.auth);

  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto flex flex-wrap items-center justify-between px-4 py-4">
        <Link to="/" className="text-2xl font-bold text-slate-900">
          CodecShop
        </Link>
        <nav className="flex flex-wrap items-center gap-4 text-sm">
          <NavLink to="/products" className="hover:text-indigo-600">
            Products
          </NavLink>
          <NavLink to="/cart" className="hover:text-indigo-600">
            Cart ({cartItems.length})
          </NavLink>
          {userInfo ? (
            <>
              <NavLink to="/profile" className="hover:text-indigo-600">
                Profile
              </NavLink>
              {userInfo.role === 'admin' && (
                <NavLink to="/admin" className="hover:text-indigo-600">
                  Admin
                </NavLink>
              )}
            </>
          ) : (
            <NavLink to="/login" className="hover:text-indigo-600">
              Login
            </NavLink>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
