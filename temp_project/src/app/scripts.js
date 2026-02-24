'use client';

import { useEffect } from 'react';

export default function Scripts() {
  useEffect(() => {
    // Initialize AOS animation library
    if (typeof window !== 'undefined') {
      import('aos').then((AOS) => {
        AOS.default.init({
          duration: 800,
          easing: 'ease-in-out',
          once: true,
          mirror: false
        });
      });
    }

    // Mobile menu toggle functionality
    const handleMobileMenuToggle = () => {
      const mobileMenu = document.querySelector('.mobile-menu');
      if (mobileMenu) {
        mobileMenu.classList.toggle('active');
      }
    };

    // Add event listeners for mobile menu buttons
    const menuOpenBtn = document.querySelector('.md\\:hidden button');
    const menuCloseBtn = document.querySelector('.mobile-menu button');

    if (menuOpenBtn) {
      menuOpenBtn.addEventListener('click', handleMobileMenuToggle);
    }

    if (menuCloseBtn) {
      menuCloseBtn.addEventListener('click', handleMobileMenuToggle);
    }

    // Cleanup function
    return () => {
      if (menuOpenBtn) {
        menuOpenBtn.removeEventListener('click', handleMobileMenuToggle);
      }
      if (menuCloseBtn) {
        menuCloseBtn.removeEventListener('click', handleMobileMenuToggle);
      }
    };
  }, []);

  return null;
}