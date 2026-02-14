import { MedicalStaffType, AppointmentStatus } from '@/lib/types';

export const getStaffTypeColor = (type: MedicalStaffType): string => {
  const colors = {
    dokter: 'bg-blue-100 text-blue-800',
    perawat: 'bg-green-100 text-green-800',
    fisioterapis: 'bg-purple-100 text-purple-800'
  };
  return colors[type];
};

export const getStaffTypeLabel = (type: MedicalStaffType): string => {
  const labels = {
    dokter: 'Dokter',
    perawat: 'Perawat',
    fisioterapis: 'Fisioterapis'
  };
  return labels[type];
};

export const getStatusLabel = (status: AppointmentStatus): string => {
  const labels = {
    need_approval: 'Perlu Persetujuan',
    scheduled: 'Terjadwal',
    finished: 'Selesai'
  };
  return labels[status];
};

export const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString('id-ID', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });
};

