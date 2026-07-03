import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../features/product/productSlice';
import { Link } from 'react-router-dom';

const HomePage = () => {
  const dispatch = useDispatch();
  const { products, loading, error } = useSelector((state) => state.products);
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    dispatch(fetchProducts('?limit=8'));
  }, [dispatch]);

  useEffect(() => {
    setFeatured(products.slice(0, 6));
  }, [products]);

  return (
    <section>
      <div className="rounded-3xl bg-gradient-to-r from-indigo-600 to-cyan-500 p-8 text-white shadow-xl">
        <h1 className="text-4xl font-bold">Shop smarter with CodecShop</h1>
        <p className="mt-4 max-w-2xl text-lg">Fast checkout, curated products, reviews, wishlist, and admin inventory tools.</p>
        <Link
          to="/products"
          className="mt-6 inline-block rounded-full bg-white px-6 py-3 text-indigo-700 shadow-lg"
        >
          Browse Products
        </Link>
      </div>

      <div className="mt-10">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Featured Products</h2>
          <Link to="/products" className="text-indigo-600 hover:underline">
            View all
          </Link>
        </div>

        {loading ? (
          <p className="py-8 text-center">Loading featured products...</p>
        ) : error ? (
          <p className="py-8 text-center text-red-600">{error}</p>
        ) : (
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {featured.map((product) => (
              <div key={product._id} className="overflow-hidden rounded-3xl bg-white shadow-sm">
                <img src={product.image} alt={product.name} className="h-56 w-full object-cover" />
                <div className="p-4">
                  <h3 className="text-lg font-semibold">{product.name}</h3>
                  <p className="mt-2 text-sm text-slate-500">${product.price.toFixed(2)}</p>
                  <Link to={`/products/${product._id}`} className="mt-4 inline-block text-indigo-600 hover:underline">
                    View details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default HomePage;
