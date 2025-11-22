import React from 'react';
import { Globe, Package, ShoppingCart, ChevronRight } from 'lucide-react';
import Image from "next/image";
import styles from '../app/contactsection.module.css';

interface EnglishBook {
  id: number;
  title: string;
  author: string;
  price: string;
  image: string;
  category: string;
}

interface StationeryItem {
  id: number;
  name: string;
  price: string;
  image: string;
  stock: string;
}

const ContactSection = () => {
  const englishBooks: EnglishBook[] = [
    { id: 9, title: 'Atomic Habits', author: 'James Clear', price: 'Rp 245.000', image: '📘', category: 'Self-Help' },
    { id: 10, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', price: 'Rp 155.000', image: '📕', category: 'Classic' },
    { id: 11, title: 'Sapiens', author: 'Yuval Noah Harari', price: 'Rp 295.000', image: '📗', category: 'History' },
    { id: 12, title: '1984', author: 'George Orwell', price: 'Rp 175.000', image: '📙', category: 'Fiction' }
  ];

  const stationery: StationeryItem[] = [
    { id: 13, name: 'Premium Notebook A5', price: 'Rp 45.000', image: '📓', stock: 'In Stock' },
    { id: 14, name: 'Gel Pen Set (12pcs)', price: 'Rp 65.000', image: '✒️', stock: 'In Stock' },
    { id: 15, name: 'Sticky Notes Collection', price: 'Rp 35.000', image: '📝', stock: 'Limited' },
    { id: 16, name: 'Desk Organizer', price: 'Rp 125.000', image: '🗂️', stock: 'In Stock' }
  ];

  return (
    <>
      {/* English Books Section */}
      <section id="english" className={styles.section}>
        <div className={styles.container}>
          <div className={styles.header}>
            <div className={styles.titleWrapper}>
              <Globe className={styles.titleIcon} />
              <h2 className={styles.title}>English Books</h2>
            </div>
            <button className={styles.viewAllBtn}>
              Lihat Semua <ChevronRight className={styles.chevronIcon} />
            </button>
          </div>

          <div className={styles.grid}>
            {englishBooks.map((book) => (
              <div key={book.id} className={`${styles.card} ${styles.englishCard}`}>
                <div className={styles.cardImage}>
                  <span className={styles.bookEmoji}>{book.image}</span>
                </div>
                <div className={styles.cardContent}>
                  <span className={styles.categoryBadge}>{book.category}</span>
                  <h3 className={styles.bookTitle}>{book.title}</h3>
                  <p className={styles.bookAuthor}>{book.author}</p>
                  <div className={styles.cardFooter}>
                    <span className={styles.price}>{book.price}</span>
                    <button className={styles.cartBtn}>
                      <ShoppingCart className={styles.cartIcon} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stationery Section */}
      <section id="stationery" className={styles.stationerySection}>
        <div className={styles.container}>
          <div className={styles.header}>
            <div className={styles.titleWrapper}>
              <Package className={styles.titleIcon} />
              <h2 className={styles.title}>Stationery & Supplies</h2>
            </div>
            <button className={styles.viewAllBtn}>
              Lihat Semua <ChevronRight className={styles.chevronIcon} />
            </button>
          </div>

          <div className={styles.grid}>
            {stationery.map((item) => (
              <div key={item.id} className={styles.card}>
                <div className={`${styles.cardImage} ${styles.stationeryImage}`}>
                  <span className={styles.itemEmoji}>{item.image}</span>
                </div>
                <div className={styles.cardContent}>
                  <div className={styles.itemHeader}>
                    <h3 className={styles.itemTitle}>{item.name}</h3>
                    <span className={item.stock === 'In Stock' ? styles.inStockBadge : styles.limitedBadge}>
                      {item.stock}
                    </span>
                  </div>
                  <div className={styles.cardFooter}>
                    <span className={styles.price}>{item.price}</span>
                    <button className={styles.buyBtn}>Beli</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactSection;