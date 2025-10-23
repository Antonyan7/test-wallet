/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{ts,tsx}"],
    theme: {
        extend: {
            boxShadow: {
                card: "0 1px 2px rgba(0,0,0,.06), 0 4px 12px rgba(0,0,0,.06)"
            },
            borderRadius: { xl2: "16px" }
        }
    },
    plugins: []
};
