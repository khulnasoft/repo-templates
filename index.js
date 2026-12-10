//
// Copyright (c) KhulnaSoft.
// Licensed under the MIT license. See LICENSE file in the project root for full license information.
//

// Return the path to the generated templates directory and the
// template definitions as the package's only entrypoint.
// Run `npm run build` first to generate templates/.

const path = require('path');

const distPath = path.join(__dirname, 'templates');

let definitions;
try {
  definitions = require('./templates/definitions.json');
} catch (error) {
  if (error.code === 'MODULE_NOT_FOUND') {
    throw new Error('Templates have not been built. Run `npm run build` first.');
  }
  throw error;
}

module.exports = {
  directory: distPath,
  definitions,
};