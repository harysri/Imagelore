/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#231f20",
          70: "#231f20b3",
          60: "#231f2099",
          50: "#231f2080",
          12: "#231f201f",
          8: "#231f2014",
          6: "#231f200f",
        },
        paper: {
          DEFAULT: "#f7f7f7",
          warm: "#f2f2f0",
          footer: "#fafafa",
        },
        orange: {
          DEFAULT: "#ff832c",
          deep: "#ff6b00",
        },
        brand: {
          green: "#62e07f",
          yellow: "#ffef5c",
          violet: "#5546ff",
          violetLt: "#7f74ff",
          pink: "#f39ae0",
          live: "#2bb24c",
          danger: "#c8471c",
        },
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', "Georgia", "serif"],
        body: ['"Instrument Sans"', "sans-serif"],
        mono: ['"IBM Plex Mono"', "monospace"],
      },
      borderRadius: {
        soft: "14px",
        panel: "28px",
        plate: "40px",
        stage: "56px",
      },
      boxShadow: {
        soft: "0 8px 24px #231f200f",
        card: "0 16px 40px #231f2014",
        hero: "0 40px 100px #231f201f",
        offset: "10px 10px 0 0 #5546ff",
      },
      maxWidth: {
        shell: "1280px",
      },
      spacing: {
        gutter: "clamp(16px, 5.5vw, 80px)",
      },
    },
  },
  plugins: [],
};
