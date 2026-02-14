import React from 'react';
import { Calendar } from 'lucide-react';
import { Appointment, AppointmentStatus } from '@/lib/types';
import { AppointmentCard } from './AppointmentCard';
import { getStatusLabel } from '@/lib/utils/helpers';

interface AppointmentListProps {
  appointments: Appointment[];
  currentStatus: AppointmentStatus;
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
  onEdit: (id: string) => void;
  onViewDetail: (id: string) => void;
}

export const AppointmentList: React.FC<AppointmentListProps> = ({
  appointments,
  currentStatus,
  onApprove,
  onReject,
  onEdit,
  onViewDetail
}) => {
  if (appointments.length === 0) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-16 text-center">
      <div className="max-w-sm mx-auto">
        <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <Calendar className="text-gray-400" size={40} strokeWidth={1.5} />
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          Tidak ada appointment
        </h3>
        <p className="text-gray-500 text-sm leading-relaxed">
          Belum ada appointment dengan status <span className="font-medium text-gray-700">{getStatusLabel(currentStatus).toLowerCase()}</span>
        </p>
      </div>
    </div>
  );
}

return (
  <div className="space-y-3">
    {appointments.map((apt) => (
      <AppointmentCard
        key={apt.id}
        appointment={apt}
        onApprove={onApprove}
        onReject={onReject}
        onEdit={onEdit}
        onViewDetail={onViewDetail}
      />
    ))}
  </div>
);
};
