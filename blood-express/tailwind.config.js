/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        'brand-red': '#E10600',
        'sidebar-bg': '#0F172A',
        'app-bg': '#F8FAFC',
      },
      // Force identical rounding and shadows for a "smooth" feel
      borderRadius: {
        'main': '20px', 
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
      }
    },
  },
  plugins: [],
}