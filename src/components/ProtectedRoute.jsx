import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { isSupabaseConfigured } from '../lib/supabase';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (!isSupabaseConfigured) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-secondary text-white px-4 text-center">
        <div>
          <h1 className="text-2xl font-bold mb-3">لوحة التحكم غير مفعّلة بعد</h1>
          <p className="text-white/60 max-w-md">
            لازم تضبط إعدادات Supabase في ملف .env أولاً (شوف .env.example).
          </p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-secondary text-white">
        جاري التحميل...
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
