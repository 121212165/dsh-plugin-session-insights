/**
 * dsh wiring for the session-insights plugin.
 *
 * Accounting rides the same event surface price-aware verified (session/event
 * assistant/message usage, with the model pair read from the message source),
 * but the sidecar is
 * token-first: unpriced models still count, cost rides along when known.
 */
import type { Context } from '@deepseek-ai/cordis';
import Schema from '@deepseek-ai/schemastery';
import { type PriceEntry } from './pricing/catalog.ts';
export declare const name = "session-insights";
export declare const inject: string[];
export interface Config {
    enabled: boolean;
    dataDir?: string;
    exportDir?: string;
    topSessions: number;
    recentDays: number;
    prices: PriceEntry[];
}
export declare const Config: Schema<Schemastery.ObjectS<NoInfer<{
    enabled: Schema<boolean, boolean, "defined">;
    dataDir: Schema<string, string, "defined">;
    exportDir: Schema<string, string, "defined">;
    topSessions: Schema<number, number, "defined">;
    recentDays: Schema<number, number, "defined">;
    prices: Schema<({
        id?: string | null | undefined;
        currency?: "CNY" | "EUR" | "USD" | null | undefined;
        perMillion?: ({
            cacheRead?: number | null | undefined;
            uncachedInput?: number | null | undefined;
            output?: number | null | undefined;
        } & import("@deepseek-ai/cosmokit").Dict) | null | undefined;
        peakMultiplier?: number | null | undefined;
        contextTokens?: number | null | undefined;
        maxOutputTokens?: number | null | undefined;
        aliases?: string[] | null | undefined;
        note?: string | null | undefined;
    } & import("@deepseek-ai/cosmokit").Dict)[], Schemastery.ObjectT<NoInfer<{
        id: Schema<string, string, "plain">;
        currency: Schema<"CNY" | "EUR" | "USD", "CNY" | "EUR" | "USD", "defined">;
        perMillion: Schema<Schemastery.ObjectS<NoInfer<{
            cacheRead: Schema<number, number, "plain">;
            uncachedInput: Schema<number, number, "plain">;
            output: Schema<number, number, "plain">;
        }>>, Schemastery.ObjectT<NoInfer<{
            cacheRead: Schema<number, number, "plain">;
            uncachedInput: Schema<number, number, "plain">;
            output: Schema<number, number, "plain">;
        }>>, "plain">;
        peakMultiplier: Schema<number, number, "plain">;
        contextTokens: Schema<number, number, "defined">;
        maxOutputTokens: Schema<number, number, "defined">;
        aliases: Schema<string[], string[], "defined">;
        note: Schema<string, string, "defined">;
    }>>[], "defined">;
}>>, Schemastery.ObjectT<NoInfer<{
    enabled: Schema<boolean, boolean, "defined">;
    dataDir: Schema<string, string, "defined">;
    exportDir: Schema<string, string, "defined">;
    topSessions: Schema<number, number, "defined">;
    recentDays: Schema<number, number, "defined">;
    prices: Schema<({
        id?: string | null | undefined;
        currency?: "CNY" | "EUR" | "USD" | null | undefined;
        perMillion?: ({
            cacheRead?: number | null | undefined;
            uncachedInput?: number | null | undefined;
            output?: number | null | undefined;
        } & import("@deepseek-ai/cosmokit").Dict) | null | undefined;
        peakMultiplier?: number | null | undefined;
        contextTokens?: number | null | undefined;
        maxOutputTokens?: number | null | undefined;
        aliases?: string[] | null | undefined;
        note?: string | null | undefined;
    } & import("@deepseek-ai/cosmokit").Dict)[], Schemastery.ObjectT<NoInfer<{
        id: Schema<string, string, "plain">;
        currency: Schema<"CNY" | "EUR" | "USD", "CNY" | "EUR" | "USD", "defined">;
        perMillion: Schema<Schemastery.ObjectS<NoInfer<{
            cacheRead: Schema<number, number, "plain">;
            uncachedInput: Schema<number, number, "plain">;
            output: Schema<number, number, "plain">;
        }>>, Schemastery.ObjectT<NoInfer<{
            cacheRead: Schema<number, number, "plain">;
            uncachedInput: Schema<number, number, "plain">;
            output: Schema<number, number, "plain">;
        }>>, "plain">;
        peakMultiplier: Schema<number, number, "plain">;
        contextTokens: Schema<number, number, "defined">;
        maxOutputTokens: Schema<number, number, "defined">;
        aliases: Schema<string[], string[], "defined">;
        note: Schema<string, string, "defined">;
    }>>[], "defined">;
}>>, "plain">;
export declare function apply(ctx: Context, config: Config): void;
//# sourceMappingURL=plugin.d.ts.map