"use client";
import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

export default function AdminDashboard() {
  const [stats, setStats] = useState({ schedules: 0, media: 0, gallery: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      const { count: schedulesCount } = await supabase.from('schedules').select('*', { count: 'exact', head: true });
      const { count: mediaCount } = await supabase.from('dakwah_content').select('*', { count: 'exact', head: true });
      const { count: galleryCount } = await supabase.from('gallery').select('*', { count: 'exact', head: true });
      
      setStats({
        schedules: schedulesCount || 0,
        media: mediaCount || 0,
        gallery: galleryCount || 0
      });
    };
    fetchStats();
  }, []);

  return (
    <>
      <header style={{ marginBottom: '40px' }}>
        <h1 style={{ fontSize: '1.8rem', marginBottom: '5px' }}>Assalamu'alaikum, Admin</h1>
        <p style={{ color: 'var(--text-muted)' }}>Selamat datang di pusat kendali Majlis Republik Dakwah.</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
        <div className="glass" style={{ padding: '24px', borderRadius: '16px' }}>
          <h3 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '10px' }}>Jadwal Aktif</h3>
          <p style={{ fontSize: '2rem', fontWeight: 700 }}>{stats.schedules}</p>
        </div>
        <div className="glass" style={{ padding: '24px', borderRadius: '16px' }}>
          <h3 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '10px' }}>Konten Media</h3>
          <p style={{ fontSize: '2rem', fontWeight: 700 }}>{stats.media}</p>
        </div>
        <div className="glass" style={{ padding: '24px', borderRadius: '16px' }}>
          <h3 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '10px' }}>Total Galeri</h3>
          <p style={{ fontSize: '2rem', fontWeight: 700 }}>{stats.gallery}</p>
        </div>
      </div>
    </>
  );
}
