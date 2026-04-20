/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#0A0A0B",
          900: "#111113",
          800: "#17171A",
          700: "#1F1F23",
          600: "#2A2A2F",
          500: "#3A3A41",
          400: "#5C5C66",
          300: "#8A8A94",
          200: "#B8B8C0",
          100: "#E6E6EA",
          50: "#F5F5F7",
        },
        accent: {
          DEFAULT: "#C4FF3D",
          soft: "#D9FF7A",
          deep: "#8FCC00",
        },
        signal: {
          green: "#34D399",
          amber: "#FBBF24",
          red: "#F87171",
          blue: "#60A5FA",
        },
        finn: {
          white: "#FFFFFF",
          ink: "#191919",
          grey50: "#F8F9F9",
          grey100: "#E9EBED",
          grey200: "#D8DCDE",
          grey400: "#87929D",
          grey600: "#49545C",
          green: "#038153",
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
        display: [
          "Inter",
          "system-ui",
          "sans-serif",
        ],
      },
      letterSpacing: {
        tightest: "-0.04em",
      },
      boxShadow: {
        card: "0 1px 0 rgba(255,255,255,0.04) inset, 0 8px 24px rgba(0,0,0,0.35)",
        glow: "0 0 32px rgba(196,255,61,0.25)",
      },
      animation: {
        "pulse-soft": "pulseSoft 2.4s ease-in-out infinite",
        "fade-up": "fadeUp 0.5s ease-out",
      },
      keyframes: {
        pulseSoft: {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
