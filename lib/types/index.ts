export type MedicalStaffType = 'dokter' | 'perawat' | 'fisioterapis';
export type AppointmentStatus = 'need_approval' | 'scheduled' | 'finished';

export interface MedicalStaff {
  id: string;
  name: string;
  type: MedicalStaffType;
  email: string;
  phone: string;
  address: string;
  specialization?: string;
  licenseNumber: string;
}

export interface Appointment {
  id: string;
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  medicalStaffId: string;
  medicalStaffName: string;
  medicalStaffType: MedicalStaffType;
  appointmentDate: string;
  appointmentTime: string;
  service: string;
  status: AppointmentStatus;
  notes?: string;
  createdAt: string;
}