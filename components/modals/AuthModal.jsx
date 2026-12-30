"use client";

import { useEffect, useState } from "react";
import Modal from "@/components/ui/Modal";
import { useApp } from "@/components/providers/AppContext";
import { faNumber, isValidMobile, normalizeDigits } from "@/lib/format";
import styles from "./AuthModal.module.css";

const DEMO_CODE = "12345";

const toFaDigits = (value) => String(value).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);

export default function AuthModal({ open, initialMode = "login", onClose }) {
  const { login, notify } = useApp();
  const [mode, setMode] = useState(initialMode);
  const [step, setStep] = useState("form");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [errors, setErrors] = useState({});

  // Reset the flow whenever the modal opens.
  useEffect(() => {
    if (!open) return;
    setMode(initialMode);
    setStep("form");
    setCode("");
    setErrors({});
  }, [open, initialMode]);

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setStep("form");
    setErrors({});
  };

  const sendCode = (event) => {
    event.preventDefault();
    const clean = normalizeDigits(phone).replace(/[\s-]/g, "");
    const nextErrors = {};

    if (mode === "register" && name.trim().length < 3) {
      nextErrors.name = "نام و نام خانوادگی را کامل وارد کنید.";
    }
    if (!isValidMobile(clean)) {
      nextErrors.phone = "شماره موبایل معتبر وارد کنید. مثال: ۰۹۱۲۳۴۵۶۷۸۹";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setPhone(clean);
    setStep("code");
    setCode("");
    notify(`کد تایید برای دمو: ${toFaDigits(DEMO_CODE)}`);
  };

  const verifyCode = (event) => {
    event.preventDefault();
    if (normalizeDigits(code).trim() !== DEMO_CODE) {
      setErrors({ code: "کد تایید نادرست است. کد دمو: ۱۲۳۴۵" });
      return;
    }
    login({
      name: mode === "register" && name.trim() ? name.trim() : "کاربر املاک دهدشت",
      phone,
    });
    notify(mode === "register" ? "حساب شما ساخته شد. خوش آمدید!" : "خوش آمدید!");
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={mode === "login" ? "ورود به حساب" : "ساخت حساب جدید"}
      subtitle="برای ذخیره علاقه‌مندی‌ها و ثبت سریع‌تر آگهی وارد شوید."
    >
      <div className={styles.tabs} role="tablist" aria-label="ورود یا ثبت نام">
        <button
          type="button"
          role="tab"
          aria-selected={mode === "login"}
          className={`${styles.tab} ${mode === "login" ? styles.tabActive : ""}`}
          onClick={() => switchMode("login")}
        >
          ورود
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "register"}
          className={`${styles.tab} ${mode === "register" ? styles.tabActive : ""}`}
          onClick={() => switchMode("register")}
        >
          ثبت نام
        </button>
      </div>

      {step === "form" ? (
        <form onSubmit={sendCode} noValidate className={styles.form}>
          {mode === "register" ? (
            <div className="formGroup">
              <label htmlFor="authName">نام و نام خانوادگی</label>
              <input
                id="authName"
                type="text"
                autoComplete="name"
                placeholder="مثلاً مریم احمدی"
                value={name}
                aria-invalid={Boolean(errors.name)}
                onChange={(event) => setName(event.target.value)}
              />
              {errors.name ? <span className="fieldError">{errors.name}</span> : null}
            </div>
          ) : null}

          <div className="formGroup">
            <label htmlFor="authPhone">شماره موبایل</label>
            <input
              id="authPhone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              dir="ltr"
              className={styles.ltrInput}
              placeholder="09123456789"
              value={phone}
              aria-invalid={Boolean(errors.phone)}
              onChange={(event) => setPhone(event.target.value)}
            />
            {errors.phone ? <span className="fieldError">{errors.phone}</span> : null}
          </div>

          <div className={styles.note}>
            با ورود یا ثبت نام، قوانین و شرایط استفاده از املاک دهدشت را می‌پذیرید.
          </div>

          <button type="submit" className={`primaryBtn ${styles.submit}`}>
            دریافت کد تایید
          </button>
        </form>
      ) : (
        <form onSubmit={verifyCode} noValidate className={styles.form}>
          <div className={styles.note}>
            کد ۵ رقمی به شماره <b className={styles.phoneBadge}>{toFaDigits(phone)}</b> پیامک شد. (کد
            دمو: ۱۲۳۴۵)
          </div>

          <div className="formGroup">
            <label htmlFor="authCode">کد تایید</label>
            <input
              id="authCode"
              type="text"
              inputMode="numeric"
              maxLength={5}
              autoComplete="one-time-code"
              className={styles.codeInput}
              placeholder="-----"
              value={code}
              aria-invalid={Boolean(errors.code)}
              onChange={(event) => setCode(event.target.value)}
            />
            {errors.code ? <span className="fieldError">{errors.code}</span> : null}
          </div>

          <button type="submit" className={`primaryBtn ${styles.submit}`}>
            تایید و ورود
          </button>
          <button
            type="button"
            className={styles.textBtn}
            onClick={() => {
              setStep("form");
              setErrors({});
            }}
          >
            ویرایش شماره موبایل
          </button>
        </form>
      )}
    </Modal>
  );
}
