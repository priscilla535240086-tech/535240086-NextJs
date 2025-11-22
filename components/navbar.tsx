"use client";
import React, { useState } from 'react';
import { BookOpen, ShoppingCart, User, Menu, X } from 'lucide-react';
import styles from '../app/navbar.module.css';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.navWrapper}>
          {/* Logo */}
          <div className={styles.logo}>
            <BookOpen className={styles.logoIcon} />
            <span className={styles.logoText}>CillaBooks</span>
          </div>

          {/* Desktop Navigation */}
          <nav className={styles.desktopNav}>
            <a href="#" className={styles.navLink}>Home</a>
            <a href="#new" className={styles.navLink}>New Arrivals</a>
            <a href="#preorder" className={styles.navLink}>Pre-Order</a>
            <a href="#english" className={styles.navLink}>English Books</a>
            <a href="#stationery" className={styles.navLink}>Stationery</a>
          </nav>

          {/* Icons */}
          <div className={styles.iconGroup}>
            <button className={styles.iconButton}>
              <User className={styles.icon} />
            </button>
            <button className={styles.iconButton}>
              <ShoppingCart className={styles.icon} />
              <span className={styles.cartBadge}>3</span>
            </button>
            <button 
              className={`${styles.iconButton} ${styles.mobileMenuBtn}`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className={styles.icon} /> : <Menu className={styles.icon} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className={styles.mobileNav}>
            <a href="#" className={styles.mobileNavLink}>Home</a>
            <a href="#new" className={styles.mobileNavLink}>New Arrivals</a>
            <a href="#preorder" className={styles.mobileNavLink}>Pre-Order</a>
            <a href="#english" className={styles.mobileNavLink}>English Books</a>
            <a href="#stationery" className={styles.mobileNavLink}>Stationery</a>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Navbar;