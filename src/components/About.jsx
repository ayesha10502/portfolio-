import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaRobot, FaCode, FaDatabase, FaBrain } from 'react-icons/fa';
import './About.css';

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const highlights = [
    { icon: <FaRobot />, title: 'AI/ML', desc: 'TensorFlow, Scikit-learn, LLMs' },
    { icon: <FaCode />, title: 'Full Stack', desc: 'FastAPI, React.js, Node.js' },
    { icon: <FaDatabase />, title: 'Data', desc: 'MongoDB, MySQL, Redis' },
    { icon: <FaBrain />, title: 'NLP', desc: 'Chatbots, Speech Recognition' },
  ];

  return (
    <section id="about" className="about">
      <div className="section-container">
        <motion.div
          ref={ref}
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">About <span>Me</span></h2>
          <div className="title-underline"></div>
        </motion.div>

        <div className="about-content">
          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p>
              I'm a <span className="text-highlight">results-driven Data Science graduate</span> with 1.5+ years of hands-on
              experience in AI/ML, NLP, and full-stack development. My journey has taken me through
              multiple internships where I've built AI-powered applications, LLM-based chatbots,
              voice assistants, and secure web systems.
            </p>
            <p>
              I specialize in <span className="text-highlight">Python, TensorFlow, FastAPI, React.js, and MongoDB</span>,
              with a strong understanding of backend systems, conversational AI, and scalable
              application design. I'm passionate about developing practical AI solutions with
              production-focused thinking.
            </p>
            <div className="stats">
              <div className="stat-item">
                <span className="stat-number">1.5+</span>
                <span className="stat-label">Years Experience</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">4+</span>
                <span className="stat-label">Internships</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">10+</span>
                <span className="stat-label">Projects</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="about-highlights"
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {highlights.map((item, index) => (
              <motion.div
                key={index}
                className="highlight-card"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <div className="highlight-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
