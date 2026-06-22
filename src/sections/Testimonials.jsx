import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData } from '../data';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const testimonials = portfolioData.testimonials;

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1));
  };

  return (
    <section id="testimonials" className="py-20 bg-white dark:bg-dark-bg transition-colors relative overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 rounded-full bg-primary-500/10 blur-3xl"></div>
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">Client <span className="text-gradient">Testimonials</span></h2>
          <div className="w-20 h-1 bg-primary-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="relative bg-gray-50 dark:bg-dark-card rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 dark:border-dark-border min-h-[300px] flex items-center justify-center">
          <Quote size={80} className="absolute top-4 left-4 md:top-8 md:left-8 text-primary-500/10 dark:text-primary-500/5 z-0" />
          
          <div className="relative z-10 w-full text-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
              >
                <p className="text-xl md:text-2xl font-medium text-gray-700 dark:text-gray-300 italic mb-8 leading-relaxed">
                  "{testimonials[currentIndex].content}"
                </p>
                <div>
                  <h4 className="text-lg font-bold text-gray-900 dark:text-white">{testimonials[currentIndex].name}</h4>
                  <p className="text-primary-500 font-medium text-sm">{testimonials[currentIndex].role}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          <div className="absolute bottom-4 right-4 md:bottom-8 md:right-8 flex gap-3">
            <button 
              onClick={prevTestimonial}
              className="p-2 rounded-full bg-white dark:bg-dark-bg border border-gray-200 dark:border-dark-border text-gray-600 dark:text-gray-400 hover:text-primary-500 dark:hover:text-primary-500 hover:border-primary-500 transition-colors shadow-sm"
            >
              <ChevronLeft size={20} />
            </button>
            <button 
              onClick={nextTestimonial}
              className="p-2 rounded-full bg-white dark:bg-dark-bg border border-gray-200 dark:border-dark-border text-gray-600 dark:text-gray-400 hover:text-primary-500 dark:hover:text-primary-500 hover:border-primary-500 transition-colors shadow-sm"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
