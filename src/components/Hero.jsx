import React from 'react';

const Hero = () => {
  return (
    <section className="flex flex-col md:flex-row gap-10 items-start py-20 max-w-5xl mx-auto px-4">
      <div className="w-32 h-32 rounded-2xl overflow-hidden bg-gray-200">
        <img src="/tu-foto.jpg" alt="Profile" className="object-cover w-full h-full" />
      </div>
      <div className="flex-1">
        <h1 className="text-5xl font-bold mb-6 dark:text-white">Hola, soy Eduardo</h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl leading-relaxed">
          Especialista en Python. Mi obsesión es construir y aprender.
        </p>
        <div className="mt-8 flex gap-4">
          <button className="bg-white text-black px-6 py-3 rounded-xl font-medium flex items-center gap-2 border border-gray-200">
            Contáctame <span>→</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;