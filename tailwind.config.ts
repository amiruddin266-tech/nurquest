import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-fredoka)'],
        body: ['var(--font-nunito)'],
      },
      colors: {
        ink: '#17324D',
        teal: '#22A699',
        sun: '#FFD166',
        coral: '#FF7A68',
        cream: '#FFF9E9',
        night: '#172554',
      },
    },
  },
  plugins: [],
};

export default config;
