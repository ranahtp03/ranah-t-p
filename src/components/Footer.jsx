import { portfolioData } from '../data';
import { Github, Linkedin, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-dark-card py-12 border-t border-gray-200 dark:border-dark-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
        <div className="mb-4 md:mb-0 text-center md:text-left">
          <h2 className="text-2xl font-bold text-gradient mb-2">Portfolio.</h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            © {new Date().getFullYear()} {portfolioData.personal.name}. All rights reserved.
          </p>
        </div>

        <div className="flex space-x-6">
          <a href={portfolioData.personal.socials.github} className="text-gray-500 hover:text-primary-500 transition-colors">
            <Github size={24} />
          </a>
          <a href={portfolioData.personal.socials.linkedin} className="text-gray-500 hover:text-primary-500 transition-colors">
            <Linkedin size={24} />
          </a>
          <a href={portfolioData.personal.socials.twitter} className="text-gray-500 hover:text-primary-500 transition-colors">
            <Twitter size={24} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
