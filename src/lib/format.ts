import { site } from "./site";

const money = new Intl.NumberFormat(site.locale, {
  style: "currency",
  currency: site.currency,
  maximumFractionDigits: 0,
});

export const formatPrice = (amount?: number) =>
  amount === undefined ? "Price coming soon" : money.format(amount);
