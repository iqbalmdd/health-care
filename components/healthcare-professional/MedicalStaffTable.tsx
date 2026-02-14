import React from 'react';
import { Edit, Trash2, Plus } from 'lucide-react';
import { MedicalStaff } from '@/lib/types';
import { getStaffTypeColor, getStaffTypeLabel } from '@/lib/utils/helpers';

interface MedicalStaffTableProps {
  staff: MedicalStaff[];
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onAdd: () => void;
}

export const MedicalStaffTable: React.FC<MedicalStaffTableProps> = ({ 
  staff, 
  onEdit, 
  onDelete,
  onAdd 
}) => {
  return (
  <div className="">
    {/* Action Bar */}
    <div className="mb-8 flex justify-between items-center">
      <button 
        onClick={onAdd}
        className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 
                   active:scale-95 transition-all duration-200 flex items-center gap-2 
                   font-medium shadow-sm hover:shadow-md"
      >
        <Plus size={20} strokeWidth={2.5} />
        Tambah Tenaga Medis
      </button>
      <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-lg border border-gray-100">
        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
        <p className="text-sm text-gray-600 font-medium">
          Total: <span className="text-gray-900">{staff.length}</span> tenaga medis
        </p>
      </div>
    </div>

    {/* Table Card */}
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gradient-to-r from-gray-50 to-gray-50/50">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Nama
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Tipe
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Email
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                No. HP
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Alamat
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                No. STR
              </th>
              <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-50">
            {staff.map((item) => (
              <tr 
                key={item.id} 
                className="hover:bg-gray-50/50 transition-colors duration-150"
              >
                <td className="px-6 py-5 whitespace-nowrap">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 
                                    rounded-xl flex items-center justify-center text-white 
                                    font-semibold text-sm shadow-sm">
                      {item.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-gray-900">{item.name}</div>
                      {item.specialization && (
                        <div className="text-xs text-gray-500 mt-0.5">{item.specialization}</div>
                      )}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5 whitespace-nowrap">
                  <span className={`px-3 py-1.5 inline-flex text-xs font-medium rounded-lg ${getStaffTypeColor(item.type)}`}>
                    {getStaffTypeLabel(item.type)}
                  </span>
                </td>
                <td className="px-6 py-5 whitespace-nowrap">
                  <div className="text-sm text-gray-700">{item.email}</div>
                </td>
                <td className="px-6 py-5 whitespace-nowrap">
                  <div className="text-sm text-gray-700">{item.phone}</div>
                </td>
                <td className="px-6 py-5">
                  <div className="text-sm text-gray-700 max-w-xs truncate" title={item.address}>
                    {item.address}
                  </div>
                </td>
                <td className="px-6 py-5 whitespace-nowrap">
                  <div className="text-sm text-gray-500 font-mono">{item.licenseNumber}</div>
                </td>
                <td className="px-6 py-5 whitespace-nowrap">
                  <div className="flex items-center justify-center gap-2">
                    <button 
                      onClick={() => onEdit(item.id)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg 
                                 transition-all duration-200 active:scale-95"
                      title="Edit"
                    >
                      <Edit size={18} strokeWidth={2} />
                    </button>
                    <button 
                      onClick={() => onDelete(item.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg 
                                 transition-all duration-200 active:scale-95"
                      title="Hapus"
                    >
                      <Trash2 size={18} strokeWidth={2} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);
};