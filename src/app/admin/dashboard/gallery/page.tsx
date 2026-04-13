"use client";
import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

export default function GalleryAdminPage() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  
  // Form State
  const [caption, setCaption] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const fetchGallery = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('gallery')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (!error) setItems(data || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchGallery();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    
    try {
      let finalImageUrl = imageUrl;

      // 1. Handle File Upload if exists
      if (file) {
        const fileExt = file.name.split('.').pop();
        const fileName = `${Math.random()}.${fileExt}`;
        const filePath = `${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from('gallery')
          .upload(filePath, file);

        if (uploadError) {
          console.error('Storage Upload Error:', uploadError);
          throw new Error(`Gagal upload file: ${uploadError.message}`);
        }

        const { data: { publicUrl } } = supabase.storage
          .from('gallery')
          .getPublicUrl(filePath);
        
        finalImageUrl = publicUrl;
      } else if (!imageUrl && !file) {
        throw new Error('Pilih file atau masukkan URL gambar');
      }

      // 2. Save to Database
      const { error: dbError } = await supabase
        .from('gallery')
        .insert([{ caption, image_url: finalImageUrl }]);

      if (dbError) throw dbError;

      setCaption('');
      setImageUrl('');
      setFile(null);
      setShowModal(false);
      fetchGallery();
    } catch (error: any) {
      alert('Gagal menyimpan: ' + error.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string, url: string) => {
    if (confirm('Yakin ingin menghapus foto ini?')) {
      // Delete from DB
      const { error: dbError } = await supabase.from('gallery').delete().eq('id', id);
      
      // Optionally delete from Storage if it's a supabase URL
      if (url.includes('supabase.co/storage')) {
        const fileName = url.split('/').pop();
        if (fileName) {
          await supabase.storage.from('gallery').remove([fileName]);
        }
      }

      if (!dbError) fetchGallery();
    }
  };

  return (
    <>
      <header style={{ marginBottom: '40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', marginBottom: '5px' }}>Kelola Galeri Foto</h1>
          <p style={{ color: 'var(--text-muted)' }}>Upload dokumentasi kegiatan Majlis Republik Dakwah.</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="btn-primary" 
          style={{ border: 'none', cursor: 'pointer', padding: '12px 24px' }}
        >
          + Tambah Foto
        </button>
      </header>

      {loading ? (
        <div style={{ color: 'var(--text-muted)' }}>Memuat data...</div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px' }}>
          {items.length === 0 ? (
            <div style={{ gridColumn: '1/-1', padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }} className="glass">
              Belum ada foto di galeri.
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="glass" style={{ borderRadius: '12px', overflow: 'hidden' }}>
                <div style={{ height: '150px', backgroundColor: 'rgba(255,255,255,0.05)', position: 'relative' }}>
                  <img src={item.image_url} alt={item.caption} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ padding: '12px' }}>
                  <p style={{ fontSize: '0.8rem', marginBottom: '10px', height: '3em', overflow: 'hidden' }}>{item.caption}</p>
                  <button 
                    onClick={() => handleDelete(item.id, item.image_url)}
                    style={{ background: 'none', border: 'none', color: '#e74c3c', cursor: 'pointer', fontSize: '0.8rem', padding: 0 }}
                  >
                    Hapus Foto
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {showModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '20px' }}>
          <div className="glass" style={{ width: '100%', maxWidth: '500px', padding: '30px', borderRadius: '16px', backgroundColor: 'var(--primary-bg)' }}>
            <h2 style={{ marginBottom: '20px', color: 'var(--accent-gold)' }}>Tambah Foto Galeri</h2>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.9rem' }}>Upload File Gambar</label>
                <input 
                  type="file" 
                  accept="image/*"
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                  style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--glass-border)', backgroundColor: 'var(--secondary-bg)', color: 'white' }}
                />
              </div>
              <div style={{ textAlign: 'center', fontSize: '0.8rem', color: 'var(--text-muted)' }}>— ATAU —</div>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.9rem' }}>URL Gambar (Optional)</label>
                <input 
                  type="url" 
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://... (Gunakan jika tidak upload file)" 
                  style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--glass-border)', backgroundColor: 'var(--secondary-bg)', color: 'white' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.9rem' }}>Caption / Keterangan</label>
                <textarea 
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  placeholder="Dokumentasi kegiatan..." 
                  style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--glass-border)', backgroundColor: 'var(--secondary-bg)', color: 'white', minHeight: '80px' }}
                />
              </div>
              <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                <button 
                  type="button" 
                  onClick={() => { setShowModal(false); setFile(null); }}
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
                  {submitting ? 'Mengupload...' : 'Simpan & Upload'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
