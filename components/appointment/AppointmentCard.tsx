import React from 'react';
import { 
  Calendar, 
  CheckCircle, 
  XCircle, 
  Edit, 
  Eye,
  Mail,
  Phone,
  User,
  Stethoscope,
  FileText
} from 'lucide-react';
import { Appointment } from '@/lib/types';
import { getStaffTypeColor, getStaffTypeLabel, formatDate } from '@/lib/utils/helpers';

interface AppointmentCardProps {
  appointment: Appointment;
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
  onEdit: (id: string) => void;
  onViewDetail: (id: string) => void;
}

export const AppointmentCard: React.FC<AppointmentCardProps> = ({
  appointment: apt,
  onApprove,
  onReject,
  onEdit,
  onViewDetail
}) => {
  return (
  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md hover:border-gray-200 transition-all duration-200 overflow-hidden">
    <div className="p-6">
      <div className="flex justify-between items-start gap-6">
        {/* Left Content */}
        <div className="flex-1">
          {/* Header Section */}
          <div className="flex items-start gap-4 mb-5">
            {/* Patient Avatar */}
            <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-sm flex-shrink-0">
              {apt.patientName.charAt(0).toUpperCase()}
            </div>
            
            {/* Patient Info & Badge */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-2">
                <h3 className="text-xl font-semibold text-gray-900 truncate">
                  {apt.patientName}
                </h3>
                <span className={`px-3 py-1 text-xs font-semibold rounded-lg ${getStaffTypeColor(apt.medicalStaffType)} flex-shrink-0`}>
                  {getStaffTypeLabel(apt.medicalStaffType)}
                </span>
              </div>
              
              {/* Quick Contact Info */}
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-1.5">
                  <Mail size={14} className="text-gray-400" />
                  <span className="truncate">{apt.patientEmail}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Phone size={14} className="text-gray-400" />
                  <span>{apt.patientPhone}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Appointment Details Grid */}
          <div className="grid grid-cols-3 gap-4 mb-4">
            <div className="bg-gray-50 rounded-xl p-3.5 border border-gray-100">
              <div className="flex items-center gap-2 mb-1.5">
                <User size={14} className="text-gray-400" />
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Tenaga Medis</p>
              </div>
              <p className="text-sm font-semibold text-gray-900 truncate">{apt.medicalStaffName}</p>
            </div>

            <div className="bg-gray-50 rounded-xl p-3.5 border border-gray-100">
              <div className="flex items-center gap-2 mb-1.5">
                <Stethoscope size={14} className="text-gray-400" />
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Layanan</p>
              </div>
              <p className="text-sm font-semibold text-gray-900 truncate">{apt.service}</p>
            </div>

            <div className="bg-blue-50 rounded-xl p-3.5 border border-blue-100">
              <div className="flex items-center gap-2 mb-1.5">
                <Calendar size={14} className="text-blue-500" />
                <p className="text-xs font-medium text-blue-600 uppercase tracking-wide">Jadwal</p>
              </div>
              <p className="text-sm font-semibold text-gray-900">
                {formatDate(apt.appointmentDate)}
              </p>
              <p className="text-xs text-blue-600 font-medium mt-0.5">
                {apt.appointmentTime}
              </p>
            </div>
          </div>

          {/* Notes Section */}
          {apt.notes && (
            <div className="mt-4 p-4 bg-amber-50 border border-amber-100 rounded-xl">
              <div className="flex items-start gap-2">
                <FileText size={16} className="text-amber-600 mt-0.5 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-amber-900 uppercase tracking-wide mb-1">Catatan</p>
                  <p className="text-sm text-amber-900 leading-relaxed">{apt.notes}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Actions */}
<div className="flex flex-col gap-2">
  {apt.status === 'need_approval' && (
    <>
      <button
        onClick={() => onApprove(apt.id)}
        className="px-4 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 
                 active:scale-95 transition-all duration-200 flex items-center justify-center gap-2 
                 font-medium shadow-sm hover:shadow whitespace-nowrap"
      >
        <CheckCircle size={16} strokeWidth={2} />
        <span className="text-sm">Setujui</span>
      </button>
      <button
        onClick={() => onReject(apt.id)}
        className="px-4 py-2.5 bg-red-600 text-white rounded-lg hover:bg-red-700 
                 active:scale-95 transition-all duration-200 flex items-center justify-center gap-2 
                 font-medium shadow-sm hover:shadow whitespace-nowrap"
      >
        <XCircle size={16} strokeWidth={2} />
        <span className="text-sm">Tolak</span>
      </button>
    </>
  )}
  {apt.status === 'scheduled' && (
    <button 
      onClick={() => onEdit(apt.id)}
      className="px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 
               active:scale-95 transition-all duration-200 flex items-center justify-center gap-2 
               font-medium shadow-sm hover:shadow whitespace-nowrap"
    >
      <Edit size={16} strokeWidth={2} />
      <span className="text-sm">Edit</span>
    </button>
  )}
  {apt.status === 'finished' && (
    <button 
      onClick={() => onViewDetail(apt.id)}
      className="px-4 py-2.5 bg-gray-600 text-white rounded-lg hover:bg-gray-700 
               active:scale-95 transition-all duration-200 flex items-center justify-center gap-2 
               font-medium shadow-sm hover:shadow whitespace-nowrap"
    >
      <Eye size={16} strokeWidth={2} />
      <span className="text-sm">Detail</span>
    </button>
  )}
</div>
      </div>
    </div>
  </div>
);
};