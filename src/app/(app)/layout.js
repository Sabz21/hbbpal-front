'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';

export default function AppLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();

  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  // 🔐 Auth guard
  useEffect(() => {
    const token = localStorage.getItem('token');
    const storedRole = localStorage.getItem('role');

    if (!token) {
      router.replace('/login');
      return;
    }

    setRole(storedRole || 'user');
    setLoading(false);
  }, [router]);

  // 🧭 Navigation (toujours appelée)
  const nav = useMemo(() => {
    const items = [{ href: '/', label: 'Home' }];

    if (role === 'admin') {
      items.push({ href: '/dashboard', label: 'Dashboard' });
    }

    items.push(
      { href: '/offers', label: 'Deals' },
      { href: '/communication', label: 'Communication' }
    );

    return items;
  }, [role]);

  function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    router.replace('/login');
  }

  // ⛔️ Blocage visuel pendant chargement
  if (loading) {
    return <div style={{ padding: 40 }}>Loading…</div>;
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f6f7fb' }}>
      {/* SIDEBAR */}
      <aside
        style={{
          width: 260,
          background: '#0b1220',
          color: 'white',
          padding: 18,
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
        }}
      >
        <Link
          href="/"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            marginBottom: 20,
            textDecoration: 'none',
            color: 'white',
          }}
        >
          <Image src="/logo.svg" alt="JOWZ logo" width={40} height={40} />
          <span style={{ fontWeight: 700, fontSize: 18 }}>JOWZ</span>
        </Link>

        <nav style={{ display: 'grid', gap: 8 }}>
          {nav.map(item => (
            <Link
              key={item.href}
              href={item.href}
              style={{
                padding: '10px 12px',
                borderRadius: 10,
                color: 'white',
                textDecoration: 'none',
                background:
                  pathname === item.href
                    ? 'rgba(255,255,255,0.12)'
                    : 'transparent',
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div style={{ flex: 1 }} />

        <button onClick={logout} style={{ color: 'white' }}>
          Log out
        </button>
      </aside>

      <main style={{ flex: 1, padding: 24 }}>
  <div
    style={{
      background: 'white',
      borderRadius: 16,
      padding: 20,
      minHeight: 'calc(100vh - 48px)',
    }}
  >
    {/* 🔝 TOP BAR — DANS LE CADRE BLANC */}
    <TopBar />

    {/* PAGE CONTENT */}
    {children}
  </div>
</main>
    </div>
  );
}

/* ───────────────────────────── */
/* 🔝 TOP BAR COMPONENT */
/* ───────────────────────────── */

function TopBar() {
    const pathname = usePathname();
    const initials = 'NK';
  
    const isDealsPage = pathname === '/offers';
  
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 16,
        }}
      >
        {/* Left spacer */}
        <div style={{ width: 120 }} />
  
        {/* 🔍 SEARCH — uniquement sur Deals */}
        {isDealsPage ? (
          <input
            type="text"
            placeholder="Search for a deal or a brand..."
            style={{
              width: '55%',
              padding: '12px 16px',
              borderRadius: 12,
              border: '2px solid #22c55e', // 🟢 VERT
              background: '#ecfdf5',       // vert très clair
              fontSize: 14,
              outline: 'none',
            }}
          />
        ) : (
          <div />
        )}
  
        {/* Right icons */}
        <div style={{ display: 'flex', gap: 16 }}>
          <button style={iconButtonStyle} title="Favorites">
            ❤️
          </button>
  
          <button style={iconButtonStyle} title="Cart">
            🛒
          </button>
  
          <div
            title="Profile"
            style={{
              width: 36,
              height: 36,
              borderRadius: '50%',
              background: '#0f172a',
              color: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 14,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            {initials}
          </div>
        </div>
      </div>
    );
  }  

const iconButtonStyle = {
  fontSize: 18,
  background: '#f1f5f9',
  border: '1px solid #e5e7eb',
  borderRadius: 10,
  padding: '8px 10px',
  cursor: 'pointer',
};


