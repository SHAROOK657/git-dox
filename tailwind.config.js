/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        pastel: {
          bg: "#F3ECFF",
          bgSoft: "#EEE6FF",
          lavender: "#DCCEFF",
          accent: "#A78BFA",
          purple: "#8B5CF6",
          card: "rgba(255,255,255,0.75)",
          border: "rgba(140,120,255,0.12)",
          text: "#1F1B2D",
          muted: "#6B7280",
        },
      },
      boxShadow: {
        "pastel-soft": "0 18px 50px rgba(139, 92, 246, 0.12)",
        "pastel-card": "0 20px 70px rgba(127, 114, 184, 0.16)",
      },
      backgroundImage: {
        "pastel-page":
          "radial-gradient(circle at 18% 10%, rgba(220,206,255,0.78), transparent 34%), radial-gradient(circle at 84% 14%, rgba(167,139,250,0.2), transparent 28%), linear-gradient(180deg, #F3ECFF 0%, #EEE6FF 42%, #FFFFFF 100%)",
        "pastel-button": "linear-gradient(135deg, #A78BFA 0%, #8B5CF6 100%)",
        "pastel-card": "linear-gradient(145deg, rgba(255,255,255,0.86), rgba(255,255,255,0.62))",
      },
      borderRadius: {
        "pastel-xl": "1rem",
        "pastel-2xl": "1.25rem",
      },
    },
  },
  plugins: [],
};

module.exports = config;
