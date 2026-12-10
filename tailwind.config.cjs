module.exports = {
  content: ['./index.html', './site.js'],
  theme: {
    extend: {
      colors: {
        paper: '#FAF8F5',
        sand: '#F1EDE6',
        sagetint: '#E4EDE8',
        sage: '#3F6B5C',
        ink: '#1C1B1A',
        muted: '#6B6762',
        line: '#E6E1DA',
        clay: '#9A4F37'
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['DM Sans', 'system-ui', '-apple-system', 'sans-serif']
      },
      borderRadius: { card: '12px' }
    }
  }
};
