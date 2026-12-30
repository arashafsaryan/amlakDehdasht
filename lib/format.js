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

export function isValidMobile(phone) {
  return /^09\d{9}$/.test(normalizeDigits(phone).replace(/[\s-]/g, ""));
}

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || "").trim());
}
