import { FaGithub } from "react-icons/fa";
import styles from "./Footer.module.css";

// Links about this project. Nothing here points at a real streaming service.
const footerLinks = [
  { title: "Source code", url: "https://github.com/eyuye0319/netflix-clone" },
  { title: "Movie data: TMDB", url: "https://www.themoviedb.org" },
  { title: "Evangadi Tech Academy", url: "https://www.evangadi.com" },
  { title: "Built by Wubgzer", url: "https://www.wubgzer.dev" },
];

const socialIcons = [
  { icon: <FaGithub />, label: "GitHub", url: "https://github.com/eyuye0319/netflix-clone" },
];

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Social Media Icons */}
        <div className={styles.socialIcons}>
          {socialIcons.map((social) => (
            <a
              key={social.label}
              href={social.url}
              className={styles.socialLink}
              aria-label={social.label}
              target="_blank"
              rel="noopener noreferrer"
            >
              {social.icon}
            </a>
          ))}
        </div>

        {/* Footer Links Grid */}
        <div className={styles.linksGrid}>
          {footerLinks.map((link) => (
            <a
              key={link.title}
              href={link.url}
              className={styles.footerLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              {link.title}
            </a>
          ))}
        </div>

        {/* Copyright */}
        <p className={styles.copyright}>
          Wubgzer Movies is an educational group project. It is not a real streaming
          service and is not affiliated with any streaming company. This product uses
          the TMDB API but is not endorsed or certified by TMDB.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
