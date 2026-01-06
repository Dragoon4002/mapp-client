// Crypto polyfill for React Native / Expo
// Provides Node.js crypto API using React Native compatible methods

// Use the global crypto.getRandomValues provided by react-native-get-random-values
// which should already be imported in polyfills.js

function getRandomValuesPolyfill(buffer) {
  // Try to use global crypto (provided by react-native-get-random-values)
  if (typeof global !== 'undefined' && global.crypto && global.crypto.getRandomValues) {
    return global.crypto.getRandomValues(buffer);
  }
  throw new Error('crypto.getRandomValues is not available. Make sure react-native-get-random-values is imported.');
}

const cryptoPolyfill = {
  randomFillSync: function(buffer, offset, size) {
    const length = size !== undefined ? size : buffer.length;
    const start = offset || 0;

    // Create a view of the buffer to fill
    const view = new Uint8Array(buffer.buffer || buffer, start, length);

    // Use the global crypto.getRandomValues
    getRandomValuesPolyfill(view);

    return buffer;
  },

  randomBytes: function(size) {
    const buffer = new Uint8Array(size);
    getRandomValuesPolyfill(buffer);
    return Buffer.from(buffer);
  },

  getRandomValues: getRandomValuesPolyfill
};

// Export as both default and named exports for compatibility
module.exports = cryptoPolyfill;
module.exports.default = cryptoPolyfill;
module.exports.randomFillSync = cryptoPolyfill.randomFillSync;
module.exports.randomBytes = cryptoPolyfill.randomBytes;
