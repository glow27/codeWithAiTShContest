/**
 * Ultra-fast 48-bit timestamp generator with Base64URL encoding
 * Generates timestamps representing milliseconds since Unix epoch
 * Output: 8-character Base64URL string (no padding)
 * 
 * Performance optimizations:
 * - Eliminated ArrayBuffer/DataView allocations
 * - Direct bit manipulation without modulo
 * - Pre-computed character arrays for faster string building
 * - Optimized encoding loop with minimal operations
 */

// Constants for better maintainability
const CONSTANTS = {
    TIMESTAMP_LENGTH: 8,
    BYTES_PER_TIMESTAMP: 6,
    BITS_PER_CHUNK: 6,
    MAX_48BIT_VALUE: 0xFFFFFFFFFFFF,
    HIGH_32_SHIFT: 0x10000,
    LOW_16_MASK: 0xFFFF,
    CHUNK_MASK: 0x3F,
    BYTE_SHIFT_24: 24,
    BYTE_SHIFT_16: 16,
    BYTE_SHIFT_8: 8,
    BYTE_SHIFT_6: 6,
    BYTE_SHIFT_4: 4,
    BYTE_SHIFT_2: 2,
    BYTE_MASK_3: 3,
    BYTE_MASK_15: 15,
    BYTE_MASK_63: 63,
    TIMESTAMP_48BIT_MODULO: 0x1000000000000,
    TIMESTAMP_ADJUSTMENT_THRESHOLD: 0x800000000000
};

// Base64URL alphabet: A-Z, a-z, 0-9, -, _
const BASE64URL_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';

// Pre-computed lookup tables for maximum performance
const ENCODE_LOOKUP = new Uint8Array(256);
const DECODE_LOOKUP = new Uint8Array(128);

// Pre-computed character arrays for faster string building
const CHAR_ARRAYS = [];
for (let i = 0; i < 64; i++) {
    CHAR_ARRAYS[i] = BASE64URL_ALPHABET[i];
    const char = BASE64URL_ALPHABET.charCodeAt(i);
    ENCODE_LOOKUP[i] = char;
    DECODE_LOOKUP[char] = i;
}

/**
 * Generates a 48-bit timestamp in Base64URL format
 * @returns {string} 8-character Base64URL timestamp
 */
function generateTimestamp48() {
    // Get current timestamp in milliseconds
    const timestamp = Date.now();
    
    // Extract 48 bits directly without modulo (faster)
    // High 32 bits and low 16 bits
    const high32 = (timestamp / CONSTANTS.HIGH_32_SHIFT) | 0;  // Bitwise OR with 0 for faster integer conversion
    const low16 = timestamp & CONSTANTS.LOW_16_MASK;
    
    // Convert to Base64URL using optimized encoding
    return encodeTimestamp48Direct(high32, low16);
}

/**
 * Ultra-fast direct encoding of 48-bit timestamp to Base64URL
 * @param {number} high32 - High 32 bits
 * @param {number} low16 - Low 16 bits
 * @returns {string} 8-character Base64URL timestamp
 */
function encodeTimestamp48Direct(high32, low16) {
    // Convert 48 bits to 8 Base64URL characters
    // Process in groups of 6 bits (64 possible values)
    
    // Extract 6-bit chunks from the 48-bit value
    const chunk1 = (high32 >> 26) & CONSTANTS.CHUNK_MASK;           // Bits 47-42
    const chunk2 = (high32 >> 20) & CONSTANTS.CHUNK_MASK;           // Bits 41-36
    const chunk3 = (high32 >> 14) & CONSTANTS.CHUNK_MASK;           // Bits 35-30
    const chunk4 = (high32 >> 8) & CONSTANTS.CHUNK_MASK;            // Bits 29-24
    const chunk5 = (high32 >> 2) & CONSTANTS.CHUNK_MASK;            // Bits 23-18
    const chunk6 = ((high32 & CONSTANTS.BYTE_MASK_3) << 4) | ((low16 >> 12) & 0xF); // Bits 17-12
    const chunk7 = (low16 >> 6) & CONSTANTS.CHUNK_MASK;             // Bits 11-6
    const chunk8 = low16 & CONSTANTS.CHUNK_MASK;                    // Bits 5-0
    
    // Build string using pre-computed character arrays (faster than string concatenation)
    return CHAR_ARRAYS[chunk1] + CHAR_ARRAYS[chunk2] + CHAR_ARRAYS[chunk3] + CHAR_ARRAYS[chunk4] +
           CHAR_ARRAYS[chunk5] + CHAR_ARRAYS[chunk6] + CHAR_ARRAYS[chunk7] + CHAR_ARRAYS[chunk8];
}

