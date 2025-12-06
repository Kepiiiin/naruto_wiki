// src/pages/Dashboard.jsx
import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const { user, signOut } = useAuth(); // Ambil data user & fungsi logout
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut();
      navigate('/login'); // Kembalikan ke halaman login setelah logout
    } catch (error) {
      console.error("Error logging out:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6">
      <div className="bg-white p-8 rounded-2xl shadow-xl text-center w-full max-w-md">
        
        {/* Icon Checklist Sukses */}
        <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-6">
          <svg className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <h1 className="text-3xl font-bold text-slate-800 mb-2">
          Selamat Datang!
        </h1>
        
        {/* Pesan yang diminta */}
        <p className="text-xl text-green-600 font-semibold mb-6">
          Anda berhasil login.
        </p>

        {/* Menampilkan email user yang sedang login (Opsional) */}
        <div className="bg-slate-50 p-4 rounded-lg mb-8 border border-slate-200">
            <p className="text-sm text-slate-500 mb-1">Login sebagai:</p>
            <p className="text-slate-800 font-medium break-all">{user?.email}</p>
        </div>

        <button 
          onClick={handleLogout}
          className="w-full bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 rounded-xl transition-colors"
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Dashboard;