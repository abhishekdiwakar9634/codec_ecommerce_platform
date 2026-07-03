import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchProducts } from '../features/product/productSlice';

const ProductListPage = () => {
  const dispatch = useDispatch();
  const { products, loading, error } = useSelector((state) => state.products);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('newest');

  useEffect(() => {
    const params = `?search=${search}&sort=${sort}`;
    dispatch(fetchProducts(params));
  }, [dispatch, search, sort]);

  return (
    <section>
      <div className="flex flex-col gap-4 rounded-3xl bg-white p-6 shadow-sm md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Products</h1>
          <p className="text-slate-500">Search, filter, and sort our catalog.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products"
            className="rounded-2xl border border-slate-200 px-4 py-3 shadow-sm focus:border-indigo-500 focus:outline-none"
          />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-2xl border border-slate-200 px-4 py-3 shadow-sm focus:border-indigo-500 focus:outline-none"
          >
            <option value="newest">Newest</option>
            <option value="priceAsc">Price: Low to High</option>
            <option value="priceDesc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {loading ? (
        <p className="py-8 text-center">Loading products...</p>
      ) : error ? (
        <p className="py-8 text-center text-red-600">{error}</p>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {products.map((product) => (
            <div key={product._id} className="rounded-3xl bg-white shadow-sm transition hover:-translate-y-1">
              <Link to={`/products/${product._id}`}>
                <img src={product.image} alt={product.name} className="h-56 w-full object-cover" />
              </Link>
              <div className="p-4">
                <h3 className="text-lg font-semibold">{product.name}</h3>
                <p className="mt-2 text-slate-500">${product.price.toFixed(2)}</p>
                <Link to={`/products/${product._id}`} className="mt-4 inline-block text-indigo-600 hover:underline">
                  Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default ProductListPage;
