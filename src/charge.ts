export async function charge(gateway: { post: Function }, amountMinor: number, key: string) {
  return gateway.post('/charge', { amount: amountMinor }, { 'Idempotency-Key': key });
}
