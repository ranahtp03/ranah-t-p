import { motion } from 'framer-motion';
import { portfolioData } from '../data';
import CountUp from 'react-countup';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white dark:bg-dark-bg transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">About <span className="text-gradient">Me</span></h2>
          <div className="w-20 h-1 bg-primary-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/2"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-xl border border-gray-100 dark:border-dark-border">
              <img 
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80" 
                alt="Workspace" 
                className="w-full h-auto hover:scale-105 transition-transform duration-700"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/2"
          >
            <h3 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-gray-200">
              Crafting Digital Experiences with Passion
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
              {portfolioData.personal.objective} I specialize in bridging the gap between design and engineering, combining my technical expertise with a keen eye for aesthetics.
            </p>
            <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
              When I'm not writing code, you can find me exploring new technologies, contributing to open-source projects, or sharing my knowledge with the developer community.
            </p>

            {/* Animated Stats */}
            <div className="grid grid-cols-2 gap-6">
              <div className="p-4 rounded-xl bg-gray-50 dark:bg-dark-card border border-gray-100 dark:border-dark-border text-center flex flex-col justify-center">
                <h4 className="text-3xl font-bold text-primary-500 mb-1">
                  Fresher
                </h4>
                <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Experience</p>
              </div>
              <div className="p-4 rounded-xl bg-gray-50 dark:bg-dark-card border border-gray-100 dark:border-dark-border text-center flex flex-col justify-center">
                <h4 className="text-3xl font-bold text-primary-500 mb-1">
                  <CountUp end={5} duration={3} />+
                </h4>
                <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Projects Done</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
