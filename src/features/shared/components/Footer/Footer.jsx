import React from 'react';
import styles from './Footer.module.css';
import { FaInstagram, FaFacebook, FaTwitter, FaTiktok } from 'react-icons/fa'; 
import { Link } from 'react-router-dom'; // ⬅️ Usamos Link para navegar correctamente

export function Footer({ headerLinks }) { // ⬅️ NOTA: Deberías pasar los enlaces como prop
  // Simulamos los enlaces del header si no se pasan por prop
  const quickLinks = headerLinks || [
    { name: 'Inicio', path: '/' },
    { name: 'Tienda', path: '/products' },
    { name: 'carrito', path: '/carrito' },
  ];

  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>

        {/* Columna 1: Enlaces Rápidos (simulando Header) */}
        <div className={styles.footerSection}>
          <h3 className={styles.sectionTitle}>Navegación Rápida</h3>
          <ul className={styles.linkList}>
            {quickLinks.map((link, index) => (
              <li key={index}>
                {/* Usamos el componente Link de React Router para la navegación */}
                <Link to={link.path} className={styles.footerLink}>
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        
        {/* Columna 2: Síguenos y Redes Sociales */}
        <div className={`${styles.footerSection} ${styles.socialSection}`}>
          <h3 className={styles.sectionTitle}>Síguenos</h3>
          
          <div className={styles.socialIcons}>
            <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
              <FaInstagram size={24} />
            </a>
            <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
              <FaFacebook size={24} />
            </a>
            <a href="https://www.twitter.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
              <FaTwitter size={24} />
            </a>
            <a href="https://www.tiktok.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
              <FaTiktok size={24} />
            </a>
          </div>
          
          <p className={styles.newsletterPrompt}>
            Suscríbete a nuestro boletín para ofertas exclusivas.
          </p>
          <form className={styles.newsletterForm}>
            <input type="email" placeholder="Tu email" className={styles.newsletterInput} />
            <button type="submit" className={styles.newsletterButton}>Enviar</button>
          </form>
        </div>
      </div>

      {/* Franja de Derechos de Autor */}
      <div className={styles.footerBottom}>
        <p className={styles.copyright}>© 2025 Tienda Online </p>
      </div>
    </footer>
  );
}