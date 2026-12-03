export default function taskBlock(trueOrFalse) {
  const task = false;
  const task2 = true;

  if (trueOrFalse) {
    // These declarations demonstrate that the outer bindings are untouched.
    /* eslint-disable no-unused-vars */
    const task = true;
    const task2 = false;
    /* eslint-enable no-unused-vars */
  }

  return [task, task2];
}
