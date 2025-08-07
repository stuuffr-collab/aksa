module.exports = {
  darkMode: 'class',
  content: ['./**/*.html'], // تأكد من تضمين جميع الملفات التي تحتوي على HTML
  theme: {
    extend: {
      colors: {
        primary: '#0052cc',
        secondary: '#007eff',
        accent: '#fecd07',
        darkText: '#2c3e50',
        lightText: '#ecf0f1',
      },
      backgroundImage: {
        'bg-gradient': 'linear-gradient(135deg, #0052cc, #007eff)',
        'theme-light-bg': "url('https://www.toptal.com/designers/subtlepatterns/patterns/double-bubble-outline.png')",
        'avatar-glow': 'radial-gradient(circle at 50% 50%, rgba(254,205,7,0.2), transparent 70%)',
      },
    },
  },
  plugins: [],
}
