import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaGraduationCap, FaMapMarkerAlt, FaCalendarAlt } from 'react-icons/fa';
import './Education.css';

const Education = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <section id="education" className="education">
      <div className="section-container">
        <motion.div
          ref={ref}
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">My <span>Education</span></h2>
          <div className="title-underline"></div>
        </motion.div>

        <motion.div
          className="education-card"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          whileHover={{ scale: 1.02 }}
        >
          <div className="education-icon">
            <FaGraduationCap />
          </div>
          <div className="education-content">
            <h3>Bachelor of Science in Data Science</h3>
            <h4>University of Engineering & Technology, Peshawar</h4>
            <div className="education-details">
              <div className="detail-item">
                <FaCalendarAlt />
                <span>Nov 2021 – July 2025</span>
              </div>
              <div className="detail-item">
                <FaMapMarkerAlt />
                <span>Peshawar, Pakistan</span>
              </div>
            </div>
            <div className="cgpa-badge">
              <span className="cgpa-label">CGPA</span>
              <span className="cgpa-value">3.65 / 4.0</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
