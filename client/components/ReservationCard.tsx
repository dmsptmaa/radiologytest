import { Reservation } from "@shared/api";
import {
  Calendar,
  Clock,
  User,
  Phone,
  TestTube,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { useState } from "react";

interface ReservationCardProps {
  reservation: Reservation;
  onStatusChange: (
    id: string,
    status: "scheduled" | "completed" | "cancelled",
  ) => void;
}

export function ReservationCard({
  reservation,
  onStatusChange,
}: ReservationCardProps) {
  const [showActions, setShowActions] = useState(false);

  const statusConfig = {
    scheduled: {
      bg: "bg-blue-50",
      border: "border-blue-200",
      text: "text-blue-700",
      icon: AlertCircle,
    },
    completed: {
      bg: "bg-green-50",
      border: "border-green-200",
      text: "text-green-700",
      icon: CheckCircle2,
    },
    cancelled: {
      bg: "bg-red-50",
      border: "border-red-200",
      text: "text-red-700",
      icon: AlertCircle,
    },
  };

  const config = statusConfig[reservation.status];
  const StatusIcon = config.icon;

  return (
    <div
      className={`${config.bg} border ${config.border} rounded-xl p-4 mb-3 cursor-pointer transition-all duration-200 hover:shadow-md`}
      onClick={() => setShowActions(!showActions)}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <User className="w-5 h-5 text-gray-600" />
            <h3 className="font-semibold text-gray-900">
              {reservation.patientName}
            </h3>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
            <Phone className="w-4 h-4" />
            {reservation.patientPhone}
          </div>
        </div>
        <div className="flex items-center gap-1">
          <StatusIcon className={`w-5 h-5 ${config.text}`} />
          <span className={`text-xs font-semibold ${config.text} capitalize`}>
            {reservation.status}
          </span>
        </div>
      </div>

      <div className="space-y-2 mb-3">
        <div className="flex items-center gap-2 text-sm text-gray-700">
          <TestTube className="w-4 h-4 text-blue-600" />
          <span>{reservation.examinationType}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-700">
          <Calendar className="w-4 h-4 text-blue-600" />
          <span>
            {new Date(reservation.appointmentDate).toLocaleDateString()}
          </span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-700">
          <Clock className="w-4 h-4 text-blue-600" />
          <span>{reservation.appointmentTime}</span>
        </div>
      </div>

      {reservation.notes && (
        <p className="text-sm text-gray-600 italic mb-3">
          "{reservation.notes}"
        </p>
      )}

      {showActions && (
        <div className="border-t pt-3 flex gap-2">
          {reservation.status !== "completed" && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onStatusChange(reservation.id, "completed");
              }}
              className="flex-1 text-xs bg-green-600 hover:bg-green-700 text-white rounded py-2 font-semibold transition-colors"
            >
              Mark Complete
            </button>
          )}
          {reservation.status !== "cancelled" && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onStatusChange(reservation.id, "cancelled");
              }}
              className="flex-1 text-xs bg-red-600 hover:bg-red-700 text-white rounded py-2 font-semibold transition-colors"
            >
              Cancel
            </button>
          )}
        </div>
      )}
    </div>
  );
}
