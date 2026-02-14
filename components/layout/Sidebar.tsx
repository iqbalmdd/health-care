'use client';

import React from 'react';
import { Users, Calendar, Heart, Activity } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface SidebarProps {
  activeMenu: 'healthcare-professional' | 'appointment';
  onMenuChange: (menu: 'healthcare-professional' | 'appointment') => void;
  pendingAppointments: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeMenu,
  onMenuChange,
  // pendingAppointments
}) => {
  const router = useRouter();

  const handleNavigate = (
    menu: 'healthcare-professional' | 'appointment',
    path: string
  ) => {
    onMenuChange(menu);
    router.push(path);
  };

  return (
    <aside className="w-64 bg-white border-r border-gray-200">
      <div className="p-6 border-b border-gray-100">
  <div className="flex items-center gap-3">
    {/* Logo Icon - Medical Cross */}
    <div className="relative w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30">
      <Activity className="text-white z-10" size={22} strokeWidth={2.5} />
      <div className="relative">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-1.5 h-7 bg-white rounded-full"></div>
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-7 h-1.5 bg-white rounded-full"></div>
        </div>
      </div>
    </div>
    
    {/* Brand Text */}
    <div className="flex-1">
      <h1 className="text-xl font-bold text-gray-900">
        Health<span className="text-blue-600">Care</span>
      </h1>
      <div className="flex items-center gap-1.5 mt-0.5">
        <div className="w-1 h-1 bg-blue-500 rounded-full"></div>
        <p className="text-xs text-gray-500 font-medium">Admin Dashboard</p>
      </div>
    </div>
  </div>
</div>

      <nav className="mt-6">
        <button
          onClick={() => handleNavigate('healthcare-professional', '/healthcare-professional')}
          className={`w-full flex items-center gap-3 px-6 py-3 text-left transition-colors ${
            activeMenu === 'healthcare-professional'
              ? 'bg-blue-50 text-blue-700 border-r-4 border-blue-700'
              : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          <Users size={20} />
          <span className="font-medium">Tenaga Medis</span>
        </button>

        <button
          onClick={() => handleNavigate('appointment', '/appointment')}
          className={`w-full flex items-center gap-3 px-6 py-3 text-left transition-colors ${
            activeMenu === 'appointment'
              ? 'bg-blue-50 text-blue-700 border-r-4 border-blue-700'
              : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          <Calendar size={20} />
          <span className="font-medium">Appointment</span>

          {/* {pendingAppointments > 0 && (
            <span className="ml-auto bg-red-500 text-white text-xs rounded-full px-2 py-1">
              {pendingAppointments}
            </span>
          )} */}
        </button>
      </nav>
    </aside>
  );
};
