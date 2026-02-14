import React from 'react';
import { Search } from 'lucide-react';

interface HeaderProps {
  title: string;
  searchQuery?: string;
  onSearchChange?: (query: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  title,
  searchQuery,
  onSearchChange
}) => {
  return (
  <header className="bg-white border-b border-gray-100 px-8 py-6">
    <div className="flex items-center justify-between">
      <div>
        <h2 className="text-3xl font-semibold text-gray-900 tracking-tight">{title}</h2>
        <p className="text-sm text-gray-500 mt-1">Kelola data tenaga medis Anda</p>
      </div>
      {searchQuery !== undefined && onSearchChange && (
        <div className="relative">
          <Search
            className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
            size={20}
          />
          <input
            type="text"
            placeholder="Cari tenaga medis..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-12 pr-6 py-3 w-80 border border-gray-200 rounded-xl
                       bg-gray-50 focus:bg-white
                       focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                       transition-all duration-200 text-sm"
          />
        </div>
      )}
    </div>
  </header>
);
};
