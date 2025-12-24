/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0f0f14",
        surface: "#16161d",
        primary: "#c9a24d",
        secondary: "#8b5cf6",
        muted: "#9ca3af",
        text: "#e5e7eb",
        accent: "#22d3ee",
        border: "#262626",
      },
      fontFamily: {
        heading: ["Inter", "system-ui", "sans-serif"],
        body: ["Inter", "system-ui", "sans-serif"],
      },
      spacing: {
        section: "6rem",
        container: "1.25rem",
      },
      borderRadius: {
        lg: "0.75rem",
        xl: "1rem",
      },


    },
  },
  plugins: [],
}

