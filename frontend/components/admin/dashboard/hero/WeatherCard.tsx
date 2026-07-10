import { CloudSun } from "lucide-react";

export default function WeatherCard() {
  return (
    <div className="flex items-center gap-5">

      <div className="rounded-2xl bg-sky-500/20 p-4">

        <CloudSun
          className="text-yellow-300"
          size={34}
        />

      </div>

      <div>

        <h2 className="text-2xl font-black text-white">
          31°C
        </h2>

        <p className="text-blue-100">
          Feels Like 34°C
        </p>

        <p className="text-sm text-blue-200">
          Humidity 71%
        </p>

        <p className="text-sm text-cyan-300 mt-1">
          📍 Zirakpur
        </p>

      </div>

    </div>
  );
}