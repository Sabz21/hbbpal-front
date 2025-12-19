'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
  const router = useRouter();

  useEffect(() => {
    const role = localStorage.getItem('role');
    if (role !== 'admin') router.push('/');
  }, [router]);

  return (
    <>
      <h1 style={{ color: '#111827', fontSize: 28, fontWeight: 700, margin: 0 }}>
        Dashboard
      </h1>
      <p style={{ color: '#4b5563', marginTop: 6 }}>
        Admin overview (KPIs, activity, management shortcuts).
      </p>
    </>
  );
}
