const path = require('node:path');
const { pathToFileURL } = require('node:url');

module.exports = pathToFileURL(path.join(__dirname, '..', '..', 'dist', 'index.html')).href;
