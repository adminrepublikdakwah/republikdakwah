import Image from 'next/image';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-content container fade-in">
        <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'center' }}>
          <div style={{ width: '120px', height: '120px', borderRadius: '50%', overflow: 'hidden', border: '2px solid var(--accent-gold)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Image src="/logo_asli.jpg" alt="Logo Resmi Republik Dakwah" width={120} height={120} priority />
          </div>
        </div>
        <p style={{ color: 'var(--accent-gold)', fontWeight: 600, letterSpacing: '2px', textTransform: 'uppercase' }}>Selamat Datang di</p>
        <h1>MAJLIS REPUBLIK DAKWAH</h1>
        <p>Menebar Kebaikan, Merajut Persatuan di Bawah Naungan Ridho Ilahi.<br />Bersama Abah KH. Raden Tatang Tajudin S.Q.</p>
        <div className="hero-actions">
          <a href="#program" className="btn-primary">Lihat Aktivitas</a>
        </div>
      </div>
    </section>
  );
}
