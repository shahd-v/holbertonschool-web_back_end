export default function appendToEachArrayValue(array, appendString) {
  for (const index of Object.keys(array)) {
    // The original function updates the supplied array in place.
    // eslint-disable-next-line no-param-reassign
    array[index] = appendString + array[index];
  }

  return array;
}
