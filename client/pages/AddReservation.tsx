import { useNavigate } from "react-router-dom";
import { AppBar } from "@/components/AppBar";
import { useState } from "react";
import { ChevronLeft, AlertCircle } from "lucide-react";
import { CreateReservationRequest } from "@shared/api";

const EXAMINATION_TYPES = [
  "X-Ray Chest",
  "X-Ray Extremities",
  "CT Scan",
  "MRI Brain",
  "MRI Spine",
  "Ultrasound",
  "Mammography",
  "Fluoroscopy",
  "Nuclear Medicine",
  "PET Scan",
];

export default function AddReservation() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    patientName: "",
    patientPhone: "",
    examinationType: "X-Ray Chest",
    appointmentDate: "",
    appointmentTime: "",
    notes: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.patientName.trim()) {
      newErrors.patientName = "Patient name is required";
    }
    if (!formData.patientPhone.trim()) {
      newErrors.patientPhone = "Phone number is required";
    } else if (!/^\d{10,}$/.test(formData.patientPhone.replace(/\D/g, ""))) {
      newErrors.patientPhone = "Phone number must be at least 10 digits";
    }
    if (!formData.appointmentDate) {
      newErrors.appointmentDate = "Date is required";
    }
    if (!formData.appointmentTime) {
      newErrors.appointmentTime = "Time is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // In production, this would POST to an API endpoint
      const payload: CreateReservationRequest = {
        patientName: formData.patientName,
        patientPhone: formData.patientPhone,
        examinationType: formData.examinationType,
        appointmentDate: formData.appointmentDate,
        appointmentTime: formData.appointmentTime,
        notes: formData.notes || undefined,
      };

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500));

      // In production: const response = await fetch('/api/reservations', { method: 'POST', body: JSON.stringify(payload) });
      console.log("New reservation:", payload);

      navigate("/");
    } catch (error) {
      console.error("Error creating reservation:", error);
      setErrors({ submit: "Failed to create reservation. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <AppBar />

      <div className="px-4 py-6">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={() => navigate("/")}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ChevronLeft className="w-6 h-6 text-gray-700" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              New Appointment
            </h1>
            <p className="text-sm text-gray-600">
              Schedule a radiology examination
            </p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {errors.submit && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <p className="text-red-700 text-sm">{errors.submit}</p>
            </div>
          )}

          {/* Patient Name */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Patient Name
            </label>
            <input
              type="text"
              name="patientName"
              value={formData.patientName}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 rounded-lg border-2 transition-colors ${
                errors.patientName
                  ? "border-red-500 focus:border-red-600"
                  : "border-gray-200 focus:border-blue-500"
              } focus:outline-none`}
              placeholder="Enter patient name"
              disabled={isSubmitting}
            />
            {errors.patientName && (
              <p className="text-red-600 text-sm mt-1">{errors.patientName}</p>
            )}
          </div>

          {/* Phone Number */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Phone Number
            </label>
            <input
              type="tel"
              name="patientPhone"
              value={formData.patientPhone}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 rounded-lg border-2 transition-colors ${
                errors.patientPhone
                  ? "border-red-500 focus:border-red-600"
                  : "border-gray-200 focus:border-blue-500"
              } focus:outline-none`}
              placeholder="Enter phone number"
              disabled={isSubmitting}
            />
            {errors.patientPhone && (
              <p className="text-red-600 text-sm mt-1">{errors.patientPhone}</p>
            )}
          </div>

          {/* Examination Type */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Examination Type
            </label>
            <select
              name="examinationType"
              value={formData.examinationType}
              onChange={handleInputChange}
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:outline-none transition-colors disabled:bg-gray-50"
              disabled={isSubmitting}
            >
              {EXAMINATION_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          {/* Appointment Date */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Appointment Date
            </label>
            <input
              type="date"
              name="appointmentDate"
              value={formData.appointmentDate}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 rounded-lg border-2 transition-colors ${
                errors.appointmentDate
                  ? "border-red-500 focus:border-red-600"
                  : "border-gray-200 focus:border-blue-500"
              } focus:outline-none`}
              disabled={isSubmitting}
            />
            {errors.appointmentDate && (
              <p className="text-red-600 text-sm mt-1">
                {errors.appointmentDate}
              </p>
            )}
          </div>

          {/* Appointment Time */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Appointment Time
            </label>
            <input
              type="time"
              name="appointmentTime"
              value={formData.appointmentTime}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 rounded-lg border-2 transition-colors ${
                errors.appointmentTime
                  ? "border-red-500 focus:border-red-600"
                  : "border-gray-200 focus:border-blue-500"
              } focus:outline-none`}
              disabled={isSubmitting}
            />
            {errors.appointmentTime && (
              <p className="text-red-600 text-sm mt-1">
                {errors.appointmentTime}
              </p>
            )}
          </div>

          {/* Notes */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Notes (Optional)
            </label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleInputChange}
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:outline-none transition-colors resize-none disabled:bg-gray-50"
              placeholder="Add any additional notes or requirements"
              rows={3}
              disabled={isSubmitting}
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-gray-400 disabled:to-gray-400 text-white font-semibold py-3 rounded-lg transition-all duration-200 mt-6 flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"></div>
                Creating...
              </>
            ) : (
              "Save Appointment"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
