import { motion } from 'framer-motion';
import { portfolioData } from '../data';

const SkillBar = ({ name, level, index }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
    className="mb-6"
  >
    <div className="flex justify-between mb-1">
      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{name}</span>
      <span className="text-sm font-medium text-primary-500">{level}%</span>
    </div>
    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
      <motion.div 
        initial={{ width: 0 }}
        whileInView={{ width: `${level}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.2 + index * 0.1 }}
        className="bg-primary-500 h-2.5 rounded-full"
      ></motion.div>
    </div>
  </motion.div>
);

const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-dark-bg/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">Technical <span className="text-gradient">Skills</span></h2>
          <div className="w-20 h-1 bg-primary-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          
          {/* Programming Languages */}
          <div className="p-8 rounded-2xl bg-white dark:bg-dark-card shadow-lg border border-gray-100 dark:border-dark-border hover:-translate-y-2 transition-transform duration-300">
            <h3 className="text-xl font-semibold mb-6 text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-700 pb-2">Languages</h3>
            {portfolioData.skills.programming.map((skill, idx) => (
              <SkillBar key={skill.name} name={skill.name} level={skill.level} index={idx} />
            ))}
          </div>

          {/* Frameworks */}
          <div className="p-8 rounded-2xl bg-white dark:bg-dark-card shadow-lg border border-gray-100 dark:border-dark-border hover:-translate-y-2 transition-transform duration-300">
            <h3 className="text-xl font-semibold mb-6 text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-700 pb-2">Frameworks</h3>
            {portfolioData.skills.frameworks.map((skill, idx) => (
              <SkillBar key={skill.name} name={skill.name} level={skill.level} index={idx} />
            ))}
          </div>

          {/* Other Skills */}
          <div className="p-8 rounded-2xl bg-white dark:bg-dark-card shadow-lg border border-gray-100 dark:border-dark-border hover:-translate-y-2 transition-transform duration-300 md:col-span-2 lg:col-span-1">
            <h3 className="text-xl font-semibold mb-6 text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-700 pb-2">Tools & Other</h3>
            {portfolioData.skills.other.map((skill, idx) => (
              <SkillBar key={skill.name} name={skill.name} level={skill.level} index={idx} />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Skills;
