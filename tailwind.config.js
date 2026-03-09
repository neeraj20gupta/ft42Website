/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        graphite: "#121212",
        obsidian: "#070707",
        copper: "#c77b52",
        bronze: "#8f5c3e",
        slate: "#9ca3af",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(199,123,82,0.25), 0 20px 60px rgba(199,123,82,0.15)",
      },
      backgroundImage: {
        radial:
          "radial-gradient(circle at 50% 50%, rgba(199,123,82,0.18), rgba(7,7,7,0.95) 55%)",
      },
    },
  },
  plugins: [],
};
