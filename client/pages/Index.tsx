import { useEffect, useState } from "react";
import { AppBar } from "@/components/AppBar";
import { FloatingButton } from "@/components/FloatingButton";
import { ReservationCard } from "@/components/ReservationCard";
import { Reservation } from "@shared/api";
import { Filter } from "lucide-react";

// Mock data - in production, this would come from an API
const MOCK_RESERVATIONS: Reservation[] = [
  {
    id: "1",
    patientName: "Budi Santoso",
    patientPhone: "081234567890",
    examinationType: "X-Ray Chest",
    appointmentDate: "2024-01-20",
    appointmentTime: "09:00 AM",
    status: "scheduled",
    notes: "Routine checkup",
    createdAt: "2024-01-15T10:30:00Z",
  },
  {
    id: "2",
    patientName: "Siti Nurhaliza",
    patientPhone: "082345678901",
    examinationType: "CT Scan",
    appointmentDate: "2024-01-20",
    appointmentTime: "10:30 AM",
    status: "scheduled",
    notes: "Follow-up examination",
    createdAt: "2024-01-14T14:15:00Z",
  },
  {
    id: "3",
    patientName: "Ahmad Wijaya",
    patientPhone: "083456789012",
    examinationType: "Ultrasound",
    appointmentDate: "2024-01-19",
    appointmentTime: "02:00 PM",
    status: "completed",
    notes: "Abdominal ultrasound",
    createdAt: "2024-01-10T09:00:00Z",
  },
  {
    id: "4",
    patientName: "Rina Kusuma",
    patientPhone: "084567890123",
    examinationType: "MRI Brain",
    appointmentDate: "2024-01-18",
    appointmentTime: "03:30 PM",
    status: "completed",
    createdAt: "2024-01-09T11:45:00Z",
  },
];

type FilterStatus = "all" | "scheduled" | "completed" | "cancelled";

export default function Index() {
  const [reservations, setReservations] =
    useState<Reservation[]>(MOCK_RESERVATIONS);
  const [filter, setFilter] = useState<FilterStatus>("all");

  useEffect(() => {
    // In production, fetch from API
    // const fetchReservations = async () => {
    //   const response = await fetch('/api/reservations');
    //   const data = await response.json();
    //   setReservations(data);
    // };
    // fetchReservations();
  }, []);

  const handleStatusChange = (
    id: string,
    newStatus: "scheduled" | "completed" | "cancelled",
  ) => {
    setReservations(
      reservations.map((res) =>
        res.id === id ? { ...res, status: newStatus } : res,
      ),
    );
  };

  const filteredReservations =
    filter === "all"
      ? reservations
      : reservations.filter((res) => res.status === filter);

  const stats = {
    scheduled: reservations.filter((r) => r.status === "scheduled").length,
    completed: reservations.filter((r) => r.status === "completed").length,
    cancelled: reservations.filter((r) => r.status === "cancelled").length,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <AppBar />

      <div className="px-4 py-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-center">
            <p className="text-2xl font-bold text-blue-600">
              {stats.scheduled}
            </p>
            <p className="text-xs text-gray-600 font-medium">Scheduled</p>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-center">
            <p className="text-2xl font-bold text-green-600">
              {stats.completed}
            </p>
            <p className="text-xs text-gray-600 font-medium">Completed</p>
          </div>
          <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-center">
            <p className="text-2xl font-bold text-red-600">{stats.cancelled}</p>
            <p className="text-xs text-gray-600 font-medium">Cancelled</p>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          <button
            onClick={() => setFilter("all")}
            className={`whitespace-nowrap px-4 py-2 rounded-full font-medium text-sm transition-all ${
              filter === "all"
                ? "bg-blue-600 text-white shadow-md"
                : "bg-white text-gray-700 border border-gray-200 hover:border-gray-300"
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter("scheduled")}
            className={`whitespace-nowrap px-4 py-2 rounded-full font-medium text-sm transition-all ${
              filter === "scheduled"
                ? "bg-blue-600 text-white shadow-md"
                : "bg-white text-gray-700 border border-gray-200 hover:border-gray-300"
            }`}
          >
            Scheduled
          </button>
          <button
            onClick={() => setFilter("completed")}
            className={`whitespace-nowrap px-4 py-2 rounded-full font-medium text-sm transition-all ${
              filter === "completed"
                ? "bg-blue-600 text-white shadow-md"
                : "bg-white text-gray-700 border border-gray-200 hover:border-gray-300"
            }`}
          >
            Completed
          </button>
          <button
            onClick={() => setFilter("cancelled")}
            className={`whitespace-nowrap px-4 py-2 rounded-full font-medium text-sm transition-all ${
              filter === "cancelled"
                ? "bg-blue-600 text-white shadow-md"
                : "bg-white text-gray-700 border border-gray-200 hover:border-gray-300"
            }`}
          >
            Cancelled
          </button>
        </div>

        {/* Reservations List */}
        {filteredReservations.length > 0 ? (
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              {filteredReservations.length}{" "}
              {filteredReservations.length === 1
                ? "Appointment"
                : "Appointments"}
            </h2>
            {filteredReservations.map((reservation) => (
              <ReservationCard
                key={reservation.id}
                reservation={reservation}
                onStatusChange={handleStatusChange}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Filter className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 font-medium">No appointments found</p>
            <p className="text-gray-400 text-sm">
              Try adjusting your filters or add a new appointment
            </p>
          </div>
        )}
      </div>

      <FloatingButton />
    </div>
  );
}
