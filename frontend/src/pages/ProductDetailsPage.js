import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchProductDetails } from '../features/product/productSlice';
import { addItem } from '../features/cart/cartSlice';

const ProductDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { product, loading, error } = useSelector((state) => state.products);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    dispatch(fetchProductDetails(id));
  }, [dispatch, id]);

  const addToCartHandler = () => {
    dispatch(addItem({
      product: product._id,
      name: product.name,
      image: product.image,
      price: product.price,
      qty,
      countInStock: product.countInStock,
    }));
    navigate('/cart');
  };

  return (
    <section>
      {loading ? (
        <p className="py-8 text-center">Loading product...</p>
      ) : error ? (
        <p className="py-8 text-center text-red-600">{error}</p>
      ) : product ? (
        <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <img src={product.image} alt={product.name} className="w-full rounded-3xl object-cover shadow-sm" />
          </div>
          <div className="space-y-6 rounded-3xl bg-white p-6 shadow-sm">
            <div>
              <h1 className="text-3xl font-semibold">{product.name}</h1>
              <p className="mt-2 text-slate-500">{product.category?.name || 'Category'}</p>
            </div>
            <div>
              <p className="text-2xl font-bold">${product.price.toFixed(2)}</p>
              <p className="mt-4 text-slate-600">{product.description}</p>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                <span>Quantity</span>
                <select value={qty} onChange={(e) => setQty(Number(e.target.value))} className="rounded-full border border-slate-300 px-3 py-2">
                  {[...Array(product.countInStock > 0 ? product.countInStock : 1).keys()].map((x) => (
                    <option key={x + 1} value={x + 1}>
                      {x + 1}
                    </option>
                  ))}
                </select>
              </div>
              <button
                onClick={addToCartHandler}
                disabled={product.countInStock === 0}
                className="w-full rounded-full bg-indigo-600 px-5 py-3 text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-400"
              >
                {product.countInStock === 0 ? 'Out of stock' : 'Add to Cart'}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
};

export default ProductDetailsPage;
