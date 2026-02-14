'use client';

import React, { useState } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { mockAppointments } from '@/lib/data/mock-data';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [activeMenu, setActiveMenu] = useState<
    'healthcare-professional' | 'appointment'
  >('healthcare-professional');

  const pendingAppointments = mockAppointments.filter(
    (apt) => apt.status === 'need_approval'
  ).length;

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar
        activeMenu={activeMenu}
        onMenuChange={setActiveMenu}
        pendingAppointments={pendingAppointments}
      />
      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  );
}
