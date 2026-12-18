/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      // Design tokens: único lugar onde cores e fontes são definidas
      colors: {
        bg: '#0a0f14',
        surface: '#10171e',
        fg: '#e8eef2',
        muted: '#8b99a6',
        accent: '#34d399', // verde: ação principal
        sky: '#38bdf8',    // azul: destaque secundário
        line: 'rgb(255 255 255 / 0.1)',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        // Mono usa fontes do sistema: não baixa nada
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },
    },
  },
  plugins: [],
}
