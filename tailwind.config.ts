import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        garden: "#23483A",
        sage: "#A8BFA3",
        sand: "#E9D8B8",
        cream: "#FAF6ED",
        pacific: "#2F6F8F",
        terracotta: "#C77752",
        charcoal: "#1F2933"
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"]
      },
      boxShadow: {
        soft: "0 24px 80px rgba(31, 41, 51, 0.12)",
        lift: "0 18px 45px rgba(31, 41, 51, 0.18)"
      },
      backgroundImage: {
        "linen": "radial-gradient(circle at 20% 10%, rgba(199,119,82,0.13), transparent 26%), linear-gradient(135deg, #FAF6ED 0%, #F3E8D2 100%)"
      }
    }
  },
  plugins: []
};

export default config;
