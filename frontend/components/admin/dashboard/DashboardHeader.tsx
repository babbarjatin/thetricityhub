
export default function DashboardHeader() {
  const hour = new Date().getHours();

  let greeting = "Good Evening";

  if (hour < 12) greeting = "Good Morning";
  else if (hour < 17) greeting = "Good Afternoon";

  return (
    <div className="mb-10">

      <h1 className="text-4xl font-bold text-slate-900">
        {greeting}, Jiten 👋
      </h1>

      <p className="mt-2 text-slate-500 text-lg">
        Welcome back to TheTriCityHub Admin Dashboard
      </p>

    </div>
  );
}

