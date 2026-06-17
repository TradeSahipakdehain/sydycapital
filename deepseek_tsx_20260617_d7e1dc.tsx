'use client';

import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="site-nav">
      <div className="container nav-container">
        <div className="nav-wrapper flex items-center gap-8">
          <Link href="/" className="logo-mark">SC</Link>
          <input type="checkbox" id="navToggle" className="hidden" />
          <label htmlFor="navToggle" className="nav-toggle flex flex-col gap-1 cursor-pointer md:hidden">
            <span className="block w-6 h-0.5 bg-white"></span>
            <span className="block w-6 h-0.5 bg-white"></span>
            <span className="block w-6 h-0.5 bg-white"></span>
          </label>
          <ul className="nav-links hidden md:flex">
            <li><Link href="#services">Services</Link></li>
            <li><Link href="#calculators">Calculators</Link></li>
            <li><Link href="#products">Products</Link></li>
            <li><Link href="#algo">Algo</Link></li>
            <li><Link href="#about">About</Link></li>
          </ul>
        </div>
        <div className="nav-actions">
          <Link href="#" className="ghost-link hidden md:inline">Log In</Link>
          <Link href="#" className="cta-pill">Get Started <span className="arrow">→</span></Link>
        </div>
      </div>
    </header>
  );
}