/**
 * Encodes a buffer to Base64URL format (no padding) - kept for compatibility
 * @param {ArrayBuffer} buffer - Input buffer
 * @returns {string} Base64URL encoded string
 */
function encodeBase64URL(buffer) {
    const bytes = new Uint8Array(buffer);
    
    // Process 6 bytes (48 bits) to get 8 Base64URL characters
    const b1 = bytes[0];
    const b2 = bytes[1];
    const b3 = bytes[2];
    const b4 = bytes[3];
    const b5 = bytes[4];
    const b6 = bytes[5];
    
    // Convert 6 bytes to 8 Base64URL characters using optimized bit operations
    const n1 = b1 >> 2;
    const n2 = ((b1 & CONSTANTS.BYTE_MASK_3) << 4) | (b2 >> 4);
    const n3 = ((b2 & CONSTANTS.BYTE_MASK_15) << 2) | (b3 >> 6);
    const n4 = b3 & CONSTANTS.BYTE_MASK_63;
    const n5 = b4 >> 2;
    const n6 = ((b4 & CONSTANTS.BYTE_MASK_3) << 4) | (b5 >> 4);
    const n7 = ((b5 & CONSTANTS.BYTE_MASK_15) << 2) | (b6 >> 6);
    const n8 = b6 & CONSTANTS.BYTE_MASK_63;
    
    // Use pre-computed character arrays for maximum speed
    return CHAR_ARRAYS[n1] + CHAR_ARRAYS[n2] + CHAR_ARRAYS[n3] + CHAR_ARRAYS[n4] +
           CHAR_ARRAYS[n5] + CHAR_ARRAYS[n6] + CHAR_ARRAYS[n7] + CHAR_ARRAYS[n8];
}

/**
 * Decodes a Base64URL timestamp back to milliseconds
 * @param {string} encoded - Base64URL encoded timestamp
 * @returns {number} Timestamp in milliseconds
 */
function decodeTimestamp48(encoded) {
    if (typeof encoded !== 'string' || encoded.length !== CONSTANTS.TIMESTAMP_LENGTH) {
        throw new Error(`Invalid encoded timestamp: must be ${CONSTANTS.TIMESTAMP_LENGTH} characters`);
    }
    
    // Convert Base64URL to bytes using optimized decoding
    const bytes = decodeBase64URL(encoded);
    
    // Convert back to timestamp using bit operations
    const high32 = (bytes[0] << CONSTANTS.BYTE_SHIFT_24) | (bytes[1] << CONSTANTS.BYTE_SHIFT_16) | 
                   (bytes[2] << CONSTANTS.BYTE_SHIFT_8) | bytes[3];
    const low16 = (bytes[4] << CONSTANTS.BYTE_SHIFT_8) | bytes[5];
    
    // Reconstruct 48-bit timestamp
    const timestamp48 = high32 * CONSTANTS.HIGH_32_SHIFT + low16;
    
    // Estimate actual timestamp by finding the closest match
    const now = Date.now();
    const baseTimestamp = Math.floor(now / CONSTANTS.TIMESTAMP_48BIT_MODULO) * CONSTANTS.TIMESTAMP_48BIT_MODULO;
    let estimatedTimestamp = baseTimestamp + timestamp48;
    
    // Adjust if we're too far in the past or future
    while (estimatedTimestamp > now + CONSTANTS.TIMESTAMP_ADJUSTMENT_THRESHOLD) {
        estimatedTimestamp -= CONSTANTS.TIMESTAMP_48BIT_MODULO;
    }
    while (estimatedTimestamp < now - CONSTANTS.TIMESTAMP_ADJUSTMENT_THRESHOLD) {
        estimatedTimestamp += CONSTANTS.TIMESTAMP_48BIT_MODULO;
    }
    
    return estimatedTimestamp;
}

