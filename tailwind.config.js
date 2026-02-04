/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#4A90E2",
          light: "#5BA3F5",
          dark: "#3A7BC8",
          50: "#E8F2FD",
          100: "#D1E5FB",
          200: "#A3CBF7",
          300: "#75B1F3",
          400: "#4A90E2",
          500: "#3A7BC8",
          600: "#2D5FA0",
          700: "#204578",
          800: "#132B50",
          900: "#0A1628",
        },
        background: {
          primary: "#0F1729",
          secondary: "#1A2332",
          tertiary: "#252D3D",
          card: "#1E2736",
        },
        accent: {
          green: "#4ECDC4",
          teal: "#45B7AF",
          mint: "#5FD4CC",
          purple: "#9B59B6",
        },
        text: {
          primary: "#FFFFFF",
          secondary: "#B8C5D6",
          tertiary: "#8A96A8",
          muted: "#6B7785",
        },
      },
    },
  },
  plugins: [],
};
