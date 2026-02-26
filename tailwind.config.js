/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'romantic-beige': '#F5E6D3',
                'romantic-peach': '#FFDAB9',
                'romantic-light-peach': '#FFE4E1',
                'romantic-orange': '#FFB7B2',
                'romantic-mauve': '#C5A3AC',
                'romantic-rose': '#E05D6F',
            },
            fontFamily: {
                serif: ['"Playfair Display"', 'serif'],
                sans: ['"Inter"', 'sans-serif'],
            },
            backgroundImage: {
                'gradient-warm': 'linear-gradient(to right bottom, #FFDAB9, #FFE4E1)',
            }
        },
    },
    plugins: [],
}
