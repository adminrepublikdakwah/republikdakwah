"use client";
import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter, usePathname } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.push('/admin');
      } else {
        setUser(user);
      }
      setLoading(false);
    };
    checkUser();
  }, [router]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/admin');
  };

  if (loading) return <div style={{ minHeight: '100vh', backgroundColor: '#050a14', color: 'white', padding: '20px' }}>Loading...</div>;

  const navItems = [
    { name: 'Dashboard', href: '/admin/dashboard' },
    { name: 'Jadwal Majlis', href: '/admin/dashboard/schedules' },
    { name: 'Media & YouTube', href: '/admin/dashboard/media' },
    { name: 'Galeri Foto', href: '/admin/dashboard/gallery' },
    { name: '← Lihat Website', href: '/' },
  ];

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#050a14', color: 'white', display: 'flex' }}>
      {/* Sidebar */}
      <aside style={{ width: '260px', borderRight: '1px solid var(--glass-border)', padding: '30px', backgroundColor: 'var(--primary-bg)', position: 'fixed', height: '100vh' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '40px' }}>
          <div style={{ width: '32px', height: '32px', borderRadius: '50%', overflow: 'hidden' }}>
            <Image src="/logo_asli.jpg" alt="Logo" width={32} height={32} />
          </div>
          <span style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--accent-gold)' }}>ADMIN PANEL</span>
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link 
                key={item.href} 
                href={item.href} 
                style={{ 
                  padding: '12px', 
                  borderRadius: '8px', 
                  backgroundColor: isActive ? 'var(--secondary-bg)' : 'transparent', 
                  color: isActive ? 'var(--accent-gold)' : 'var(--text-muted)',
                  transition: 'all 0.2s'
                }}
              >
                {item.name}
              </Link>
            );
          })}
          <div style={{ marginTop: '40px', paddingTop: '20px', borderTop: '1px solid var(--glass-border)' }}>
            <button onClick={handleLogout} style={{ background: 'none', border: 'none', color: '#e74c3c', cursor: 'pointer', padding: '12px', width: '100%', textAlign: 'left' }}>
              Logout
            </button>
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, padding: '40px', marginLeft: '260px' }}>
        <header style={{ marginBottom: '40px', display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Logged in as: <span style={{ color: 'var(--text-main)' }}>{user?.email}</span>
          </div>
        </header>
        {children}
      </main>
    </div>
  );
}
