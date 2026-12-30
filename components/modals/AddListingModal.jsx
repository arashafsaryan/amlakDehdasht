"use client";

import { useEffect, useState } from "react";
import Modal from "@/components/ui/Modal";
import { useApp } from "@/components/providers/AppContext";
import { cities, DEAL_TYPES, PROPERTY_TYPES } from "@/lib/data";
import { isValidMobile, normalizeDigits } from "@/lib/format";
import styles from "./AddListingModal.module.css";

const EMPTY_FORM = {
  title: "",
  dealType: "sale",
  city: "دهدشت",
  district: "",
  propertyType: "آپارتمان",
  area: "",
  bedrooms: "",
  price: "",
  deposit: "",
  phone: "",
  description: "",
};

export default function AddListingModal({ open, onClose }) {
  const { notify, user } = useApp();
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!open) return;
    setForm((prev) => ({ ...EMPTY_FORM, phone: user?.phone || prev.phone || "" }));
    setErrors({});
  }, [open, user]);

  const update = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    const price = Number(normalizeDigits(form.price).replace(/[^\d]/g, ""));

    if (form.title.trim().length < 5) nextErrors.title = "عنوان آگهی را کامل‌تر بنویسید.";
    if (form.district.trim().length < 2) nextErrors.district = "نام محله یا خیابان را وارد کنید.";
    if (!(Number(normalizeDigits(form.area)) > 0)) nextErrors.area = "متراژ ملک را وارد کنید.";
    if (!(price > 0)) nextErrors.price = "مبلغ را به تومان و بدون جداکننده وارد کنید.";
    if (!isValidMobile(form.phone)) nextErrors.phone = "شماره تماس معتبر وارد کنید.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    notify("آگهی شما ثبت شد و پس از بررسی کارشناس منتشر می‌شود.");
    setForm(EMPTY_FORM);
    onClose();
  };

  const priceLabel =
    form.dealType === "rent"
      ? "اجاره ماهانه (تومان)"
      : form.dealType === "mortgage"
        ? "مبلغ رهن کامل (تومان)"
        : "قیمت کل (تومان)";

  return (
    <Modal
      open={open}
      onClose={onClose}
      size="wide"
      title="ثبت آگهی ملک"
      subtitle="مشخصات ملک را وارد کنید. کارشناس ما برای هماهنگی با شما تماس می‌گیرد."
    >
      <form onSubmit={handleSubmit} noValidate className={styles.form}>
        <div className="formGroup full">
          <label htmlFor="adTitle">عنوان آگهی</label>
          <input
            id="adTitle"
            type="text"
            placeholder="مثلاً آپارتمان ۱۲۰ متری نوساز در مرکز دهدشت"
            value={form.title}
            aria-invalid={Boolean(errors.title)}
            onChange={update("title")}
          />
          {errors.title ? <span className="fieldError">{errors.title}</span> : null}
        </div>

        <div className={styles.row}>
          <div className="formGroup">
            <label htmlFor="adDeal">نوع معامله</label>
            <select id="adDeal" value={form.dealType} onChange={update("dealType")}>
              {DEAL_TYPES.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          <div className="formGroup">
            <label htmlFor="adType">نوع ملک</label>
            <select id="adType" value={form.propertyType} onChange={update("propertyType")}>
              {PROPERTY_TYPES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className={styles.row}>
          <div className="formGroup">
            <label htmlFor="adCity">شهر</label>
            <select id="adCity" value={form.city} onChange={update("city")}>
              {cities.map((city) => (
                <option key={city.slug} value={city.name}>
                  {city.name}
                </option>
              ))}
            </select>
          </div>

          <div className="formGroup">
            <label htmlFor="adDistrict">محله / خیابان</label>
            <input
              id="adDistrict"
              type="text"
              placeholder="مثلاً بلوار شهید بهشتی"
              value={form.district}
              aria-invalid={Boolean(errors.district)}
              onChange={update("district")}
            />
            {errors.district ? <span className="fieldError">{errors.district}</span> : null}
          </div>
        </div>

        <div className={styles.row}>
          <div className="formGroup">
            <label htmlFor="adArea">متراژ (متر مربع)</label>
            <input
              id="adArea"
              type="number"
              min="1"
              inputMode="numeric"
              dir="ltr"
              placeholder="120"
              value={form.area}
              aria-invalid={Boolean(errors.area)}
              onChange={update("area")}
            />
            {errors.area ? <span className="fieldError">{errors.area}</span> : null}
          </div>

          <div className="formGroup">
            <label htmlFor="adBedrooms">تعداد خواب</label>
            <input
              id="adBedrooms"
              type="number"
              min="0"
              inputMode="numeric"
              dir="ltr"
              placeholder="3"
              value={form.bedrooms}
              onChange={update("bedrooms")}
            />
          </div>
        </div>

        <div className={styles.row}>
          <div className="formGroup">
            <label htmlFor="adPrice">{priceLabel}</label>
            <input
              id="adPrice"
              type="text"
              inputMode="numeric"
              dir="ltr"
              placeholder="3000000000"
              value={form.price}
              aria-invalid={Boolean(errors.price)}
              onChange={update("price")}
            />
            {errors.price ? <span className="fieldError">{errors.price}</span> : null}
          </div>

          {form.dealType === "rent" ? (
            <div className="formGroup">
              <label htmlFor="adDeposit">ودیعه (تومان)</label>
              <input
                id="adDeposit"
                type="text"
                inputMode="numeric"
                dir="ltr"
                placeholder="300000000"
                value={form.deposit}
                onChange={update("deposit")}
              />
            </div>
          ) : (
            <div className="formGroup">
              <label htmlFor="adPhone">شماره تماس</label>
              <input
                id="adPhone"
                type="tel"
                inputMode="tel"
                dir="ltr"
                placeholder="09123456789"
                value={form.phone}
                aria-invalid={Boolean(errors.phone)}
                onChange={update("phone")}
              />
              {errors.phone ? <span className="fieldError">{errors.phone}</span> : null}
            </div>
          )}
        </div>

        {form.dealType === "rent" ? (
          <div className="formGroup full">
            <label htmlFor="adPhoneRent">شماره تماس</label>
            <input
              id="adPhoneRent"
              type="tel"
              inputMode="tel"
              dir="ltr"
              placeholder="09123456789"
              value={form.phone}
              aria-invalid={Boolean(errors.phone)}
              onChange={update("phone")}
            />
            {errors.phone ? <span className="fieldError">{errors.phone}</span> : null}
          </div>
        ) : null}

        <div className="formGroup full">
          <label htmlFor="adDescription">توضیحات (اختیاری)</label>
          <textarea
            id="adDescription"
            placeholder="امکانات، موقعیت و ویژگی‌های مهم ملک را بنویسید..."
            value={form.description}
            onChange={update("description")}
          />
        </div>

        <p className={styles.hint}>فیلدهای ستاره‌دار الزامی هستند. اطلاعات شما محرمانه می‌ماند.</p>

        <div className={styles.actions}>
          <button type="submit" className={`primaryBtn ${styles.submit}`}>
            ثبت آگهی
          </button>
          <button type="button" className={`glassBtn ${styles.cancel}`} onClick={onClose}>
            انصراف
          </button>
        </div>
      </form>
    </Modal>
  );
}
