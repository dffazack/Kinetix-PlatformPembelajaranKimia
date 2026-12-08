'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Sembunyikan navbar khusus di halaman login
  if (pathname === '/login') {
    return null;
  }

  const isTeacher = user?.role === 'TEACHER';
  const isStudent = user?.role === 'STUDENT';

  const navItems = [
    { href: '/modules', label: 'Kegiatan Belajar' },
    { href: '/experiments', label: 'Lab Virtual' },
    { href: '/guide', label: 'Panduan Web' },
    ...(isStudent ? [{ href: '/student/grades', label: 'Nilai Saya' }] : []),
    ...(isTeacher ? [{ href: '/teacher/dashboard', label: 'Panel Guru' }] : []),
  ];

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link href="/" className="brand">
          <div className="brand-box mono">K</div>
          <span>KINETIX</span>
        </Link>

        <nav className="nav-links">
          {/* Class "active" otomatis aktif sesuai pathname */}
          {navItems.map((item) => {
            const isActive = pathname?.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={isActive ? 'active' : ''}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {user ? (
          <button onClick={logout} className="btn btn-nav">
            Keluar
          </button>
        ) : (
          <Link href="/login" className="btn btn-nav">
            Masuk Akun
          </Link>
        )}
      </div>
    </header>
  );
}