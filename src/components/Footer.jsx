import { motion } from 'framer-motion';
import { FaLinkedin, FaGithub, FaEnvelope, FaHeart } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <motion.div
          className="footer-logo"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="logo-bracket">&lt;</span>
          Ayesha
          <span className="logo-slash">/</span>
          <span className="logo-bracket">&gt;</span>
        </motion.div>

        <motion.div
          className="footer-links"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <a href="https://www.linkedin.com/in/ayesha-jamil-1b55ba242/" target="_blank" rel="noopener noreferrer">
            <FaLinkedin />
          </a>
          <a href="https://github.com/ayesha10502" target="_blank" rel="noopener noreferrer">
            <FaGithub />
          </a>
          <a href="mailto:ayeshajamil10502@gmail.com">
            <FaEnvelope />
          </a>
        </motion.div>

        <motion.p
          className="footer-text"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Designed & Built with <FaHeart className="heart" /> by Ayesha Jamil
        </motion.p>
        <p className="footer-copyright">&copy; {new Date().getFullYear()} All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
