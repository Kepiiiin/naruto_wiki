// src/components/Layout.jsx
import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar'; // Import Navbar kamu

const Layout = () => {
  return (
    <div>
      {/* 1. Navbar akan selalu ada di sini */}
      <Navbar />

      {/* 2. Outlet adalah tempat gonta-ganti halaman (Login, Dashboard, dll) */}
      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;