import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaBriefcase, FaCalendarAlt } from 'react-icons/fa';
import './Experience.css';

const Experience = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const experiences = [
    {
      company: 'Troon Technologies',
      role: 'Full Stack AI Engineer Intern',
      period: 'Nov 2025 – May 2026',
      description: [
        'Developed an AI-powered document processing system using OCR and LLMs to extract structured data from PDFs and images, reducing manual data entry and improving processing efficiency.',
        'Built a production-ready e-commerce platform using FastAPI, MongoDB, and React.js with JWT authentication and role-based access control (RBAC), supporting 500+ product listings.',
      ],
      tech: ['FastAPI', 'React.js', 'MongoDB', 'OCR', 'LLMs'],
    },
    {
      company: '10Pearls',
      role: 'Data Science Intern',
      period: 'Sep 2025 – Nov 2025',
      description: [
        'Developed an Air Quality Index (AQI) prediction system using machine learning models and statistical analysis to forecast air quality trends and analyze environmental data.',
      ],
      tech: ['Python', 'Machine Learning', 'Data Analysis'],
    },
    {
      company: 'Jantrah Tech',
      role: 'AI Engineer Intern',
      period: 'July 2025 – Sep 2025',
      description: [
        'Improved NLP chatbot performance by fine-tuning models, reducing response errors and improving user interaction quality across 200+ test sessions.',
        'Analyzed chatbot feedback and performance data from multiple testing cycles to improve response accuracy and overall system performance.',
      ],
      tech: ['NLP', 'Python', 'Chatbots'],
    },
    {
      company: 'ItSolera',
      role: 'AI Engineer Intern',
      period: 'July 2024 – Oct 2024',
      description: [
        'Cleaned and processed large datasets (50,000+ rows), reducing data errors by ~40% and improving data quality for model training.',
        'Performed exploratory data analysis (EDA) on 10+ datasets to identify useful patterns and support better model development decisions.',
      ],
      tech: ['Python', 'Pandas', 'EDA', 'Data Cleaning'],
    },
  ];

  return (
    <section id="experience" className="experience">
      <div className="section-container">
        <motion.div
          ref={ref}
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Work <span>Experience</span></h2>
          <div className="title-underline"></div>
        </motion.div>

        <div className="exp-timeline">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              className="exp-card"
              initial={{ opacity: 0, x: -40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.15 }}
            >
              <div className="exp-line">
                <div className="exp-dot"></div>
                {index < experiences.length - 1 && <div className="exp-connector"></div>}
              </div>

              <div className="exp-body">
                <div className="exp-top">
                  <div className="exp-role-info">
                    <FaBriefcase className="exp-icon" />
                    <div>
                      <h3>{exp.role}</h3>
                      <h4>{exp.company}</h4>
                    </div>
                  </div>
                  <div className="exp-period">
                    <FaCalendarAlt />
                    <span>{exp.period}</span>
                  </div>
                </div>

                <ul className="exp-desc">
                  {exp.description.map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>

                <div className="exp-tags">
                  {exp.tech.map((t, i) => (
                    <span key={i}>{t}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
