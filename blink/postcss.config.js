module.exports = {
  plugins: [
    require('@tailwindcss/postcss')({
      config: './tailwind.config.js', // optional if it's in the root
    }),
    require('autoprefixer'),
  ]
}
