/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'blanc': '#FFFFFF',
        'gris-clair': '#F8F9FA',
        'gris-moyen': '#6B7280',
        'gris-fonce': '#2D3748',
        'bleu-principal': '#1E40AF',
        'bleu-clair': '#3B82F6',
        'vert-succes': '#10B981',
        'orange-chaleur': '#F59E0B',
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
