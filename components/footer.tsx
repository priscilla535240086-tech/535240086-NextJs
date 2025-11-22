import React from 'react';
import { BookOpen } from 'lucide-react';
import styles from '../app/footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.brandSection}>
            <div className={styles.logo}>
              <BookOpen className={styles.logoIcon} />
              <span className={styles.logoText}>CillaBooks</span>
            </div>
            <p className={styles.description}>
              Toko buku terpercaya dengan koleksi terlengkap di Indonesia
            </p>
          </div>
          
          <div className={styles.linkSection}>
            <h3 className={styles.sectionTitle}>Kategori</h3>
            <ul className={styles.linkList}>
              <li><a href="#" className={styles.link}>Fiksi</a></li>
              <li><a href="#" className={styles.link}>Non-Fiksi</a></li>
              <li><a href="#" className={styles.link}>Akademik</a></li>
              <li><a href="#" className={styles.link}>Anak-anak</a></li>
            </ul>
          </div>
          
          <div className={styles.linkSection}>
            <h3 className={styles.sectionTitle}>Layanan</h3>
            <ul className={styles.linkList}>
              <li><a href="#" className={styles.link}>Cara Belanja</a></li>
              <li><a href="#" className={styles.link}>Pengiriman</a></li>
              <li><a href="#" className={styles.link}>Pembayaran</a></li>
              <li><a href="#" className={styles.link}>FAQ</a></li>
            </ul>
          </div>
          
          <div className={styles.linkSection}>
            <h3 className={styles.sectionTitle}>Hubungi Kami</h3>
            <ul className={styles.contactList}>
              <li>Email: info@CillaBooks.com</li>
              <li>Phone: (021) 123-4567</li>
              <li>WhatsApp: 0812-3456-7890</li>
            </ul>
          </div>
        </div>
        
        <div className={styles.copyright}>
          <p>&copy; 2025 CillaBooks. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;