/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  // 1. Habilitamos el modo oscuro por clase
  darkMode: 'class', 
  theme: {
    extend: {
      colors: {
        // Colores personalizados basados en tus capturas
        'dark-bg': '#0a0a0a',      // Fondo negro profundo
        'dark-card': '#161616',    // Fondo de cards ligeramente más claro
        'accent-gray': '#71717a',  // Texto secundario
        'terminal-green': '#22c55e',
      },
      fontFamily: {
        // El diseño usa una tipografía sans-serif muy limpia
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
      },
    },
  },
  plugins: [],
}