"use client";

import React, { useState } from "react";
import { Header } from "@/components/layout/Header";
import { AppointmentStatusFilter } from "@/components/appointment/AppointmentStatusFilter";
import { AppointmentList } from "@/components/appointment/AppointmentList";
import { mockAppointments, mockMedicalStaff } from "@/lib/data/mock-data";
import { Appointment, AppointmentStatus, MedicalStaffType } from "@/lib/types";
import { Calendar, Plus, X } from "lucide-react";

export default function AppointmentPage() {
  const [appointments, setAppointments] =
    useState<Appointment[]>(mockAppointments);
  const [appointmentFilter, setAppointmentFilter] =
    useState<AppointmentStatus>("need_approval");
  const [searchQuery, setSearchQuery] = useState("");
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const [newAppointment, setNewAppointment] = useState({
    patientName: "",
    patientEmail: "",
    patientPhone: "",
    medicalStaffId: "",
    medicalStaffName: "",
    medicalStaffType: "dokter" as MedicalStaffType,
    appointmentDate: "",
    appointmentTime: "",
    service: "",
    notes: "",
  });

  const handleCreateAppointment = () => {
    if (
      !newAppointment.patientName ||
      !newAppointment.medicalStaffName ||
      !newAppointment.appointmentDate ||
      !newAppointment.appointmentTime
    ) {
      alert("Mohon lengkapi data wajib");
      return;
    }

    const newData: Appointment = {
      id: Date.now().toString(),
      patientName: newAppointment.patientName,
      patientEmail: newAppointment.patientEmail || "-",
      patientPhone: newAppointment.patientPhone || "-",
      medicalStaffId: newAppointment.medicalStaffId || "1",
      medicalStaffName: newAppointment.medicalStaffName,
      medicalStaffType: newAppointment.medicalStaffType,
      appointmentDate: newAppointment.appointmentDate,
      appointmentTime: newAppointment.appointmentTime,
      service: newAppointment.service || "General Checkup",
      status: "need_approval",
      notes: newAppointment.notes,
      createdAt: new Date().toISOString(),
    };

    setAppointments((prev) => [newData, ...prev]);

    setIsCreateOpen(false);
    setNewAppointment({
      patientName: "",
      patientEmail: "",
      patientPhone: "",
      medicalStaffId: "",
      medicalStaffName: "",
      medicalStaffType: "dokter",
      appointmentDate: "",
      appointmentTime: "",
      service: "",
      notes: "",
    });
  };

  const filteredAppointments = appointments.filter(
    (apt) =>
      apt.status === appointmentFilter &&
      (apt.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        apt.medicalStaffName.toLowerCase().includes(searchQuery.toLowerCase())),
  );

  const appointmentStats = {
    need_approval: appointments.filter((a) => a.status === "need_approval")
      .length,
    scheduled: appointments.filter((a) => a.status === "scheduled").length,
    finished: appointments.filter((a) => a.status === "finished").length,
  };

  const filteredMedicalStaff = mockMedicalStaff.filter(
    (staff) => staff.type === newAppointment.medicalStaffType,
  );

  const handleApprove = (id: string) => {
    setAppointments(
      appointments.map((apt) =>
        apt.id === id
          ? { ...apt, status: "scheduled" as AppointmentStatus }
          : apt,
      ),
    );
  };

  const handleReject = (id: string) => {
    if (confirm("Apakah Anda yakin ingin menolak appointment ini?")) {
      setAppointments(appointments.filter((apt) => apt.id !== id));
    }
  };

  const handleEdit = (id: string) => {
    console.log("Edit appointment:", id);
    // Implement edit logic
  };

  const handleViewDetail = (id: string) => {
    console.log("View appointment detail:", id);
    // Implement view detail logic
  };

  return (
    <>
      <Header
        title="Appointment"
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />
      <div className="p-5">
          {/* Action Bar - Status Filter + Create Button */}
          <div className="mb-8 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                  <Calendar className="text-blue-600" size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    Manage Appointments
                  </h3>
                  <p className="text-sm text-gray-500">
                    Kelola dan pantau semua janji temu
                  </p>
                </div>
              </div>
              <button
                className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 
                     active:scale-95 transition-all duration-200 flex items-center gap-2 
                     font-medium shadow-sm hover:shadow-md"
                onClick={() => setIsCreateOpen(true)}
              >
                <Plus size={20} strokeWidth={2.5} />
                Create Appointment
              </button>
            </div>

            {/* Status Filter */}
            <AppointmentStatusFilter
              activeStatus={appointmentFilter}
              onStatusChange={setAppointmentFilter}
              stats={appointmentStats}
            />
          </div>

          {isCreateOpen && (
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
              <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto">
                {/* Header */}
                <div className="sticky top-0 bg-white border-b border-gray-100 px-8 py-6 rounded-t-2xl">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-semibold text-gray-900">
                        Create Appointment
                      </h2>
                      <p className="text-sm text-gray-500 mt-1">
                        Isi formulir untuk membuat janji temu baru
                      </p>
                    </div>
                    <button
                      onClick={() => setIsCreateOpen(false)}
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      <X size={20} className="text-gray-400" />
                    </button>
                  </div>
                </div>

                {/* Form Content */}
                <div className="px-8 py-6 space-y-6">
                  {/* Patient Information Section */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-1 h-5 bg-blue-600 rounded-full"></div>
                      <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
                        Informasi Pasien
                      </h3>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Nama Pasien
                        </label>
                        <input
                          className="w-full border border-gray-200 px-4 py-3 rounded-xl text-gray-800
                           focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                           transition-all duration-200 bg-gray-50 focus:bg-white"
                          placeholder="Masukkan nama lengkap pasien"
                          value={newAppointment.patientName}
                          onChange={(e) =>
                            setNewAppointment({
                              ...newAppointment,
                              patientName: e.target.value,
                            })
                          }
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Email Pasien
                          </label>
                          <input
                            type="email"
                            className="w-full border border-gray-200 px-4 py-3 rounded-xl text-gray-800
                             focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                             transition-all duration-200 bg-gray-50 focus:bg-white"
                            placeholder="email@example.com"
                            value={newAppointment.patientEmail}
                            onChange={(e) =>
                              setNewAppointment({
                                ...newAppointment,
                                patientEmail: e.target.value,
                              })
                            }
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            No. Telepon
                          </label>
                          <input
                            type="tel"
                            className="w-full border border-gray-200 px-4 py-3 rounded-xl text-gray-800
                             focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                             transition-all duration-200 bg-gray-50 focus:bg-white"
                            placeholder="08XX-XXXX-XXXX"
                            value={newAppointment.patientPhone}
                            onChange={(e) =>
                              setNewAppointment({
                                ...newAppointment,
                                patientPhone: e.target.value,
                              })
                            }
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Medical Staff Section */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-1 h-5 bg-blue-600 rounded-full"></div>
                      <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
                        Tenaga Medis
                      </h3>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Tipe Tenaga Medis
                        </label>
                        <select
                          className="w-full border border-gray-200 px-4 py-3 rounded-xl text-gray-800
                           focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                           transition-all duration-200 bg-gray-50 focus:bg-white cursor-pointer"
                          value={newAppointment.medicalStaffType}
                          onChange={(e) =>
                            setNewAppointment({
                              ...newAppointment,
                              medicalStaffType: e.target
                                .value as MedicalStaffType,
                              medicalStaffId: "",
                              medicalStaffName: "",
                            })
                          }
                        >
                          <option value="dokter">Dokter</option>
                          <option value="perawat">Perawat</option>
                          <option value="fisioterapis">Fisioterapis</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Pilih Tenaga Medis
                        </label>
                        <select
                          className="w-full border border-gray-200 px-4 py-3 rounded-xl text-gray-800
                           focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                           transition-all duration-200 bg-gray-50 focus:bg-white cursor-pointer"
                          value={newAppointment.medicalStaffId}
                          onChange={(e) => {
                            const selected = filteredMedicalStaff.find(
                              (s) => s.id === e.target.value,
                            );

                            if (!selected) return;

                            setNewAppointment({
                              ...newAppointment,
                              medicalStaffId: selected.id,
                              medicalStaffName: selected.name,
                            });
                          }}
                        >
                          <option value="">Pilih Tenaga Medis</option>
                          {filteredMedicalStaff.map((staff) => (
                            <option key={staff.id} value={staff.id}>
                              {staff.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Appointment Details Section */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-1 h-5 bg-blue-600 rounded-full"></div>
                      <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
                        Detail Appointment
                      </h3>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Tanggal
                        </label>
                        <input
                          type="date"
                          className="w-full border border-gray-200 px-4 py-3 rounded-xl text-gray-800
                           focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                           transition-all duration-200 bg-gray-50 focus:bg-white"
                          value={newAppointment.appointmentDate}
                          onChange={(e) =>
                            setNewAppointment({
                              ...newAppointment,
                              appointmentDate: e.target.value,
                            })
                          }
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Waktu
                        </label>
                        <input
                          type="time"
                          className="w-full border border-gray-200 px-4 py-3 rounded-xl text-gray-800
                           focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                           transition-all duration-200 bg-gray-50 focus:bg-white"
                          value={newAppointment.appointmentTime}
                          onChange={(e) =>
                            setNewAppointment({
                              ...newAppointment,
                              appointmentTime: e.target.value,
                            })
                          }
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Layanan
                      </label>
                      <input
                        className="w-full border border-gray-200 px-4 py-3 rounded-xl text-gray-800
                         focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                         transition-all duration-200 bg-gray-50 focus:bg-white"
                        placeholder="Contoh: Konsultasi Umum, Pemeriksaan, dll"
                        value={newAppointment.service}
                        onChange={(e) =>
                          setNewAppointment({
                            ...newAppointment,
                            service: e.target.value,
                          })
                        }
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Catatan
                        <span className="text-gray-400 font-normal ml-1">
                          (Opsional)
                        </span>
                      </label>
                      <textarea
                        rows={4}
                        className="w-full border border-gray-200 px-4 py-3 rounded-xl text-gray-800
                         focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                         transition-all duration-200 bg-gray-50 focus:bg-white resize-none"
                        placeholder="Tambahkan catatan atau informasi tambahan..."
                        value={newAppointment.notes}
                        onChange={(e) =>
                          setNewAppointment({
                            ...newAppointment,
                            notes: e.target.value,
                          })
                        }
                      />
                    </div>
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="sticky bottom-0 bg-gray-50 border-t border-gray-100 px-8 py-6 rounded-b-2xl">
                  <div className="flex justify-end gap-3">
                    <button
                      className="px-6 py-3 border border-gray-200 rounded-xl font-medium text-gray-700
                       hover:bg-gray-100 active:scale-95 transition-all duration-200"
                      onClick={() => setIsCreateOpen(false)}
                    >
                      Cancel
                    </button>
                    <button
                      className="px-6 py-3 bg-blue-600 text-white rounded-xl font-medium
                       hover:bg-blue-700 active:scale-95 transition-all duration-200
                       shadow-sm hover:shadow-md"
                      onClick={handleCreateAppointment}
                    >
                      Save Appointment
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          <AppointmentList
            appointments={filteredAppointments}
            currentStatus={appointmentFilter}
            onApprove={handleApprove}
            onReject={handleReject}
            onEdit={handleEdit}
            onViewDetail={handleViewDetail}
          />
      </div>
    </>
  );
}
