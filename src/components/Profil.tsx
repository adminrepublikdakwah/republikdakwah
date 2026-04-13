import React from 'react';
import Image from 'next/image';

export default function Profil() {
  return (
    <section id="profil" className="container">
      <div className="profil-grid">
        <div className="profil-image glass" style={{ padding: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
          <div style={{ position: 'relative', height: '100%', width: '100%', borderRadius: '12px', overflow: 'hidden' }}>
            <Image 
              src="/abah_kyai.jpg" 
              alt="KH. Raden Tatang Tajudin S.Q. (Abah Jamesbond)" 
              fill 
              style={{ objectFit: 'cover' }}
              sizes="(max-width: 768px) 100vw, 400px"
            />
          </div>
        </div>
        <div className="profil-content">
          <p style={{ color: 'var(--accent-gold)', fontWeight: 600 }}>Guru Mulia Kami</p>
          <h3>KH. Raden Tatang Tajudin S.Q.</h3>
          <p>Dikenal luas dengan sapaan "Abah Jamesbond", beliau adalah sosok pendidik dan pendakwah yang telah mendedikasikan hidupnya selama puluhan tahun untuk mensyiarkan nilai-nilai Islam yang rahmatan lil 'alamin.</p>
          <p>Melalui Majlis Republik Dakwah, beliau merangkul berbagai elemen masyarakat untuk tetap istiqomah dalam ibadah dan kepedulian sosial.</p>
          <a href="#" className="btn-primary" style={{ padding: '12px 24px' }}>Baca Selengkapnya</a>
        </div>
      </div>
    </section>
  );
}
