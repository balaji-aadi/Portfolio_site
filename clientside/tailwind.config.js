/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        burtons: "burtons",
        Montserrat: "Montserrat",
        playfair: ["'Playfair Display'", "Georgia", "serif"],
        youngserif: ["'Young Serif'", "Georgia", "serif"],
        jakarta: ["'Plus Jakarta Sans'", "sans-serif"],
        outfit: ["'Outfit'", "sans-serif"],
        serif: ["'Playfair Display'", "Georgia", "serif"],
      },
      animation: {
        "spin-slow": "spin 8s linear infinite",
      },
    },
      screens: {
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1536px',
      },
  },
  plugins: [],
};
