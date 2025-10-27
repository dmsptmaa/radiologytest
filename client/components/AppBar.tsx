import { Activity } from "lucide-react";

export function AppBar() {
  return (
    <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg">
      <div className="px-4 py-4 flex items-center gap-3">
        <Activity className="w-8 h-8" />
        <div>
          <h1 className="text-2xl font-bold">Radiology</h1>
          <p className="text-blue-100 text-sm">Appointment Reservations</p>
        </div>
      </div>
    </div>
  );
}
