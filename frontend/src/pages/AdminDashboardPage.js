const AdminDashboardPage = () => {
  return (
    <section>
      <h1 className="text-2xl font-semibold">Admin Dashboard</h1>
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="rounded-3xl bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold">Products</h2>
          <p className="mt-3 text-slate-600">Manage product catalog, inventory, and featured listings.</p>
        </div>
        <div className="rounded-3xl bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold">Orders</h2>
          <p className="mt-3 text-slate-600">Review recent orders and update delivery status.</p>
        </div>
        <div className="rounded-3xl bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold">Users</h2>
          <p className="mt-3 text-slate-600">Administer user roles, profiles, and access controls.</p>
        </div>
      </div>
    </section>
  );
};

export default AdminDashboardPage;
