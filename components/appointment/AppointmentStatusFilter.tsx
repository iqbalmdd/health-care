import React from 'react';
import { Clock, Calendar, CheckCircle } from 'lucide-react';
import { AppointmentStatus } from '@/lib/types';

interface AppointmentStats {
  need_approval: number;
  scheduled: number;
  finished: number;
}

interface AppointmentStatusFilterProps {
  activeStatus: AppointmentStatus;
  stats: AppointmentStats;
  onStatusChange: (status: AppointmentStatus) => void;
}

export const AppointmentStatusFilter: React.FC<AppointmentStatusFilterProps> = ({
  activeStatus,
  stats,
  onStatusChange
}) => {
  return (
  <div className="grid grid-cols-3 gap-4">
    <button
      onClick={() => onStatusChange('need_approval')}
      className={`group relative overflow-hidden py-4 px-5 rounded-xl transition-all duration-200 ${
        activeStatus === 'need_approval'
          ? 'bg-gradient-to-br from-yellow-50 to-orange-50 border-2 border-yellow-400 shadow-md'
          : 'bg-gray-50 border-2 border-gray-200 hover:border-yellow-300 hover:shadow-sm'
      }`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <div className={`w-2 h-2 rounded-full ${
              activeStatus === 'need_approval' ? 'bg-yellow-500 animate-pulse' : 'bg-gray-400'
            }`}></div>
            <span className={`text-sm font-semibold ${
              activeStatus === 'need_approval' ? 'text-yellow-900' : 'text-gray-600'
            }`}>
              Perlu Persetujuan
            </span>
          </div>
          <div className={`text-3xl font-bold ${
            activeStatus === 'need_approval' ? 'text-yellow-900' : 'text-gray-900'
          }`}>
            {stats.need_approval}
          </div>
        </div>
        <div className={`p-2.5 rounded-lg ${
          activeStatus === 'need_approval' ? 'bg-yellow-100' : 'bg-gray-100 group-hover:bg-yellow-50'
        }`}>
          <Clock className={`${
            activeStatus === 'need_approval' ? 'text-yellow-600' : 'text-gray-400 group-hover:text-yellow-500'
          }`} size={22} strokeWidth={2.5} />
        </div>
      </div>
      <p className={`text-xs text-center ${
        activeStatus === 'need_approval' ? 'text-yellow-700' : 'text-gray-500'
      }`}>
        Menunggu konfirmasi
      </p>
    </button>

    <button
      onClick={() => onStatusChange('scheduled')}
      className={`group relative overflow-hidden py-4 px-5 rounded-xl transition-all duration-200 ${
        activeStatus === 'scheduled'
          ? 'bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-400 shadow-md'
          : 'bg-gray-50 border-2 border-gray-200 hover:border-blue-300 hover:shadow-sm'
      }`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <div className={`w-2 h-2 rounded-full ${
              activeStatus === 'scheduled' ? 'bg-blue-500 animate-pulse' : 'bg-gray-400'
            }`}></div>
            <span className={`text-sm font-semibold ${
              activeStatus === 'scheduled' ? 'text-blue-900' : 'text-gray-600'
            }`}>
              Terjadwal
            </span>
          </div>
          <div className={`text-3xl font-bold ${
            activeStatus === 'scheduled' ? 'text-blue-900' : 'text-gray-900'
          }`}>
            {stats.scheduled}
          </div>
        </div>
        <div className={`p-2.5 rounded-lg ${
          activeStatus === 'scheduled' ? 'bg-blue-100' : 'bg-gray-100 group-hover:bg-blue-50'
        }`}>
          <Calendar className={`${
            activeStatus === 'scheduled' ? 'text-blue-600' : 'text-gray-400 group-hover:text-blue-500'
          }`} size={22} strokeWidth={2.5} />
        </div>
      </div>
      <p className={`text-xs text-center ${
        activeStatus === 'scheduled' ? 'text-blue-700' : 'text-gray-500'
      }`}>
        Appointment aktif
      </p>
    </button>

    <button
      onClick={() => onStatusChange('finished')}
      className={`group relative overflow-hidden py-4 px-5 rounded-xl transition-all duration-200 ${
        activeStatus === 'finished'
          ? 'bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-400 shadow-md'
          : 'bg-gray-50 border-2 border-gray-200 hover:border-green-300 hover:shadow-sm'
      }`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <div className={`w-2 h-2 rounded-full ${
              activeStatus === 'finished' ? 'bg-green-500' : 'bg-gray-400'
            }`}></div>
            <span className={`text-sm font-semibold ${
              activeStatus === 'finished' ? 'text-green-900' : 'text-gray-600'
            }`}>
              Selesai
            </span>
          </div>
          <div className={`text-3xl font-bold ${
            activeStatus === 'finished' ? 'text-green-900' : 'text-gray-900'
          }`}>
            {stats.finished}
          </div>
        </div>
        <div className={`p-2.5 rounded-lg ${
          activeStatus === 'finished' ? 'bg-green-100' : 'bg-gray-100 group-hover:bg-green-50'
        }`}>
          <CheckCircle className={`${
            activeStatus === 'finished' ? 'text-green-600' : 'text-gray-400 group-hover:text-green-500'
          }`} size={22} strokeWidth={2.5} />
        </div>
      </div>
      <p className={`text-xs text-center ${
        activeStatus === 'finished' ? 'text-green-700' : 'text-gray-500'
      }`}>
        Sudah dilayani
      </p>
    </button>
  </div>
);
};