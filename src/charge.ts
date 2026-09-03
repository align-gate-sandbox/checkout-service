export async function charge(gateway: { post: Function }, amountMinor: number, key: string) {
  return gateway.post('/charge', { amount: amountMinor }, { 'Idempotency-Key': key });
}

export function requireKey(key: string | undefined): string {
  if (!key) throw new Error('idempotency key required');
  return key;
}

export async function chargeWithRetry(gateway: { post: Function }, amountMinor: number, key: string) {
  for (let i = 0; i < 3; i++) {
    try { return await charge(gateway, amountMinor, key); }
    catch (e: any) { if (![502, 504].includes(e.status) || i === 2) throw e; }
  }
}
