'use strict';

const { greet } = require('./greet');

let passed = 0;
let failed = 0;

function assert(description, fn) {
  try {
    fn();
    console.log(`  ✅ ${description}`);
    passed++;
  } catch (err) {
    console.log(`  ❌ ${description}: ${err.message}`);
    failed++;
  }
}

console.log('\nRunning tests...\n');

assert('greets a name', () => {
  const result = greet('Joe');
  if (result !== 'Hello, Joe! 👋') throw new Error(`Got: ${result}`);
});

assert('greets World by default logic', () => {
  const result = greet('World');
  if (result !== 'Hello, World! 👋') throw new Error(`Got: ${result}`);
});

assert('throws on empty string', () => {
  try {
    greet('');
    throw new Error('Expected an error but none was thrown');
  } catch (err) {
    if (!err.message.includes('non-empty string')) throw err;
  }
});

assert('throws on non-string input', () => {
  try {
    greet(42);
    throw new Error('Expected an error but none was thrown');
  } catch (err) {
    if (!err.message.includes('non-empty string')) throw err;
  }
});

console.log(`\n${passed} passed, ${failed} failed\n`);
if (failed > 0) process.exit(1);
