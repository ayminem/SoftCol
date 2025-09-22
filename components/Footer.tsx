import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 border-t border-gray-800">
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          <div className="mb-6 md:mb-0">
            <a href="#" className="text-2xl font-bold text-white">
              Softcol<span className="text-cyan-400">.</span>com
            </a>
            <p className="text-gray-400 mt-2">The Future of Digital Domains.</p>
          </div>
          <div className="flex flex-col md:flex-row items-center">
            <div className="flex space-x-6 mb-4 md:mb-0 md:mr-8">
              <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">Features</a>
              <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">Blog</a>
              <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">Contact</a>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Softcol.com. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
