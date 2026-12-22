const HEADER = [
    'day',
    'session_id',
    'timestamp',
    'model',
    'provider',
    'uncached_input',
    'cache_read',
    'cache_write',
    'output',
    'tokens',
    'cost_micros',
    'currency',
    'turns',
];
function csvField(value) {
    // Spreadsheet formula injection guard: text cells beginning with a formula
    // trigger are prefixed with a single quote before RFC 4180 quoting.
    const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
    return /[",\r\n]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe;
}
export function toCsv(records) {
    const rows = [HEADER.join(',')];
    for (const record of records) {
        rows.push([
            record.day,
            record.sessionId,
            record.at,
            record.modelId,
            record.provider ?? '',
            String(record.buckets.uncachedInput ?? 0),
            String(record.buckets.cacheRead ?? 0),
            String(record.buckets.cacheWrite ?? 0),
            String(record.buckets.output ?? 0),
            String((record.buckets.uncachedInput ?? 0) + (record.buckets.cacheRead ?? 0) + (record.buckets.cacheWrite ?? 0) + (record.buckets.output ?? 0)),
            record.costMicros === undefined ? '' : String(record.costMicros),
            record.currency ?? '',
            String(record.turn),
        ]
            .map(csvField)
            .join(','));
    }
    return '\uFEFF' + rows.join('\r\n') + '\r\n';
}
//# sourceMappingURL=csv.js.map