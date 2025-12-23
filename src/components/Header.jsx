import React, { useState, useEffect } from 'react';

const Header = () => {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <header className="flex justify-between items-center py-8 px-4 max-w-5xl mx-auto dark:text-white text-gray-900">
      <div className="font-bold text-xl">TuNombre</div>
      <nav className="flex items-center gap-6">
        <a href="#projects" className="hover:text-gray-500">Projects</a>
        <a href="#blog" className="hover:text-gray-500">Blog</a>
        <button 
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 rounded-full bg-gray-200 dark:bg-gray-800 transition-colors"
        >
          {darkMode ? '☀️' : '🌙'}
        </button>
      </nav>
    </header>
  );
};

export default Header;