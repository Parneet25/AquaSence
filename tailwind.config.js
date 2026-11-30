/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ocean: {
          950: "#040d1a",
          900: "#071B33", // Deep ocean navy
          800: "#0a284c",
          700: "#0c3666",
        },
        aquatic: {
          DEFAULT: "#0877C9", // Primary aquatic blue
          hover: "#0767ae",
          light: "#20C5E8", // Bright cyan
          soft: "#EAF7FC",  // Soft water blue
        },
        safety: {
          red: "#E5484D",   // Emergency red
          green: "#19A974", // Safe green
          amber: "#F59E0B", // Warning yellow/amber
        },
        surface: {
          DEFAULT: "#F4F7FA", // Light grey
          dark: "#0b1728",
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'ripple': 'ripple 2s linear infinite',
      },
      keyframes: {
        ripple: {
          '0%': { transform: 'scale(0.8)', opacity: '1' },
          '100%': { transform: 'scale(2.2)', opacity: '0' },
        }
      }
    },
  },
  plugins: [],
};
