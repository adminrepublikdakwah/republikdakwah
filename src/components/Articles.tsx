"use client";
import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

export default function Articles() {
  const [articles, setArticles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArticles = async () => {
      const { data, error } = await supabase
        .from('dakwah_content')
        .select('*')
        .eq('type', 'article')
        .order('created_at', { ascending: false })
        .limit(3);
      
      if (!error && data) {
        setArticles(data);
      }
      setLoading(false);
    };
    fetchArticles();
  }, []);

  if (!loading && articles.length === 0) return null;

  return (
    <section id="articles" className="container">
      <div className="section-header">
        <h2>Artikel & Kabar Majlis</h2>
        <p>Catatan dakwah, kutipan nasihat Abah Kyai, serta berita terbaru dari keluarga besar Republik Dakwah.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginTop: '40px' }}>
        {loading ? (
          <div style={{ color: 'var(--text-muted)', textAlign: 'center', gridColumn: '1/-1' }}>Memuat artikel...</div>
        ) : (
          articles.map((item, index) => (
            <div key={item.id} className="article-card glass fade-in" style={{ animationDelay: `${index * 0.1}s`, padding: '30px', borderRadius: '20px', display: 'flex', flexDirection: 'column' }}>
              <div style={{ fontSize: '0.8rem', color: 'var(--accent-gold)', marginBottom: '10px', fontWeight: 600 }}>
                {new Date(item.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
              </div>
              <h3 style={{ marginBottom: '15px', lineHeight: 1.4 }}>{item.title}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '20px', flex: 1 }}>
                {item.summary || 'Baca selengkapnya mengenai kabar terbaru dan pesan dakwah dari Majlis Republik Dakwah...'}
              </p>
              <a 
                href={item.content_url} 
                target="_blank" 
                rel="noopener noreferrer" 
                style={{ color: 'var(--accent-gold)', fontWeight: 600, fontSize: '0.9rem', display: 'inline-flex', alignItems: 'center', gap: '5px' }}
              >
                Baca Selengkapnya →
              </a>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
