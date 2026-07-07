const path = require('path');

/** @type {import('postcss-load-config').Config} */
const config = {
    plugins: {
        '@tailwindcss/postcss': {
            base: path.resolve(__dirname, 'src'),
        },
    },
};

module.exports = config;
