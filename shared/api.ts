/**
 * Shared code between client and server
 * Useful to share types between client and server
 * and/or small pure JS functions that can be used on both client and server
 */

/**
 * Example response type for /api/demo
 */
export interface DemoResponse {
  message: string;
}

/**
 * Reservation interface for Radiology appointments
 */
export interface Reservation {
  id: string;
  patientName: string;
  patientPhone: string;
  examinationType: string;
  appointmentDate: string;
  appointmentTime: string;
  status: "scheduled" | "completed" | "cancelled";
  notes?: string;
  createdAt: string;
}

export interface CreateReservationRequest {
  patientName: string;
  patientPhone: string;
  examinationType: string;
  appointmentDate: string;
  appointmentTime: string;
  notes?: string;
}
