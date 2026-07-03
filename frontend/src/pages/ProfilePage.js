import { useState } from 'react';
import { useSelector } from 'react-redux';

const ProfilePage = () => {
  const { userInfo } = useSelector((state) => state.auth);
  const [name, setName] = useState(userInfo?.name || '');
  const [email, setEmail] = useState(userInfo?.email || '');

  const submitHandler = (e) => {
    e.preventDefault();
    alert('Profile update flow not yet connected to backend.');
  };

  return (
    <section className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
      <div className="rounded-3xl bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-semibold">My Profile</h1>
        <form onSubmit={submitHandler} className="mt-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700">Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Email</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3"
            />
          </div>
          <button className="rounded-full bg-indigo-600 px-5 py-3 text-white hover:bg-indigo-700">
            Update Profile
          </button>
        </form>
      </div>
      <div className="rounded-3xl bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold">Account details</h2>
        <p className="mt-4 text-slate-600">Role: {userInfo?.role}</p>
        <p className="mt-1 text-slate-600">Member since: {new Date(userInfo?.createdAt || Date.now()).toLocaleDateString()}</p>
      </div>
    </section>
  );
};

export default ProfilePage;
