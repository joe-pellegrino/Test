'use strict';

const { greet } = require('./greet');

const name = process.argv[2] || 'World';

console.log(greet(name));
