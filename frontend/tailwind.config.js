/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    light: '#FFB7C5', // Soft pink/rose
                    DEFAULT: '#FF6F91', // Vibrant rose
                    dark: '#D45D79',
                },
                secondary: {
                    light: '#B2EBF2', // Soft cyan
                    DEFAULT: '#4DD0E1', // Vibrant cyan
                    dark: '#00ACC1',
                },
                accent: {
                    light: '#FFE082', // Soft yellow
                    DEFAULT: '#FFD54F', // Vibrant yellow
                    dark: '#FFC107',
                },
                background: '#FFF9F5', // Off-white/cream
            },
            fontFamily: {
                bubble: ['"Bubblegum Sans"', 'cursive'],
                comfortaa: ['"Comfortaa"', 'cursive'],
            },
        },
    },
    plugins: [],
}
