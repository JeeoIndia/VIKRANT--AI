import { timingSafeEqual } from "node:crypto";

export function constantTimeTokenMatch(expected, supplied) {
    if (typeof expected !== "string" || typeof supplied !== "string" || !expected || !supplied) {
        return false;
    }
    const expectedBuffer = Buffer.from(expected, "utf8");
    const suppliedBuffer = Buffer.from(supplied, "utf8");
    if (expectedBuffer.length !== suppliedBuffer.length) return false;
    return timingSafeEqual(expectedBuffer, suppliedBuffer);
}

export function normalizePhoneNumber(value) {
    return String(value ?? "").replace(/[^0-9]/g, "");
}
