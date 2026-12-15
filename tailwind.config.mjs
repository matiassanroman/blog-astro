/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        // "dark-blue": "#10151D",
        "soft-white": "rgb(191 199 210/1)",
        "extra-soft-white": "rgb(46 60 81 / 1)",
        "soft-light": "rgb(22 30 41 / 1)",
      },
      fontFamily: {
        sans: ["ui-sans-serif", "system-ui"],
        // Optionally, add other font families here
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
