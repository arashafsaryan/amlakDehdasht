export const PRICE_RANGES = [
  { value: "0-2", label: "زیر ۲ میلیارد" },
  { value: "2-4", label: "۲ تا ۴ میلیارد" },
  { value: "4-6", label: "۴ تا ۶ میلیارد" },
  { value: "6-plus", label: "بالای ۶ میلیارد" },
];

export const AREA_RANGES = [
  { value: "0-100", label: "زیر ۱۰۰ متر" },
  { value: "100-150", label: "۱۰۰ تا ۱۵۰ متر" },
  { value: "150-250", label: "۱۵۰ تا ۲۵۰ متر" },
  { value: "250-plus", label: "بالای ۲۵۰ متر" },
];

export const DEAL_LABELS = {
  sale: "فروش",
  rent: "اجاره",
  mortgage: "رهن کامل",
};

export function faNumber(value) {
  return Number(value || 0).toLocaleString("fa-IR");
}

export function toman(value) {
  return `${faNumber(value)} تومان`;
}

/**
 * Returns price parts for cards:
 *  - sale: total price
 *  - mortgage: full deposit
 *  - rent: monthly rent (+ deposit separately)
 */
export function priceParts(property) {
  if (property.dealType === "rent") {
    return {
      main: faNumber(property.rent ?? property.price),
      suffix: "تومان / ماهانه",
      deposit: property.deposit ? faNumber(property.deposit) : null,
    };
  }
  if (property.dealType === "mortgage") {
    return {
      main: faNumber(property.price),
      suffix: "تومان / رهن کامل",
      deposit: null,
    };
  }
  return {
    main: faNumber(property.price),
    suffix: "تومان",
    deposit: null,
  };
}

export function fullPriceLabel(property) {
  if (property.dealType === "rent") {
    const parts = [];
    if (property.deposit) parts.push(`ودیعه ${toman(property.deposit)}`);
    parts.push(`اجاره ماهانه ${toman(property.rent ?? property.price)}`);
    return parts.join(" + ");
  }
  if (property.dealType === "mortgage") {
    return `رهن کامل ${toman(property.price)}`;
  }
  return toman(property.price);
}

export function normalizeDigits(str) {
  return String(str || "")
    .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));
}

/**
 * Checks a number against a range value like "2-4", "6-plus" or "all".
 * `multipler` converts the range bounds (for example 1e9 for billion tomans).
 */
export function inRange(value, range, multipler = 1) {
  if (!range || range === "all") return true;
  const [rawMin, rawMax] = String(range).split("-");
  const min = Number(rawMin) * multipler;
  const number = Number(value || 0);
  if (rawMax === "plus") return number >= min;
  return number >= min && number < Number(rawMax) * multipler;
}

export function isValidMobile(phone) {
  return /^09\d{9}$/.test(normalizeDigits(phone).replace(/[\s-]/g, ""));
}

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || "").trim());
}
