/**
 * Common validation schemas and formatting utilities.
 */

import * as z from "zod";

/**
 * Validates YYYYMMDDHHmmss timestamps.
 */
export const Timestamp = z
    .string()
    .trim()
    .regex(/^\d{14}$/, "Timestamp must be in YYYYMMDDhhmmss format");

/**
 * Validates a CDX date bound: a year followed by up to five two-digit parts
 * (YYYY up to YYYYMMDDhhmmss), with optional dashes as in YYYY-MM-DD.
 */
export const CdxDate = z
    .string()
    .trim()
    .refine(
        (d) => /^\d{4}(\d{2}){0,5}$/.test(d.replace(/-/g, "")),
        "Date must be YYYY, YYYYMM, YYYYMMDD or YYYY-MM-DD, optionally followed by hhmmss"
    );

/**
 * Validates an http(s) URL. Rejects javascript:, file:, data:, ftp:, etc.
 */
export const HttpUrl = z
    .url()
    .refine(
        (u) => /^https?:\/\//i.test(u),
        "URL must use http or https scheme"
    );

/**
 * Maximum bytes of archived snapshot content to return to the LLM.
 * Caps memory use and token blowup; large snapshots are truncated with a
 * clearly visible marker.
 */
export const MAX_SNAPSHOT_BYTES = 200_000;

/**
 * Truncate a snapshot body to MAX_SNAPSHOT_BYTES with a clear marker.
 */
export function capContent(body: string): string {
    if (body.length <= MAX_SNAPSHOT_BYTES) {
        return body;
    }
    return `${body.slice(0, MAX_SNAPSHOT_BYTES)}
... [truncated: snapshot exceeded ${String(MAX_SNAPSHOT_BYTES)} bytes]`;
}

/**
 * Format a YYYYMMDDHHmmss timestamp to human-readable form.
 * Returns the input unchanged if it's not 14 characters.
 */
export function formatTimestamp(timestamp: string): string {
    if (timestamp.length !== 14) {
        return timestamp;
    }
    return `${timestamp.slice(0, 4)}-${timestamp.slice(4, 6)}-${timestamp.slice(6, 8)} ${timestamp.slice(8, 10)}:${timestamp.slice(10, 12)}:${timestamp.slice(12, 14)}`;
}
