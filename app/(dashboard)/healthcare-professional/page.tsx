"use client";

import React, { useState } from "react";
import { Header } from "@/components/layout/Header";
import { MedicalStaffTable } from "@/components/healthcare-professional/MedicalStaffTable";
import { mockMedicalStaff } from "@/lib/data/mock-data";
import { MedicalStaff, MedicalStaffType } from "@/lib/types";
import { X } from "lucide-react";

export default function HealthcareProfessionalPage() {
  const [medicalStaff, setMedicalStaff] =
    useState<MedicalStaff[]>(mockMedicalStaff);
  const [searchQuery, setSearchQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [form, setForm] = useState<MedicalStaff>({
    id: "",
    name: "",
    email: "",
    type: "dokter",
    phone: "",
    address: "",
    specialization: "",
    licenseNumber: "",
  });

  const filteredStaff = medicalStaff.filter(
    (staff) =>
      staff.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      staff.email.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const handleEdit = (id: string) => {
    const staff = medicalStaff.find((s) => s.id === id);
    if (!staff) return;

    setEditingId(id); // EDIT MODE
    setForm(staff); // isi form dari data lama
    setIsOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm("Apakah Anda yakin ingin menghapus data tenaga medis ini?")) {
      setMedicalStaff(medicalStaff.filter((staff) => staff.id !== id));
    }
  };

  const handleAdd = () => {
    setEditingId(null);
    setForm({
      id: "",
      name: "",
      email: "",
      type: "dokter",
      phone: "",
      address: "",
      specialization: "",
      licenseNumber: "",
    });
    setIsOpen(true);
  };

  const handleSave = () => {
    if (editingId) {
      // EDIT
      setMedicalStaff((prev) =>
        prev.map((s) => (s.id === editingId ? { ...form, id: editingId } : s)),
      );
    } else {
      // ADD
      setMedicalStaff((prev) => [
        ...prev,
        { ...form, id: Date.now().toString() },
      ]);
    }

    setIsOpen(false);
  };

  return (
    <>
      <Header
        title="Tenaga Medis"
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />
      <div className="p-5">
        <MedicalStaffTable
          staff={filteredStaff}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onAdd={handleAdd}
        />
      </div>
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="sticky top-0 bg-white border-b border-gray-100 px-8 py-6 rounded-t-2xl">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-semibold text-gray-900">
                    {editingId ? "Edit Tenaga Medis" : "Tambah Tenaga Medis"}
                  </h2>
                  <p className="text-sm text-gray-500 mt-1">
                    {editingId
                      ? "Perbarui informasi tenaga medis"
                      : "Isi formulir untuk menambahkan tenaga medis baru"}
                  </p>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X size={20} className="text-gray-400" />
                </button>
              </div>
            </div>

            {/* Form Content */}
            <div className="px-8 py-6 space-y-6">
              {/* Informasi Dasar Section */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-1 h-5 bg-blue-600 rounded-full"></div>
                  <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
                    Informasi Dasar
                  </h3>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nama Lengkap
                  </label>
                  <input
                    className="w-full border border-gray-200 px-4 py-3 rounded-xl text-gray-800
                       focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                       transition-all duration-200 bg-gray-50 focus:bg-white"
                    placeholder="Masukkan nama lengkap"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      className="w-full border border-gray-200 px-4 py-3 rounded-xl text-gray-800
                         focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                         transition-all duration-200 bg-gray-50 focus:bg-white"
                      placeholder="email@domain.com"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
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
                      value={form.phone}
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                      }
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Alamat
                  </label>
                  <input
                    className="w-full border border-gray-200 px-4 py-3 rounded-xl text-gray-800
                       focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                       transition-all duration-200 bg-gray-50 focus:bg-white"
                    placeholder="Alamat lengkap"
                    value={form.address}
                    onChange={(e) =>
                      setForm({ ...form, address: e.target.value })
                    }
                  />
                </div>
              </div>

              {/* Informasi Profesional Section */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-1 h-5 bg-blue-600 rounded-full"></div>
                  <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
                    Informasi Profesional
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
                      value={form.type}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          type: e.target.value as MedicalStaffType,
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
                      Nomor STR
                    </label>
                    <input
                      className="w-full border border-gray-200 px-4 py-3 rounded-xl text-gray-800
                         focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                         transition-all duration-200 bg-gray-50 focus:bg-white"
                      placeholder="STR-XXXXXX"
                      value={form.licenseNumber}
                      onChange={(e) =>
                        setForm({ ...form, licenseNumber: e.target.value })
                      }
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Spesialisasi
                    <span className="text-gray-400 font-normal ml-1">
                      (Opsional)
                    </span>
                  </label>
                  <input
                    className="w-full border border-gray-200 px-4 py-3 rounded-xl text-gray-800
                       focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                       transition-all duration-200 bg-gray-50 focus:bg-white"
                    placeholder="Contoh: Spesialis Jantung, Perawat ICU, dll"
                    value={form.specialization}
                    onChange={(e) =>
                      setForm({ ...form, specialization: e.target.value })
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
                  onClick={() => setIsOpen(false)}
                >
                  Cancel
                </button>
                <button
                  className="px-6 py-3 bg-blue-600 text-white rounded-xl font-medium
                     hover:bg-blue-700 active:scale-95 transition-all duration-200
                     shadow-sm hover:shadow-md"
                  onClick={handleSave}
                >
                  {editingId ? "Update" : "Save"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
