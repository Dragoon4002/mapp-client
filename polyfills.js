// Polyfills for React Native compatibility
import 'react-native-get-random-values';
import '@ethersproject/shims';
import { Buffer } from 'buffer';

// Make Buffer globally available
global.Buffer = Buffer;

// Polyfill for process.env if needed
if (typeof global.process === 'undefined') {
  global.process = { env: {} };
}
