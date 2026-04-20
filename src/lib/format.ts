export const euro = (n: number): string =>
  new Intl.NumberFormat("en-DE", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(n);

export const km = (n: number): string =>
  `${new Intl.NumberFormat("en-DE").format(n)} km`;

export const kg = (n: number): string =>
  `${new Intl.NumberFormat("en-DE").format(n)} kg`;

export const daysFromNow = (days: number): string => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};
