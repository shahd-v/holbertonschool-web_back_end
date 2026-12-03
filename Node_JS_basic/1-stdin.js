const readline = require('readline');

process.stdout.write('Welcome to Holberton School, what is your name?\n');

const input = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});

input.once('line', (name) => {
  process.stdout.write(`Your name is: ${name}\n`);
});

input.once('close', () => {
  process.stdout.write('This important software is now closing\n');
});

process.once('SIGINT', () => input.close());
