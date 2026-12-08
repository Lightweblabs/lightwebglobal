/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: "#061A35",
          deep: "#031126",
          blue: "#0875F9",
          sky: "#1E90FF",
          ink: "#15243B",
          muted: "#64748B",
          surface: "#F4F7FB",
        },
      },
      boxShadow: { soft: "0 10px 30px rgba(13, 40, 77, .07)" },
    },
  },
  plugins: [],
};
