module.exports = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#0f1012",
        foreground: "#f5f6f7",
        surface: {
          DEFAULT: "#15161a",
          100: "#1a1b20",
          200: "#20222a"
        },
        muted: {
          DEFAULT: "#9ca0aa",
          foreground: "#aeb3be"
        },
        border: "#2a2d36",
        accent: {
          50: "#fff1f7",
          100: "#ffd7ea",
          200: "#ffafd6",
          300: "#ff7fc1",
          400: "#ff4aa6",
          500: "#ff1f8b",
          600: "#e01279",
          700: "#b80d61",
          800: "#900a4d",
          900: "#6a0738",
          DEFAULT: "#ff1f8b"
        }
      },
      boxShadow: {
        soft: "0 10px 30px rgba(0,0,0,0.20)",
        glow: "0 10px 30px rgba(255,31,139,0.25)"
      }
    }
  },
  plugins: []
}
