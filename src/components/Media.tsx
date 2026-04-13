"use client";
import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import Image from 'next/image';

export default function Media() {
  const [content, setContent] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchContent = async () => {
      const { data, error } = await supabase
        .from('dakwah_content')
        .select('*')
        .eq('type', 'video')
        .order('created_at', { ascending: false })
        .limit(4);
      
      if (!error && data) {
        setContent(data);
      }
      setLoading(false);
    };
    fetchContent();
  }, []);

  return (
    <section id="media" className="container">
      <div className="section-header">
        <h2>Video Dakwah</h2>
        <p>Kumpulan rekaman ceramah dan kegiatan Majlis Republik Dakwah di kanal YouTube.</p>
      </div>
      
      <div className="media-grid">
        {loading ? (
          <div style={{ color: 'var(--text-muted)', textAlign: 'center', gridColumn: '1/-1' }}>Memuat konten...</div>
        ) : content.length === 0 ? (
          // Fallback placeholders if no content yet
          [1, 2, 3, 4].map((i) => (
            <div key={i} className="video-thumb glass" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '180px', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
              Belum ada konten
            </div>
          ))
        ) : (
          content.map((item) => (
            <a 
              key={item.id} 
              href={item.content_url} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="video-thumb glass fade-in" 
              style={{ overflow: 'hidden', position: 'relative', display: 'block' }}
            >
              {item.thumbnail_url ? (
                <Image src={item.thumbnail_url} alt={item.title} fill style={{ objectFit: 'cover' }} />
              ) : (
                <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.05)', fontSize: '2rem' }}>
                  {item.type === 'video' ? '🎥' : '📄'}
                </div>
              )}
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '15px 10px 10px', background: 'linear-gradient(transparent, rgba(0,0,0,0.9))', fontSize: '0.8rem', fontWeight: 500, color: 'white' }}>
                {item.title}
              </div>
            </a>
          ))
        )}
      </div>

      <div style={{ textAlign: 'center', marginTop: '40px' }}>
        <a href="https://youtube.com/@jamesbonchanel1105?si=khSNYgT432keIi87" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent-gold)', fontWeight: 600 }}>Lihat Semua di YouTube →</a>
      </div>
    </section>
  );
}
