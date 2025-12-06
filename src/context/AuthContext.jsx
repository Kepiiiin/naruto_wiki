import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../supabaseClient'; // Pastikan path ini sesuai dengan lokasi file client kamu

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1. Cek session saat pertama kali aplikasi dimuat
    const getSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    };

    getSession();

    // 2. Pasang listener untuk memantau perubahan auth (Login, Logout, Token Refresh)
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    });

    // Cleanup subscription saat component di-unmount
    return () => {
      subscription.unsubscribe();
    };
  }, []);

  // --- Fungsi Helper untuk dipanggil di Login/Register Page ---

  // Register dengan Email, Password & Metadata (Nama Lengkap)
  const signUp = (email, password, fullName) => {
    return supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName, // Menyimpan nama user di metadata supabase
        },
      },
    });
  };

  // Login
  const signIn = (email, password) => {
    return supabase.auth.signInWithPassword({ email, password });
  };

  // Logout
  const signOut = () => {
    return supabase.auth.signOut();
  };

  // Nilai yang akan disebar ke seluruh aplikasi
  const value = {
    session,
    user,
    signUp,
    signIn,
    signOut,
  };

  return (
    <AuthContext.Provider value={value}>
      {/* Render children hanya jika loading selesai agar tidak flicker ke halaman login */}
      {!loading && children} 
    </AuthContext.Provider>
  );
};

// Custom Hook agar lebih mudah dipanggil
export const useAuth = () => {
  return useContext(AuthContext);
};