import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}'
  ],
  theme: {
    extend: {
      keyframes: {
        shake: {
          '0%, 100%': {
            transform: 'translate(0px, 0px);'
          },
          '25%': {
            transform: 'translate(-2px, 0px);'
          },
          '75%': {
            transform: 'translate(2px, 0px);'
          }
        }
      },
      animation: {
        shake: 'shake 0.4s ease-in-out'
      }
    }
  },
  plugins: []
}
export default config
