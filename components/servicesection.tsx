import React from 'react';
import { TrendingUp, Heart, Star, ChevronRight } from 'lucide-react';
import Image from "next/image";
import styles from '../app/servicesection.module.css';

interface Book {
  id: number;
  title: string;
  author: string;
  price: string;
  image: string;
  rating: number;
  sold: number;
}

const ServiceSection = () => {
  const newArrivals: Book[] = [
    { id: 5, title: 'Doa Perlindungan dari Kuasa Jahat', author: 'Elis Handoko', price: 'Rp 195.000', image: '/image/book1.jpg', rating: 4.8, sold: 234 },
    { id: 6, title: 'Pengantar Metodologi Penelitian : Panduan Bagi Peneliti Pemula', author: 'Prof. Dr. Sitti Mania, M.Ag., Dr. Sulaiman Saat, M.Pd. dan Dr. Fitriani Nur,M.Pd.', price: 'Rp 165.000', image: '/image/book2.jpg', rating: 4.6, sold: 189 },
    { id: 7, title: 'Morfologi Kota: Pengantar Studi Bentuk Fisik Kota', author: 'Ardy Maulidy Navastara', price: 'Rp 285.000', image: '/image/book3.jpg', rating: 4.9, sold: 456 },
    { id: 8, title: 'Arsitektur Rumah Jawa : Mengungkap Filosofi Makna dan Simbologinya', author: 'Asti Musman', price: 'Rp 220.000', image: '/image/book4.jpg', rating: 4.7, sold: 312 }
  ];

  return (
    <section id="new" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.titleWrapper}>
            <TrendingUp className={styles.titleIcon} />
            <h2 className={styles.title}>Buku Terbaru</h2>
          </div>
          <button className={styles.viewAllBtn}>
            Lihat Semua <ChevronRight className={styles.chevronIcon} />
          </button>
        </div>

        <div className={styles.grid}>
          {newArrivals.map((book) => (
            <div key={book.id} className={styles.card}>
              <div className={styles.cardImageWrapper}>
                <div className={styles.cardImage}>
                  <Image 
                    src={book.image}
                    alt={book.title}
                    fill
                    style={{ objectFit: 'cover' }}
                  />
                </div>
                <button className={styles.wishlistBtn}>
                  <Heart className={styles.heartIcon} />
                </button>
                <span className={styles.newBadge}>NEW</span>
              </div>
              <div className={styles.cardContent}>
                <h3 className={styles.bookTitle}>{book.title}</h3>
                <p className={styles.bookAuthor}>{book.author}</p>
                <div className={styles.ratingWrapper}>
                  <div className={styles.rating}>
                    <Star className={styles.starIcon} />
                    <span className={styles.ratingText}>{book.rating}</span>
                  </div>
                  <span className={styles.soldText}>({book.sold} terjual)</span>
                </div>
                <div className={styles.cardFooter}>
                  <span className={styles.price}>{book.price}</span>
                  <button className={styles.buyBtn}>Beli</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceSection;
