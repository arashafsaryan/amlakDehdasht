"use client";

import { useState } from "react";
import Icon from "@/components/ui/Icon";
import { isValidMobile } from "@/lib/format";
import styles from "./contact.module.css";

const EMPTY = { name: "", phone: "", subject: "خرید ملک", message: "" };

export default function ContactForm() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const update = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    if (sent) setSent(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};

    if (form.name.trim().length < 3) nextErrors.name = "نام و نام خانوادگی را کامل وارد کنید.";
    if (!isValidMobile(form.phone)) nextErrors.phone = "شماره موبایل معتبر وارد کنید. مثال: ۰۹۱۲۳۴۵۶۷۸۹";
    if (form.message.trim().length < 10) nextErrors.message = "متن پیام باید حداقل ۱۰ کاراکتر باشد.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setSent(true);
    setForm(EMPTY);
  };

  return (
    <div className={`glassPanel ${styles.formWrap}`}>
      <h2 className={styles.title}>فرم تماس و درخواست مشاوره</h2>
      <p className={styles.lead}>
        فرم را پر کنید. کارشناسان ما در سریع‌ترین زمان با شما تماس می‌گیرند.
      </p>

      <form onSubmit={handleSubmit} noValidate className={styles.form}>
        <div className={styles.row}>
          <div className="formGroup">
            <label htmlFor="contactName">نام و نام خانوادگی</label>
            <input
              id="contactName"
              type="text"
              autoComplete="name"
              placeholder="مثلاً علی محمدی"
              value={form.name}
              aria-invalid={Boolean(errors.name)}
              onChange={update("name")}
            />
            {errors.name ? <span className="fieldError">{errors.name}</span> : null}
          </div>

          <div className="formGroup">
            <label htmlFor="contactPhone">شماره موبایل</label>
            <input
              id="contactPhone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              dir="ltr"
              placeholder="09123456789"
              value={form.phone}
              aria-invalid={Boolean(errors.phone)}
              onChange={update("phone")}
            />
            {errors.phone ? <span className="fieldError">{errors.phone}</span> : null}
          </div>
        </div>

        <div className="formGroup">
          <label htmlFor="contactSubject">موضوع درخواست</label>
          <select id="contactSubject" value={form.subject} onChange={update("subject")}>
            <option>خرید ملک</option>
            <option>فروش ملک</option>
            <option>رهن و اجاره</option>
            <option>مشاوره سرمایه‌گذاری</option>
            <option>کارشناسی و ارزش‌گذاری</option>
            <option>موضوع دیگر</option>
          </select>
        </div>

        <div className="formGroup">
          <label htmlFor="contactMessage">پیام شما</label>
          <textarea
            id="contactMessage"
            placeholder="توضیح کوتاهی درباره درخواست خود بنویسید..."
            value={form.message}
            aria-invalid={Boolean(errors.message)}
            onChange={update("message")}
          />
          {errors.message ? <span className="fieldError">{errors.message}</span> : null}
        </div>

        <button type="submit" className={`primaryBtn ${styles.submit}`}>
          <Icon name="send" />
          ارسال پیام
        </button>

        {sent ? (
          <p className="formSuccess" role="status">
            پیام شما با موفقیت ثبت شد. به‌زودی با شما تماس می‌گیریم.
          </p>
        ) : null}
      </form>
    </div>
  );
}
