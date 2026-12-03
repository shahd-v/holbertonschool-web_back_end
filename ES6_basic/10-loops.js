export default function appendToEachArrayValue(array, appendString) {
  let index = 0;

  for (const value of array) {
    if (Object.prototype.hasOwnProperty.call(array, index)) {
      // The original function updates the supplied array in place.
      // eslint-disable-next-line no-param-reassign
      array[index] = appendString + value;
    }
    index += 1;
  }

  return array;
}
