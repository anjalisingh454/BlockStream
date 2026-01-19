/** @type {import('tailwindcss').Config} */
export default {
    darkMode: 'class',
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                // Synapse Theme Colors
                'main-bg': '#050511',       // Very dark navy/black
                'card-glass': '#13132B',    // Dark purple/blue for cards
                'neon-purple': '#B026FF',   // Bright purple accent
                'neon-blue': '#4D5BCE',     // Deep blue accent
                'neon-cyan': '#00E0FF',     // Cyan glow
                'text-glow': '#E2E8FF',     // Bright white-blue text

                // Chain Colors (kept for logic)
                eth: '#627eea',
                btc: '#f7931a',
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
            },
            backgroundImage: {
                'hero-glow': 'radial-gradient(circle at 50% -20%, #2a1b52 0%, #050511 60%)',
                'card-gradient': 'linear-gradient(180deg, rgba(30, 30, 60, 0.7) 0%, rgba(20, 20, 40, 0.4) 100%)',
            },
            animation: {
                'float': 'float 6s ease-in-out infinite',
                'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-10px)' },
                }
            }
        },
    },
    plugins: [],
}
