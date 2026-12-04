export const PROMOTION_END = "2026-12-08T23:59:59+01:00";
export const GUARANTEE_DAYS = 7;
export const notebooks = [
  { count: 13, title: "Sagrada Familia, pastores y Reyes" },
  { count: 15, title: "Animales, ángeles y estrella" },
  { count: 12, title: "Escenario y tradiciones" },
  { count: 10, title: "Aldea de Belén" },
  { count: 8, title: "Habitantes de Belén" },
];
export const plans = {
  basic: { price: 14.99, patterns: 28, guides: 0, gifts: 0 },
  complete: { price: 23.99, patterns: 58, guides: 4, gifts: 5 },
};
export function timeRemaining(now: number) {
  const total = Math.max(0, Math.floor((Date.parse(PROMOTION_END) - now) / 1000));
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor(total / 3600) % 24,
    minutes: Math.floor(total / 60) % 60,
    seconds: total % 60,
  };
}
export function promotionActive(now: number) {
  return now <= Date.parse(PROMOTION_END);
}
export function availableGifts(now: number) {
  return promotionActive(now) ? plans.complete.gifts : 0;
}