/**
 * Decodes Base64URL string to bytes - optimized version
 * @param {string} encoded - Base64URL encoded string
 * @returns {Uint8Array} Decoded bytes
 */
function decodeBase64URL(encoded) {
    const result = new Uint8Array(CONSTANTS.BYTES_PER_TIMESTAMP);
    
    // Decode 8 characters to 6 bytes using optimized bit operations
    const c1 = DECODE_LOOKUP[encoded.charCodeAt(0)];
    const c2 = DECODE_LOOKUP[encoded.charCodeAt(1)];
    const c3 = DECODE_LOOKUP[encoded.charCodeAt(2)];
    const c4 = DECODE_LOOKUP[encoded.charCodeAt(3)];
    const c5 = DECODE_LOOKUP[encoded.charCodeAt(4)];
    const c6 = DECODE_LOOKUP[encoded.charCodeAt(5)];
    const c7 = DECODE_LOOKUP[encoded.charCodeAt(6)];
    const c8 = DECODE_LOOKUP[encoded.charCodeAt(7)];
    
    if (c1 === undefined || c2 === undefined || c3 === undefined || c4 === undefined ||
        c5 === undefined || c6 === undefined || c7 === undefined || c8 === undefined) {
        throw new Error('Invalid Base64URL character');
    }
    
    // Convert 8 Base64URL characters to 6 bytes using optimized bit operations
    result[0] = (c1 << 2) | (c2 >> 4);
    result[1] = ((c2 & CONSTANTS.BYTE_MASK_15) << 4) | (c3 >> 2);
    result[2] = ((c3 & CONSTANTS.BYTE_MASK_3) << 6) | c4;
    result[3] = (c5 << 2) | (c6 >> 4);
    result[4] = ((c6 & CONSTANTS.BYTE_MASK_15) << 4) | (c7 >> 2);
    result[5] = ((c7 & CONSTANTS.BYTE_MASK_3) << 6) | c8;
    
    return result;
}

/**
 * Validates if a string is a valid Base64URL timestamp - optimized version
 * @param {string} encoded - String to validate
 * @returns {boolean} True if valid
 */
function isValidTimestamp48(encoded) {
    if (typeof encoded !== 'string' || encoded.length !== CONSTANTS.TIMESTAMP_LENGTH) {
        return false;
    }
    
    // Quick character validation using charCodeAt for better performance
    for (let i = 0; i < CONSTANTS.TIMESTAMP_LENGTH; i++) {
        const charCode = encoded.charCodeAt(i);
        if (charCode < 45 || charCode > 122 || 
            (charCode > 57 && charCode < 65) || 
            (charCode > 90 && charCode < 97)) {
            return false;
        }
        // Additional check for valid Base64URL characters
        if (charCode === 43 || charCode === 47) { // + and / are not valid in Base64URL
            return false;
        }
    }
    
    // Try to decode to ensure it's valid
    try {
        decodeTimestamp48(encoded);
        return true;
    } catch {
        return false;
    }
}

// Export functions
if (typeof module !== 'undefined' && module.exports) {
    // Node.js
    module.exports = {
        generateTimestamp48,
        decodeTimestamp48,
        isValidTimestamp48,
        encodeBase64URL,
        decodeBase64URL,
        encodeTimestamp48Direct, // Export the ultra-fast direct encoding function
        CONSTANTS // Export constants for testing and advanced usage
    };
} else if (typeof window !== 'undefined') {
    // Browser
    window.Timestamp48 = {
        generateTimestamp48,
        decodeTimestamp48,
        isValidTimestamp48,
        encodeBase64URL,
        decodeBase64URL,
        encodeTimestamp48Direct,
        CONSTANTS
    };
}
