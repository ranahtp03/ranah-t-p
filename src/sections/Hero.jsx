import { motion } from 'framer-motion';
import { portfolioData } from '../data';
import { ArrowRight, Download } from 'lucide-react';
import { useCallback } from 'react';
import Particles from 'react-tsparticles';
import { loadSlim } from 'tsparticles-slim';
import profileImg from '../assets/wtspim.jpg';
import resumePdf from '../assets/cv (4).pdf';

const Hero = () => {
  const particlesInit = useCallback(async engine => {
    await loadSlim(engine);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Particle Background */}
      <div className="absolute inset-0 z-0">
        <Particles
          id="tsparticles"
          init={particlesInit}
          options={{
            background: {
              color: { value: 'transparent' },
            },
            fpsLimit: 120,
            interactivity: {
              events: {
                onHover: { enable: true, mode: 'repulse' },
                resize: true,
              },
              modes: {
                repulse: { distance: 100, duration: 0.4 },
              },
            },
            particles: {
              color: { value: '#14b8a6' }, // primary-500
              links: {
                color: '#14b8a6',
                distance: 150,
                enable: true,
                opacity: 0.2,
                width: 1,
              },
              move: {
                enable: true,
                speed: 1,
                direction: 'none',
                random: false,
                straight: false,
                outModes: { default: 'bounce' },
              },
              number: { density: { enable: true, area: 800 }, value: 40 },
              opacity: { value: 0.3 },
              shape: { type: 'circle' },
              size: { value: { min: 1, max: 3 } },
            },
            detectRetina: true,
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full mt-10">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-20">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex-1 text-center lg:text-left"
          >
            <h2 className="text-xl md:text-2xl font-medium text-primary-500 mb-4 tracking-wide">
              Hello, I am
            </h2>
            <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight text-gray-900 dark:text-white">
              {portfolioData.personal.name}
            </h1>
            <h3 className="text-2xl md:text-4xl font-bold mb-6 text-gray-600 dark:text-gray-300">
              <span className="text-gradient">{portfolioData.personal.role}</span>
            </h3>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-lg mx-auto lg:mx-0">
              {portfolioData.personal.objective}
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a href="#contact" className="px-8 py-3 rounded-full bg-primary-500 hover:bg-primary-600 text-white font-medium flex items-center gap-2 transition-all transform hover:scale-105 shadow-lg shadow-primary-500/30">
                Hire Me <ArrowRight size={20} />
              </a>
              <a href={resumePdf} download="Resume.pdf" target="_blank" rel="noopener noreferrer" className="px-8 py-3 rounded-full border border-gray-300 dark:border-gray-700 hover:border-primary-500 dark:hover:border-primary-500 font-medium flex items-center gap-2 transition-all hover:text-primary-500 bg-white/50 dark:bg-dark-card/50 backdrop-blur-sm">
                Resume <Download size={20} />
              </a>
            </div>
          </motion.div>

          {/* Image Card */}
          <motion.div 
            initial={{ opacity: 0, x: 50, rotate: 2 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.2, type: "spring", stiffness: 100 }}
            className="flex-1 flex justify-center lg:justify-end w-full max-w-sm lg:max-w-md"
          >
            <div className="relative w-full aspect-[4/5] sm:aspect-[3/4]">
              {/* Decorative elements behind the card */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-primary-500 to-blue-500 rounded-3xl blur-2xl opacity-20 dark:opacity-40 animate-pulse"></div>
              <div className="absolute inset-0 bg-primary-500 rounded-3xl transform translate-x-3 translate-y-3 opacity-30 dark:opacity-20 blur-sm"></div>
              
              {/* Card Container */}
              <div className="relative w-full h-full rounded-3xl overflow-hidden border-4 border-white/80 dark:border-dark-card shadow-2xl glass z-10 group bg-white dark:bg-dark-card transform transition-transform duration-500 hover:-translate-y-2 hover:rotate-1">
                <img 
                  src={profileImg} 
                  alt="Profile" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Overlay gradient for a premium look */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
