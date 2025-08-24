# 48-bit Timestamp Generator

**Language:** JavaScript with Web API or Node.js API (no npm dependencies)  
**Runtime:** Any browser, Node.js, Deno, Bun (or other JavaScript engine)  
**Focus:** Performance and maintainability  
**License:** MIT  
**Repository:** [https://github.com/glow27/codeWithAiTShContest](https://github.com/glow27/codeWithAiTShContest)

## Task

- ✅ Build the fastest, correct, and well-engineered **48-bit timestamp** generator (UUIDv7-style timestamp field)
- ✅ Encode generated timestamp in Base64URL format, so we will get 8 characters timestamp containing 48-bit timestamp
- ✅ Focus on performance and maintainability
- ✅ Keep a **Prompts Log**: every instruction to AI tools (full text), model names/versions in a separate file
- ✅ Provide exact **setup** to reproduce (OS, Node version, npm versions, hardware, env vars)
- ✅ Add unittests, typings, docs
- ✅ Your submission must be under a permissive license (MIT/ISC/BSD-2/Apache-2.0)

## Implementation

### Core Features

- **48-bit timestamp**: Represents milliseconds since Unix epoch
- **Base64URL encoding**: 8-character output with no padding
- **Ultra-high performance**: 6.6+ million timestamps/second (optimized)
- **Zero dependencies**: Uses only standard JavaScript APIs
- **Comprehensive testing**: Full test suite with 15 test categories

### API Functions

```javascript
// Generate 48-bit timestamp in Base64URL format
generateTimestamp48() → string (8 characters)

// Ultra-fast direct encoding (for advanced use cases)
encodeTimestamp48Direct(high32: number, low16: number) → string

// Decode Base64URL timestamp back to milliseconds
decodeTimestamp48(encoded: string) → number

// Validate timestamp format
isValidTimestamp48(encoded: string) → boolean

// Low-level encoding/decoding utilities
encodeBase64URL(buffer: ArrayBuffer) → string
decodeBase64URL(encoded: string) → Uint8Array
```

### Usage Examples

```javascript
const { generateTimestamp48, decodeTimestamp48 } = require('./timestamp.js');

// Generate timestamp
const timestamp = generateTimestamp48();
console.log(timestamp); // e.g., "AbCdEfGh"

// Decode timestamp
const milliseconds = decodeTimestamp48(timestamp);
console.log(milliseconds); // e.g., 1703123456789

// Validate format
const isValid = isValidTimestamp48(timestamp);
console.log(isValid); // true
```

### Performance

- **Generation rate**: 6.6+ million timestamps/second (tested)
- **Benchmark**: 1M timestamps in 60ms (16.7M/sec)
- **Memory usage**: Minimal (< 1MB)
- **CPU usage**: Low during normal operation

## Hints

- ✅ Find RFC with **Base64URL** specs. **Base64URL** alphabet: `A–Z a–z 0–9 - _`
- ✅ Padding: No padding (`=` removed)
- ✅ Length: 6 bytes to 8 Base64URL chars, you can find RFC with Base64URL specs as well

## Repository Structure

```
.
├─ package.json          # Project configuration and scripts
├─ README.md            # This file with implementation details
├─ timestamp.js         # Core implementation (export generateTimestamp48())
├─ timestamp.d.ts       # TypeScript declarations for public API
├─ timestamp.test.js    # Comprehensive test suite (15 test categories)
└─ SETUP.md             # OS, env, Node, CPU, RAM, Node flags, etc.
```

## Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/glow27/codeWithAiTShContest.git
   cd codeWithAiTShContest
   ```

2. **Run tests**: `npm test`
3. **Run benchmark**: `npm run benchmark`
4. **Use in your code**: `require('./timestamp.js')`

## Technical Details

### 48-bit Timestamp Design

- Uses current Unix timestamp in milliseconds
- Direct bit manipulation without buffer allocations
- High 32 bits: timestamp / 0x10000
- Low 16 bits: timestamp & 0xFFFF
- Provides sufficient range for future use while maintaining compatibility

### Base64URL Encoding

- Standard Base64URL alphabet: A-Z, a-z, 0-9, -, _
- No padding characters (=)
- 6 bytes → 8 characters
- RFC 4648 compliant

### Performance Optimizations

- **Eliminated ArrayBuffer/DataView allocations** - No more buffer creation overhead
- **Direct bit manipulation** - Faster than modulo operations
- **Pre-computed character arrays** - Faster string building than character lookups
- **Optimized encoding loop** - Minimal operations per timestamp
- **Bitwise operations** - Faster integer conversions and bit manipulation

## Testing

The implementation includes a comprehensive test suite with **15 test categories**:

```bash
# Run all tests
npm test

# Run performance benchmark
npm run benchmark

# Quick test
node -e "const { generateTimestamp48 } = require('./timestamp.js'); console.log(generateTimestamp48());"
```

### Test Categories

1. **Basic generation** - Core functionality validation
2. **Uniqueness** - Timestamp uniqueness testing
3. **Base64URL format** - Character validation
4. **Encode/Decode roundtrip** - Bidirectional conversion
5. **Edge cases** - Boundary condition testing
6. **Invalid input handling** - Error handling validation
7. **Performance** - Speed and efficiency testing
8. **Buffer operations** - Low-level encoding/decoding
9. **Timestamp ordering** - Chronological sequence validation
10. **Stress test** - High-volume generation testing
11. **Memory usage** - Memory efficiency validation
12. **Concurrent generation** - Thread safety testing
13. **Character distribution** - Base64URL character variety
14. **Timestamp precision** - Accuracy validation
15. **Extreme edge cases** - Comprehensive boundary testing

## Browser Support

The implementation works in both Node.js and browser environments:

```javascript
// Node.js
const { generateTimestamp48 } = require('./timestamp.js');

// Browser
const timestamp = window.Timestamp48.generateTimestamp48();
```

## Error Handling

- Input validation for all functions
- Console error logging
- Graceful fallbacks for invalid inputs
- Comprehensive error messages

## License

MIT License - See package.json for details.
