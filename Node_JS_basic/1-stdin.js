process.stdout.write('Welcome to Holberton School, what is your name?\n');
process.stdin.setEncoding('utf8');

process.stdin.on('readable', () => {
  const name = process.stdin.read();
  if (name !== null) {
    const ending = name.endsWith('\n') ? '' : '\n';
    process.stdout.write(`Your name is: ${name}${ending}`);
  }
});

process.stdin.once('end', () => {
  process.stdout.write('This important software is now closing\n');
});
