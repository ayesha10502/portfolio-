import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaRobot, FaShoppingCart, FaMicrophone, FaExternalLinkAlt } from 'react-icons/fa';
import './Projects.css';

const Projects = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const projects = [
    {
      title: 'Cricket Chatbot',
      icon: <FaRobot />,
      description: 'Web-based chatbot analyzing 10+ CSV datasets using Google Gemini (GenAI), enabling natural language queries over structured cricket statistics.',
      features: [
        'Natural language queries over cricket stats',
        'Chat history persistence via SQLite',
        'File upload support',
        'Smooth UX across 50+ test sessions',
      ],
      tech: ['Flask', 'Google Gemini', 'SQLite', 'HTML/CSS'],
      color: '#06b6d4',
    },
    {
      title: 'E-commerce Platform',
      icon: <FaShoppingCart />,
      description: 'Full-stack platform with JWT authentication, private routing, product management, shopping cart, and order processing for 500+ mock products.',
      features: [
        'JWT authentication & RBAC',
        'Rate limiting & password hashing',
        '500+ product listings',
        'Zero critical security vulnerabilities',
      ],
      tech: ['FastAPI', 'MongoDB', 'React.js', 'JWT'],
      color: '#8b5cf6',
    },
    {
      title: 'Voice Assistant',
      icon: <FaMicrophone />,
      description: 'Voice-controlled assistant handling 6+ task types using speech recognition and browser automation.',
      features: [
        'Weather forecasting',
        'Web search & YouTube playback',
        'Time/Date queries',
        'Browser automation with Selenium',
      ],
      tech: ['Python', 'pyttsx3', 'Selenium', 'Speech Recognition'],
      color: '#ec4899',
    },
  ];

  return (
    <section id="projects" className="projects">
      <div className="section-container">
        <motion.div
          ref={ref}
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Featured <span>Projects</span></h2>
          <div className="title-underline"></div>
        </motion.div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="project-card"
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              style={{ '--project-color': project.color }}
            >
              <div className="project-icon">{project.icon}</div>
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>
              
              <ul className="project-features">
                {project.features.map((feature, i) => (
                  <li key={i}>{feature}</li>
                ))}
              </ul>

              <div className="project-tech">
                {project.tech.map((tech, i) => (
                  <span key={i}>{tech}</span>
                ))}
              </div>

              <motion.a
                href="#"
                className="project-link"
                whileHover={{ x: 5 }}
              >
                View Project <FaExternalLinkAlt />
              </motion.a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
