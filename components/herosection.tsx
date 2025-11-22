"use client";
import React, { useState } from 'react';
import { Search } from 'lucide-react';
import styles from '../app/herosection.module.css';

const HeroSection = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFilter, setSearchFilter] = useState('title');

  const handleSearch = () => {
    console.log('Searching for:', searchQuery, 'in', searchFilter);
  };

  return (
    <section className={styles.heroSection}>
      <div className={styles.heroBackground}></div>
      <div className={styles.heroContainer}>
        <h1 className={styles.heroTitle}>
          Temukan Buku Impianmu
        </h1>
        <p className={styles.heroSubtitle}>
          Koleksi buku terlengkap dengan harga terbaik
        </p>

        {/* Search Box */}
        <div className={styles.searchBox}>
          <div className={styles.searchWrapper}>
            <select 
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              className={styles.searchSelect}
            >
              <option value="title">Judul</option>
              <option value="author">Penulis</option>
              <option value="genre">Jenis</option>
              <option value="publisher">Penerbit</option>
            </select>
            
            <div className={styles.searchInputWrapper}>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari buku yang Anda inginkan..."
                className={styles.searchInput}
              />
            </div>
            
            <button 
              onClick={handleSearch}
              className={styles.searchButton}
            >
              <Search className={styles.searchIcon} />
              Cari
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;