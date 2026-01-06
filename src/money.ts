export type Money = { minor: number; currency: string };
export const add = (a: Money, b: Money): Money => ({ minor: a.minor + b.minor, currency: a.currency });
