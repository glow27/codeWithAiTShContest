/**
 * TypeScript declarations for 48-bit timestamp generator
 */

/**
 * Constants used by the timestamp generator for better maintainability
 */
export declare const CONSTANTS: {
    TIMESTAMP_LENGTH: number;
    BYTES_PER_TIMESTAMP: number;
    BITS_PER_CHUNK: number;
    MAX_48BIT_VALUE: number;
    HIGH_32_SHIFT: number;
    LOW_16_MASK: number;
    CHUNK_MASK: number;
    BYTE_SHIFT_24: number;
    BYTE_SHIFT_16: number;
    BYTE_SHIFT_8: number;
    BYTE_SHIFT_6: number;
    BYTE_SHIFT_4: number;
    BYTE_SHIFT_2: number;
    BYTE_MASK_3: number;
    BYTE_MASK_15: number;
    BYTE_MASK_63: number;
    TIMESTAMP_48BIT_MODULO: number;
    TIMESTAMP_ADJUSTMENT_THRESHOLD: number;
};

/**
 * Generates a 48-bit timestamp in Base64URL format
 * @returns 8-character Base64URL timestamp
 */
export declare function generateTimestamp48(): string;

/**
 * Ultra-fast direct encoding of 48-bit timestamp to Base64URL
 * @param high32 - High 32 bits
 * @param low16 - Low 16 bits
 * @returns 8-character Base64URL timestamp
 */
export declare function encodeTimestamp48Direct(high32: number, low16: number): string;

/**
 * Decodes a Base64URL timestamp back to milliseconds
 * @param encoded - Base64URL encoded timestamp
 * @returns Timestamp in milliseconds
 */
export declare function decodeTimestamp48(encoded: string): number;

/**
 * Validates if a string is a valid Base64URL timestamp
 * @param encoded - String to validate
 * @returns True if valid
 */
export declare function isValidTimestamp48(encoded: string): boolean;

/**
 * Encodes a buffer to Base64URL format (no padding)
 * @param buffer - Input buffer
 * @returns Base64URL encoded string
 */
export declare function encodeBase64URL(buffer: ArrayBuffer): string;

/**
 * Decodes Base64URL string to bytes
 * @param encoded - Base64URL encoded string
 * @returns Decoded bytes
 */
export declare function decodeBase64URL(encoded: string): Uint8Array;
