// app/layout.tsx (SERVER COMPONENT)
import './globals.css';
import React from 'react';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="bg-gray-50">
        {children}
      </body>
    </html>
  );
}
