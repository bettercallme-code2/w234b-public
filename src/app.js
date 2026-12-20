// w234b fixture: inert arithmetic helper
function add(a, b) {
  // w234b-change: guard against non-number inputs (inert)
  if (typeof a !== 'number' || typeof b !== 'number') {
    throw new TypeError('add expects numbers');
  }
  return a + b;
}
module.exports = { add };
