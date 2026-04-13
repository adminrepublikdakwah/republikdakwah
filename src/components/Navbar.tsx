"use client";
import React, { useState, useEffect } from 'react';
import Image from 'next/image';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar glass ${scrolled ? 'scrolled' : ''}`}>
      <div className="logo" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{ width: '40px', height: '40px', borderRadius: '50%', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Image src="/logo_asli.jpg" alt="Logo Resmi Republik Dakwah" width={40} height={40} />
        </div>
        <span>REPUBLIK DAKWAH</span>
      </div>
      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#profil">Profil</a>
        <a href="#program">Program</a>
        <a href="#media">Media</a>
        <a href="#kontak">Kontak</a>
      </div>
    </nav>
  );
}
