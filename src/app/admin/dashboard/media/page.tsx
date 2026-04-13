"use client";
import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

export default function MediaAdminPage() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  
  // Form State
  const [title, setTitle] = useState('');
  const [type, setType] = useState('video');
  const [url, setUrl] = useState('');
  const [summary, setSummary] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const fetchContent = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('dakwah_content')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (!error) setItems(data || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchContent();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    
    const { error } = await supabase
      .from('dakwah_content')
      .insert([{ title, type, content_url: url, summary }]);

    if (error) {
      alert('Gagal menyimpan: ' + error.message);
    } else {
      setTitle('');
      setUrl('');
      setSummary('');
      setShowModal(false);
      fetchContent();
    }
    setSubmitting(false);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Yakin ingin menghapus konten ini?')) {
      const { error } = await supabase.from('dakwah_content').delete().eq('id', id);
      if (!error) fetchContent();
    }
  };

  return (
    <>
      <header style={{ marginBottom: '40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', marginBottom: '5px' }}>Kelola Media & YouTube</h1>
          <p style={{ color: 'var(--text-muted)' }}>Atur video YouTube atau artikel dakwah yang muncul di web.</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="btn-primary" 
          style={{ border: 'none', cursor: 'pointer', padding: '12px 24px' }}
        >
          + Tambah Konten
        </button>
      </header>

      {loading ? (
        <div style={{ color: 'var(--text-muted)' }}>Memuat data...</div>
      ) : (
        <div className="glass" style={{ borderRadius: '16px', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: 'var(--secondary-bg)', textAlign: 'left' }}>
                <th style={{ padding: '16px', color: 'var(--accent-gold)' }}>Judul Konten</th>
                <th style={{ padding: '16px', color: 'var(--accent-gold)' }}>Tipe</th>
                <th style={{ padding: '16px', color: 'var(--accent-gold)' }}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {items.length === 0 ? (
                <tr>
                  <td colSpan={3} style={{ padding: '30px', textAlign: 'center', color: 'var(--text-muted)' }}>Belum ada konten media.</td>
                </tr>
              ) : (
                items.map((item) => (
                  <tr key={item.id} style={{ borderBottom: '1px solid var(--glass-border)' }}>
                    <td style={{ padding: '16px' }}>
                      <div style={{ fontWeight: 600 }}>{item.title}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap', maxWidth: '300px' }}>{item.content_url}</div>
                    </td>
                    <td style={{ padding: '16px' }}>
                      <span style={{ backgroundColor: item.type === 'video' ? '#f1c40f' : '#3498db', color: 'black', padding: '2px 8px', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase' }}>
                        {item.type}
                      </span>
                    </td>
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

      {showModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '20px' }}>
          <div className="glass" style={{ width: '100%', maxWidth: '500px', padding: '30px', borderRadius: '16px', backgroundColor: 'var(--primary-bg)' }}>
            <h2 style={{ marginBottom: '20px', color: 'var(--accent-gold)' }}>Tambah Konten Media</h2>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.9rem' }}>Judul Konten</label>
                <input 
                  type="text" 
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Misal: Ceramah Abah Kyai di Masjid Al-Ikhlas" 
                  style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--glass-border)', backgroundColor: 'var(--secondary-bg)', color: 'white' }}
                  required
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.9rem' }}>Tipe Konten</label>
                <select 
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--glass-border)', backgroundColor: 'var(--secondary-bg)', color: 'white' }}
                >
                  <option value="video">Video (YouTube)</option>
                  <option value="article">Artikel / Berita</option>
                </select>
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.9rem' }}>URL / Link</label>
                <input 
                  type="url"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://youtube.com/watch?v=..." 
                  style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--glass-border)', backgroundColor: 'var(--secondary-bg)', color: 'white' }}
                  required
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.9rem' }}>Ringkasan / Deskripsi (Optional)</label>
                <textarea 
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="Ringkasan singkat tentang isi konten..." 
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
                  {submitting ? 'Menyimpan...' : 'Simpan Konten'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
