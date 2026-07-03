import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { removeItem, addItem } from '../features/cart/cartSlice';

const CartPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { cartItems } = useSelector((state) => state.cart);

  const removeFromCart = (id) => {
    dispatch(removeItem(id));
  };

  const checkoutHandler = () => {
    navigate('/checkout');
  };

  return (
    <section>
      <h1 className="text-2xl font-semibold">Shopping Cart</h1>
      {cartItems.length === 0 ? (
        <div className="mt-6 rounded-3xl bg-white p-6 shadow-sm">
          <p>Your cart is empty.</p>
          <Link to="/products" className="text-indigo-600 hover:underline">
            Browse products
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 lg:grid-cols-[2fr_1fr]">
          <div className="space-y-4">
            {cartItems.map((item) => (
              <div key={item.product} className="rounded-3xl bg-white p-4 shadow-sm sm:flex sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <img src={item.image} alt={item.name} className="h-24 w-24 rounded-3xl object-cover" />
                  <div>
                    <Link to={`/products/${item.product}`} className="text-lg font-semibold hover:text-indigo-600">
                      {item.name}
                    </Link>
                    <p className="mt-2 text-slate-500">${item.price.toFixed(2)}</p>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-3 sm:mt-0">
                  <select
                    value={item.qty}
                    onChange={(e) => dispatch(addItem({ ...item, qty: Number(e.target.value) }))}
                    className="rounded-xl border border-slate-200 px-3 py-2"
                  >
                    {[...Array(item.countInStock || 5).keys()].map((x) => (
                      <option key={x + 1} value={x + 1}>
                        {x + 1}
                      </option>
                    ))}
                  </select>
                  <button
                    onClick={() => removeFromCart(item.product)}
                    className="rounded-full bg-red-500 px-4 py-2 text-white hover:bg-red-600"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold">Order summary</h2>
            <p className="mt-4 text-slate-600">{cartItems.reduce((acc, item) => acc + item.qty, 0)} items</p>
            <p className="mt-2 text-2xl font-bold">
              ${cartItems.reduce((acc, item) => acc + item.qty * item.price, 0).toFixed(2)}
            </p>
            <button
              onClick={checkoutHandler}
              className="mt-6 w-full rounded-full bg-indigo-600 px-4 py-3 text-white hover:bg-indigo-700"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default CartPage;
