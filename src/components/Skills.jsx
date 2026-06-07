import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaPython, FaReact, FaDatabase, FaTools, FaBrain, FaChartBar } from 'react-icons/fa';
import './Skills.css';

const Skills = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const skillCategories = [
    {
      title: 'Languages',
      icon: <FaPython />,
      skills: ['Python', 'SQL', 'HTML', 'CSS', 'JavaScript'],
      color: '#06b6d4',
    },
    {
      title: 'ML / AI',
      icon: <FaBrain />,
      skills: ['TensorFlow', 'Scikit-learn', 'Pandas', 'NumPy', 'LLMs', 'Speech Recognition'],
      color: '#8b5cf6',
    },
    {
      title: 'Web & Frameworks',
      icon: <FaReact />,
      skills: ['FastAPI', 'React.js', 'Flask', 'WebSockets', 'Requests'],
      color: '#ec4899',
    },
    {
      title: 'Data Visualization',
      icon: <FaChartBar />,
      skills: ['Matplotlib', 'Seaborn', 'Power BI', 'Jupyter Notebook'],
      color: '#10b981',
    },
    {
      title: 'Databases',
      icon: <FaDatabase />,
      skills: ['MongoDB', 'MySQL', 'Redis', 'SQLite'],
      color: '#f59e0b',
    },
    {
      title: 'Tools & Platforms',
      icon: <FaTools />,
      skills: ['Git', 'GitHub', 'Postman', 'Selenium', 'Google Gemini'],
      color: '#ef4444',
    },
  ];

  return (
    <section id="skills" className="skills">
      <div className="section-container">
        <motion.div
          ref={ref}
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">My <span>Skills</span></h2>
          <div className="title-underline"></div>
        </motion.div>

        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              className="skill-card"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              style={{ '--accent': category.color }}
            >
              <div className="skill-icon">{category.icon}</div>
              <h3>{category.title}</h3>
              <div className="skill-list">
                {category.skills.map((skill, i) => (
                  <motion.span
                    key={i}
                    className="skill-item"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.3, delay: 0.5 + index * 0.1 + i * 0.05 }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="soft-skills"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <h3>Soft Skills</h3>
          <div className="soft-skills-list">
            {['Problem-Solving', 'Attention to Detail', 'Team Collaboration', 'Continuous Learning'].map((skill, i) => (
              <motion.div
                key={i}
                className="soft-skill"
                whileHover={{ scale: 1.05 }}
              >
                <div className="soft-skill-dot"></div>
                <span>{skill}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
