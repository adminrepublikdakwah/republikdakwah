"use client";
import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

const defaultPrograms = [
  {
    time_display: "Setiap Minggu Malam",
    title: "Majlis Rutin Mingguan",
    description: "Pembahasan kitab kuning dan dzikir bersama jemaah di Cileungsi."
  },
  {
    time_display: "Kondisional",
    title: "Tabligh Akbar",
    description: "Syi'ar dakwah di berbagai wilayah dengan pesan persatuan bangsa."
  }
];

export default function Program() {
  const [schedules, setSchedules] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSchedules = async () => {
      const { data, error } = await supabase
        .from('schedules')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (!error && data && data.length > 0) {
        setSchedules(data);
      } else {
        setSchedules(defaultPrograms);
      }
      setLoading(false);
    };
    fetchSchedules();
  }, []);

  return (
    <section id="program" className="container">
      <div className="section-header">
        <h2>Program & Jadwal</h2>
        <p>Ikuti rutinitas thalabul 'ilmi dan kegiatan sosial kami untuk mempererat ukhuwah.</p>
      </div>
      <div className="program-grid">
        {loading ? (
          <div style={{ color: 'var(--text-muted)', textAlign: 'center', gridColumn: '1/-1' }}>Memuat jadwal...</div>
        ) : (
          schedules.map((item, index) => (
            <div key={index} className="program-card glass fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
              <span className="time">{item.time_display}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
