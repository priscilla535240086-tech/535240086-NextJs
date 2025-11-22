import React from 'react';
import { Package, ShoppingCart, ChevronRight } from 'lucide-react';
import styles from '../app/worksection.module.css';

interface Book {
  id: number;
  title: string;
  author: string;
  price: string;
  image: string;
  releaseDate: string;
}

const WorkSection = () => {
  const preOrderBooks: Book[] = [
    { id: 1, title: 'The Future of AI', author: 'John Doe', price: 'Rp 250.000', image: '📘', releaseDate: '15 Des 2024' },
    { id: 2, title: 'Mystery at Midnight', author: 'Jane Smith', price: 'Rp 180.000', image: '📕', releaseDate: '20 Des 2024' },
    { id: 3, title: 'Cooking Masterclass', author: 'Chef Marco', price: 'Rp 320.000', image: '📗', releaseDate: '10 Jan 2025' },
    { id: 4, title: 'Digital Marketing 2025', author: 'Sarah Johnson', price: 'Rp 275.000', image: '📙', releaseDate: '5 Jan 2025' }
  ];

  return (
    <section id="preorder" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.titleWrapper}>
            <Package className={styles.titleIcon} />
            <h2 className={styles.title}>Pre-Order Sekarang</h2>
          </div>
          <button className={styles.viewAllBtn}>
            Lihat Semua <ChevronRight className={styles.chevronIcon} />
          </button>
        </div>

        <div className={styles.grid}>
          {preOrderBooks.map((book) => (
            <div key={book.id} className={styles.card}>
              <div className={styles.cardImage}>
                <span className={styles.bookEmoji}>{book.image}</span>
              </div>
              <div className={styles.cardContent}>
                <span className={styles.badge}>PRE-ORDER</span>
                <h3 className={styles.bookTitle}>{book.title}</h3>
                <p className={styles.bookAuthor}>{book.author}</p>
                <p className={styles.releaseDate}>Rilis: {book.releaseDate}</p>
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
  );
};

export default WorkSection;