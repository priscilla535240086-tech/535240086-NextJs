import React from 'react';
import Navbar from '../components/navbar';
import HeroSection from '../components/herosection';
import WorkSection from '../components/worksection';
import ServiceSection from '../components/servicesection';
import ContactSection from '../components/contactsection';
import Footer from '../components/footer';
import styles from './page.module.css';

export default function Home() {
  return (
    <div className={styles.pageWrapper}>
      <Navbar />
      <HeroSection />
      <WorkSection />
      <ServiceSection />
      <ContactSection />
      <Footer />
    </div>
  );
}