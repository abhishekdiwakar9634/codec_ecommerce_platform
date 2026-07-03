import { useEffect, useState } from 'react';

const OrderHistoryPage = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    setOrders([]);
  }, []);

  return (
    <section>
      <h1 className="text-2xl font-semibold">Order History</h1>
      <div className="mt-6 rounded-3xl bg-white p-6 shadow-sm">
        {orders.length === 0 ? (
          <p className="text-slate-600">You have no past orders yet.</p>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order._id} className="rounded-3xl border border-slate-200 p-4">
                <p>Order ID: {order._id}</p>
                <p>Total: ${order.totalPrice.toFixed(2)}</p>
                <p>Status: {order.status}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default OrderHistoryPage;
