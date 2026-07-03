export default function Topbar() {
  return (
    <header className="flex items-center justify-between border-b bg-white px-8 py-5">
      <h1 className="text-2xl font-bold">Admin Dashboard</h1>

      <div className="flex items-center gap-4">
        <div className="text-right">
          <p className="font-semibold">Jiten Babbar</p>

          <p className="text-sm text-gray-500">Administrator</p>
        </div>

        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-bold text-white">
          J
        </div>
      </div>
    </header>
  );
}
