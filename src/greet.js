'use strict';

/**
 * Returns a greeting string for the given name.
 * @param {string} name
 * @returns {string}
 */
function greet(name) {
  if (!name || typeof name !== 'string') {
    throw new TypeError('name must be a non-empty string');
  }
  return `Hello, ${name}! 👋`;
}

module.exports = { greet };
