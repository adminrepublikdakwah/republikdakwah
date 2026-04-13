"use client";
import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

export default function SchedulesPage() {
  const [schedules, setSchedules] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  
  // Form State
  const [title, setTitle] = useState('');
  const [time, setTime] = useState('');
  const [desc, setDesc] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const fetchSchedules = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('schedules')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (!error) setSchedules(data || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchSchedules();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    
    const { error } = await supabase
      .from('schedules')
      .insert([{ title, time_display: time, description: desc }]);

    if (error) {
      alert('Gagal menyimpan: ' + error.message);
    } else {
      setTitle('');
      setTime('');
      setDesc('');
      setShowModal(false);
      fetchSchedules();
    }
    setSubmitting(false);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Yakin ingin menghapus jadwal ini?')) {
      const { error } = await supabase.from('schedules').delete().eq('id', id);
      if (!error) fetchSchedules();
    }
  };

  return (
    <>
      <header style={{ marginBottom: '40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', marginBottom: '5px' }}>Kelola Jadwal Majlis</h1>
          <p style={{ color: 'var(--text-muted)' }}>Tambah, edit, atau hapus jadwal rutin dan kondisional.</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="btn-primary" 
          style={{ border: 'none', cursor: 'pointer', padding: '12px 24px' }}
        >
          + Tambah Jadwal
        </button>
      </header>

      {loading ? (
        <div style={{ color: 'var(--text-muted)' }}>Memuat data...</div>
      ) : (
        <div className="glass" style={{ borderRadius: '16px', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: 'var(--secondary-bg)', textAlign: 'left' }}>
                <th style={{ padding: '16px', color: 'var(--accent-gold)' }}>Judul Kegiatan</th>
                <th style={{ padding: '16px', color: 'var(--accent-gold)' }}>Waktu / Rutinitas</th>
                <th style={{ padding: '16px', color: 'var(--accent-gold)' }}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {schedules.length === 0 ? (
                <tr>
                  <td colSpan={3} style={{ padding: '30px', textAlign: 'center', color: 'var(--text-muted)' }}>Belum ada jadwal yang terdaftar.</td>
                </tr>
              ) : (
                schedules.map((item) => (
                  <tr key={item.id} style={{ borderBottom: '1px solid var(--glass-border)' }}>
                    <td style={{ padding: '16px' }}>
                      <div style={{ fontWeight: 600 }}>{item.title}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{item.description}</div>
                    </td>
                    <td style={{ padding: '16px' }}>{item.time_display}</td>
                    <td style={{ padding: '16px' }}>
                      <button 
                        onClick={() => handleDelete(item.id)}
                        style={{ background: 'none', border: 'none', color: '#e74c3c', cursor: 'pointer', fontSize: '0.9rem' }}
                      >
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal Tambah Jadwal */}
      {showModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '20px' }}>
          <div className="glass" style={{ width: '100%', maxWidth: '500px', padding: '30px', borderRadius: '16px', backgroundColor: 'var(--primary-bg)' }}>
            <h2 style={{ marginBottom: '20px', color: 'var(--accent-gold)' }}>Tambah Jadwal Baru</h2>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.9rem' }}>Nama Kegiatan</label>
                <input 
                  type="text" 
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Misal: Majlis Rutin Mingguan" 
                  style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--glass-border)', backgroundColor: 'var(--secondary-bg)', color: 'white' }}
                  required
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.9rem' }}>Waktu / Rutinitas</label>
                <input 
                  type="text"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  placeholder="Misal: Setiap Minggu Malam, Pkl 20:00" 
                  style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--glass-border)', backgroundColor: 'var(--secondary-bg)', color: 'white' }}
                  required
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.9rem' }}>Deskripsi Singkat</label>
                <textarea 
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                  placeholder="Keterangan tambahan..." 
                  style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--glass-border)', backgroundColor: 'var(--secondary-bg)', color: 'white', minHeight: '80px' }}
                />
              </div>
              <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                <button 
                  type="button" 
                  onClick={() => setShowModal(false)}
                  style={{ flex: 1, padding: '12px', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'none', color: 'white', cursor: 'pointer' }}
                >
                  Batal
                </button>
                <button 
                  type="submit" 
                  disabled={submitting}
                  className="btn-primary" 
                  style={{ flex: 1, border: 'none', cursor: 'pointer' }}
                >
                  {submitting ? 'Menyimpan...' : 'Simpan Jadwal'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
