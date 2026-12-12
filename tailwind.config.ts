import type { Config } from 'tailwindcss';
const config: Config = { content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'], theme: { extend: { colors: { ink: '#080808', panel: '#111111', line: '#242424' } } }, plugins: [] };
export default config;
