'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { Menu, X } from 'lucide-react';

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

  const handleCloseMenu = () => setMobileMenuOpen(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link href="/" className="brand" onClick={handleCloseMenu}>
          <div className="brand-box mono">K</div>
          <span>KINETIX</span>
        </Link>

        {/* Menu Navigasi Desktop */}
        <nav className="nav-links">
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

        {/* Tombol Auth Desktop */}
        <div className="nav-desktop-action">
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

        {/* Tombol Hamburger Khusus HP / Tablet Kecil */}
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Dropdown Navigasi Mobile */}
      {mobileMenuOpen && (
        <div className="mobile-nav">
          <div className="container mobile-nav-inner">
            {navItems.map((item) => {
              const isActive = pathname?.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={handleCloseMenu}
                  className={isActive ? 'active' : ''}
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="mobile-nav-divider" />

            {user ? (
              <button
                type="button"
                onClick={() => {
                  handleCloseMenu();
                  logout();
                }}
                className="btn btn-nav w-full justify-center"
              >
                Keluar
              </button>
            ) : (
              <Link
                href="/login"
                onClick={handleCloseMenu}
                className="btn btn-nav w-full text-center"
              >
                Masuk Akun
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}