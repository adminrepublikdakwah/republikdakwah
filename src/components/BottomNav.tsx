"use client";
import React from 'react';

export default function BottomNav() {
  return (
    <nav className="mobile-nav glass">
      <a href="#home" className="mobile-nav-item">Home</a>
      <a href="#program" className="mobile-nav-item">Jadwal</a>
      <a href="#media" className="mobile-nav-item">Media</a>
      <a href="https://wa.me/6283164438817" target="_blank" rel="noopener noreferrer" className="mobile-nav-item">WA</a>
    </nav>
  );
}
