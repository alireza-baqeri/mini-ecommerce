function ProfilePage({ user }) {
  return (
    <section className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-slate-900">My Profile</h1>

      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="space-y-3">
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500">Name</p>
            <p className="text-base font-semibold text-slate-900">{user?.name || "N/A"}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500">Email</p>
            <p className="text-base font-semibold text-slate-900">{user?.email || "N/A"}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProfilePage;
