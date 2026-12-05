const DEV = '०१२३४५६७८९';

/** 2048450 -> "20,48,450" (Nepali/Indian lakh grouping). */
export const groupNepali = (n: number): string => {
  const neg = n < 0;
  const s = Math.round(Math.abs(n)).toString();
  if (s.length <= 3) return (neg ? '-' : '') + s;
  const last3 = s.slice(-3);
  const rest = s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',');
  return (neg ? '-' : '') + rest + ',' + last3;
};

/** Latin -> Devanagari digits: "20" -> "२०". */
export const devDigits = (s: string | number): string => String(s).replace(/[0-9]/g, (d) => DEV[Number(d)]);

/** "Rs 20,48,450" */
export const rs = (n: number, devanagari = false): string => {
  const g = groupNepali(n);
  return devanagari ? `रु ${devDigits(g)}` : `Rs ${g}`;
};

/** 2048450 -> "२०.५ लाख" style short label. */
export const lakhLabel = (n: number, devanagari = true): string => {
  if (n >= 1e7) {
    const v = (n / 1e7).toFixed(n % 1e7 === 0 ? 0 : 1);
    return `${devanagari ? devDigits(v) : v} करोड`;
  }
  const v = (n / 1e5).toFixed(n % 1e5 === 0 ? 0 : 1);
  return `${devanagari ? devDigits(v) : v} लाख`;
};

/** Future value of a monthly SIP with monthly compounding. Verified in Python. */
export const sipFutureValue = (monthly: number, annualRate: number, years: number): number => {
  const r = annualRate / 12;
  const n = years * 12;
  return r === 0 ? monthly * n : monthly * ((Math.pow(1 + r, n) - 1) / r);
};
