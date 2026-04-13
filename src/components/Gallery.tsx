"use client";
import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import Image from 'next/image';

export default function Gallery() {
  const [images, setImages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGallery = async () => {
      const { data, error } = await supabase
        .from('gallery')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(6);
      
      if (!error && data) {
        setImages(data);
      }
      setLoading(false);
    };
    fetchGallery();
  }, []);

  if (!loading && images.length === 0) return null;

  return (
    <section id="gallery" className="container" style={{ marginTop: '80px' }}>
      <div className="section-header">
        <h2>Dokumentasi Kegiatan</h2>
        <p>Momen-momen kebersamaan dan syi'ar dakwah Majlis Republik Dakwah.</p>
      </div>

      <div className="gallery-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px', marginTop: '40px' }}>
        {loading ? (
          <div style={{ color: 'var(--text-muted)', textAlign: 'center', gridColumn: '1/-1' }}>Memuat galeri...</div>
        ) : (
          images.map((item, index) => (
            <div key={item.id} className="gallery-item glass fade-in" style={{ animationDelay: `${index * 0.1}s`, borderRadius: '16px', overflow: 'hidden' }}>
              <div style={{ position: 'relative', height: '200px', width: '100%' }}>
                <Image 
                  src={item.image_url} 
                  alt={item.caption || 'Dokumentasi Majlis'} 
                  fill 
                  style={{ objectFit: 'cover' }}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
              {item.caption && (
                <div style={{ padding: '15px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  {item.caption}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </section>
  );
}
