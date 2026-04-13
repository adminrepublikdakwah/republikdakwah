import React from 'react';

export default function Kontak() {
  return (
    <section id="kontak" className="container">
      <div className="section-header">
        <h2>Hubungi Kami</h2>
        <p>Punya pertanyaan atau ingin bergabung? Silakan hubungi kami melalui kanal di bawah ini.</p>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px', textAlign: 'center' }}>
        <a href="https://wa.me/6283164438817" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ background: '#25D366', color: 'white', border: 'none' }}>
          <span>Chat via WhatsApp</span>
        </a>
        <div style={{ display: 'flex', gap: '15px' }}>
          <a href="https://www.instagram.com/jamesbon_republik?igsh=MWswcGRwd2N6NGU2YQ==" target="_blank" rel="noopener noreferrer" className="glass" style={{ padding: '10px 20px', borderRadius: '30px', color: 'var(--text-main)', fontSize: '0.9rem' }}>Instagram</a>
          <a href="https://www.tiktok.com/@jamesbon_67?_r=1&_t=ZS-95SrfZw1Ytr" target="_blank" rel="noopener noreferrer" className="glass" style={{ padding: '10px 20px', borderRadius: '30px', color: 'var(--text-main)', fontSize: '0.9rem' }}>TikTok</a>
        </div>
        <p style={{ color: 'var(--text-muted)' }}>Jl. Raya Jonggol Mekarsari, Cileungsi, Kab. Bogor</p>
      </div>
    </section>
  );
}
