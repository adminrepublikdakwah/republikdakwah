import React from 'react';

export default function Footer() {
  return (
    <footer style={{ padding: '40px 20px', borderTop: '1px solid var(--secondary-bg)', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginBottom: '20px', fontSize: '1.2rem' }}>
          <a href="https://youtube.com/@jamesbonchanel1105?si=khSNYgT432keIi87" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent-gold)' }} title="YouTube">📺</a>
          <a href="https://www.instagram.com/jamesbon_republik?igsh=MWswcGRwd2N6NGU2YQ==" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent-gold)' }} title="Instagram">📸</a>
          <a href="https://www.tiktok.com/@jamesbon_67?_r=1&_t=ZS-95SrfZw1Ytr" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent-gold)' }} title="TikTok">♪</a>
        </div>
        <p>&copy; {new Date().getFullYear()} Majlis Republik Dakwah. All Rights Reserved.</p>
        <p style={{ marginTop: '10px', fontSize: '0.8rem', opacity: 0.6 }}>Didesain dengan Cinta untuk Abah Kyai Tatang Tajudin S.Q.</p>
      </div>
    </footer>
  );
}
