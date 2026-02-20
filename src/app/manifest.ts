import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'BankTalabat - طلبات البنك',
    short_name: 'BankTalabat',
    description: 'نظام تدوير وتوصيل الطعام الذكي لموظفي البنك',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#1E40AF',
    icons: [
      {
        src: '/icons/android-chrome-192x192.png', // تم التحديث للملف عالي الدقة
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icons/android-chrome-512x512.png', // تم التحديث للملف الأكبر والأوضح
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable', // لضمان ظهور الشعار بشكل صحيح داخل دوائر أو مربعات الأندرويد
      },
      {
        src: '/icons/apple-touch-icon.png', // إضافة الأيقونة المخصصة للآيفون
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  };
}