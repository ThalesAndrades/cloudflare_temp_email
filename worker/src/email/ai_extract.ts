/**
 * Email Code Extraction Module
 *
 * This module analyzes received email content with a built-in, dependency-free
 * regex extractor and surfaces verification/authentication codes. The result is
 * stored in the raw_mails metadata column so the frontend and webhooks can show it.
 * No external AI service is used.
 */

import { commonParseMail } from "../common";
import { extractCode } from "./extract_code";
import type { ExtractResult } from "../models";

/**
 * Persist an extraction result to the raw_mails metadata column.
 *
 * @param env - Cloudflare Workers environment bindings
 * @param message_id - The email message ID
 * @param result - The extraction result to persist
 */
async function saveExtractMetadata(
    env: Bindings,
    message_id: string | null,
    result: ExtractResult
): Promise<void> {
    try {
        const metadata = JSON.stringify({
            ai_extract: result,
            extracted_at: new Date().toISOString()
        });

        // Update the raw_mails record with metadata
        await env.DB.prepare(
            `UPDATE raw_mails SET metadata = ? WHERE message_id = ?`
        ).bind(metadata, message_id).run();
    } catch (e) {
        console.error('code extraction metadata save error:', e);
    }
}

function decodeHtmlEntities(text: string): string {
    const entities: Record<string, string> = {
        amp: '&',
        lt: '<',
        gt: '>',
        quot: '"',
        apos: "'",
        nbsp: ' ',
    };

    const decodeCodePoint = (value: number, fallback: string) => {
        if (!Number.isFinite(value) || value < 0 || value > 0x10ffff) {
            return fallback;
        }
        return String.fromCodePoint(value);
    };

    return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z][a-z0-9]+);/gi, (match, entity) => {
        const normalized = entity.toLowerCase();
        if (normalized.startsWith('#x')) {
            const value = Number.parseInt(normalized.slice(2), 16);
            return decodeCodePoint(value, match);
        }
        if (normalized.startsWith('#')) {
            const value = Number.parseInt(normalized.slice(1), 10);
            return decodeCodePoint(value, match);
        }
        return entities[normalized] ?? match;
    });
}

function htmlToText(html: string): string {
    return decodeHtmlEntities(
        html
            .replace(/<\s*(script|style|head|svg)[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi, ' ')
            .replace(/<!--[\s\S]*?-->/g, ' ')
            .replace(/<a\b[^>]*\bhref=(["'])(.*?)\1[^>]*>([\s\S]*?)<\/a>/gi, ' $3 $2 ')
            .replace(/<\s*br\s*\/?>/gi, '\n')
            .replace(/<\/\s*(p|div|tr|td|th|li|table|section|article|header|footer|h[1-6])\s*>/gi, '\n')
            .replace(/<[^>]+>/g, ' ')
    )
        .replace(/[ \t\r\f\v]+/g, ' ')
        .replace(/\n\s+/g, '\n')
        .replace(/\n{3,}/g, '\n\n')
        .trim();
}

function getEmailContentForExtract(parsedEmail: Awaited<ReturnType<typeof commonParseMail>>): string {
    if (parsedEmail?.text) {
        return parsedEmail.text;
    }

    if (!parsedEmail?.html) {
        return "";
    }

    return htmlToText(parsedEmail.html) || parsedEmail.html;
}

/**
 * Main extraction function.
 * Parses the email content and runs the built-in regex extractor to surface
 * verification codes. Stores the result in raw_mails metadata when a code is found.
 *
 * @param parsedEmailContext - The parsed email context
 * @param env - Cloudflare Workers environment bindings
 * @param message_id - The email message ID
 * @param address - The recipient email address
 * @returns Promise<ExtractResult | null>
 */
export async function extractEmailInfo(
    parsedEmailContext: ParsedEmailContext,
    env: Bindings,
    message_id: string | null,
    address: string
): Promise<ExtractResult | null> {
    try {
        const parsedEmail = await commonParseMail(parsedEmailContext);
        const emailContent = getEmailContentForExtract(parsedEmail);

        if (!emailContent) {
            return null;
        }

        const code = extractCode(emailContent);
        if (!code) {
            return null;
        }

        const result: ExtractResult = { type: 'auth_code', result: code, result_text: '' };
        await saveExtractMetadata(env, message_id, result);
        console.log(`Code extraction completed for ${address} (${message_id})`);
        return result;
    } catch (e) {
        console.error('email code extraction error:', e);
        return null;
    }
}
