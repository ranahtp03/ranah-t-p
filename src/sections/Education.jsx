import { motion } from 'framer-motion';
import { portfolioData } from '../data';
import { GraduationCap } from 'lucide-react';

const Education = () => {
  return (
    <section id="education" className="py-20 bg-white dark:bg-dark-bg transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">My <span className="text-gradient">Education</span></h2>
          <div className="w-20 h-1 bg-primary-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="relative border-l-2 border-gray-200 dark:border-gray-700 ml-3 md:ml-0">
          {portfolioData.education.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="mb-10 ml-8 md:ml-12 relative"
            >
              <div className="absolute -left-[41px] md:-left-[57px] top-1 h-10 w-10 rounded-full bg-primary-100 dark:bg-primary-900 border-4 border-white dark:border-dark-bg flex items-center justify-center shadow-sm">
                <GraduationCap size={18} className="text-primary-500" />
              </div>
              
              <div className="bg-gray-50 dark:bg-dark-card p-6 rounded-2xl border border-gray-100 dark:border-dark-border shadow-sm hover:shadow-md transition-shadow">
                <span className="inline-block px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-sm font-semibold rounded-full mb-3">
                  {item.duration}
                </span>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">{item.degree}</h3>
                <h4 className="text-md font-medium text-gray-600 dark:text-gray-300 mb-3">{item.institution}</h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
