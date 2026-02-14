import { MedicalStaff, Appointment } from '@/lib/types';

export const mockMedicalStaff: MedicalStaff[] = [
  {
    id: '1',
    name: 'Dr. Ahmad Suryanto, Sp.PD',
    type: 'dokter',
    email: 'ahmad.suryanto@health.com',
    phone: '081234567890',
    address: 'Jl. Sehat No. 123, Jakarta',
    specialization: 'Penyakit Dalam',
    licenseNumber: 'STR-DOK-12345'
  },
  {
    id: '2',
    name: 'Siti Nurhaliza, S.Kep',
    type: 'perawat',
    email: 'siti.nur@health.com',
    phone: '081234567891',
    address: 'Jl. Caring No. 45, Jakarta',
    licenseNumber: 'STR-PER-67890'
  },
  {
    id: '3',
    name: 'Budi Santoso, S.Ft',
    type: 'fisioterapis',
    email: 'budi.santoso@health.com',
    phone: '081234567892',
    address: 'Jl. Fisio No. 78, Jakarta',
    specialization: 'Sports Injury',
    licenseNumber: 'STR-FIS-11223'
  },
  {
    id: '4',
    name: 'Dr. Maya Sari, Sp.A',
    type: 'dokter',
    email: 'maya.sari@health.com',
    phone: '081234567893',
    address: 'Jl. Anak Sehat No. 56, Jakarta',
    specialization: 'Anak',
    licenseNumber: 'STR-DOK-67891'
  }
];

export const mockAppointments: Appointment[] = [
  {
    id: '1',
    patientName: 'Rini Kusuma',
    patientEmail: 'rini.k@email.com',
    patientPhone: '081298765432',
    medicalStaffId: '1',
    medicalStaffName: 'Dr. Ahmad Suryanto, Sp.PD',
    medicalStaffType: 'dokter',
    appointmentDate: '2026-01-28',
    appointmentTime: '10:00',
    service: 'Konsultasi Umum',
    status: 'need_approval',
    notes: 'Keluhan sakit kepala berkepanjangan',
    createdAt: '2026-01-26T08:30:00'
  },
  {
    id: '2',
    patientName: 'Andi Wijaya',
    patientEmail: 'andi.w@email.com',
    patientPhone: '081287654321',
    medicalStaffId: '3',
    medicalStaffName: 'Budi Santoso, S.Ft',
    medicalStaffType: 'fisioterapis',
    appointmentDate: '2026-01-30',
    appointmentTime: '14:00',
    service: 'Terapi Cedera Lutut',
    status: 'scheduled',
    createdAt: '2026-01-25T14:20:00'
  },
  {
    id: '3',
    patientName: 'Dewi Lestari',
    patientEmail: 'dewi.l@email.com',
    patientPhone: '081276543210',
    medicalStaffId: '2',
    medicalStaffName: 'Siti Nurhaliza, S.Kep',
    medicalStaffType: 'perawat',
    appointmentDate: '2026-01-25',
    appointmentTime: '09:00',
    service: 'Perawatan Luka',
    status: 'finished',
    createdAt: '2026-01-24T10:15:00'
  },
  {
    id: '4',
    patientName: 'Joko Santoso',
    patientEmail: 'joko.s@email.com',
    patientPhone: '081265432109',
    medicalStaffId: '1',
    medicalStaffName: 'Dr. Ahmad Suryanto, Sp.PD',
    medicalStaffType: 'dokter',
    appointmentDate: '2026-01-29',
    appointmentTime: '11:00',
    service: 'Konsultasi Diabetes',
    status: 'need_approval',
    notes: 'Kontrol rutin diabetes',
    createdAt: '2026-01-26T09:15:00'
  }
];