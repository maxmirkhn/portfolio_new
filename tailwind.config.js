/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Geist"', "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ['"Instrument Serif"', "ui-serif", "Georgia", "serif"],
        mono: ['"Geist Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        ink: {
          950: "#070707",
          900: "#0c0c0c",
          850: "#111111",
          800: "#161616",
          700: "#1f1f1f",
        },
        bone: "#ededea",
        smoke: "#8b8b88",
        ash: "#5c5c5a",
        signal: "#b9f27c",
      },
      letterSpacing: {
        tightest: "-0.055em",
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        blink: { "50%": { opacity: "0" } },
      },
      animation: {
        marquee: "marquee 38s linear infinite",
        blink: "blink 1s steps(1) infinite",
      },
    },
  },
  plugins: [],
};
