export async function charge(gateway: { post: Function }, amountMinor: number, key: string) {
  return gateway.post('/charge', { amount: amountMinor }, { 'Idempotency-Key': key });
}

export function requireKey(key: string | undefined): string {
  if (!key) throw new Error('idempotency key required');
  return key;
}
