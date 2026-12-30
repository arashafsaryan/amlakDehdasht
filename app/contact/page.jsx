import PageHeader from "@/components/ui/PageHeader";
import SectionHeading from "@/components/ui/SectionHeading";
import Faq from "@/components/ui/Faq";
import Icon from "@/components/ui/Icon";
import ContactForm from "./ContactForm";
import { faqs, SITE } from "@/lib/data";
import styles from "./contact.module.css";

export const metadata = {
  title: "تماس با ما | مشاوره رایگان املاک دهدشت",
  description:
    "با املاک دهدشت تماس بگیرید. آدرس، شماره تماس، واتساپ و فرم درخواست مشاوره رایگان برای خرید، فروش، رهن و اجاره ملک در دهدشت.",
};

export default function ContactPage() {
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.address)}`;

  return (
    <>
      <PageHeader
        eyebrow="تماس با ما"
        icon="headset"
        title={
          <>
            سوالی دارید؟ <span className="textGradient">با ما صحبت کنید</span>
          </>
        }
        text="کارشناسان املاک دهدشت آماده پاسخگویی به سوالات شما درباره خرید، فروش، رهن و اجاره ملک هستند."
        breadcrumb={[{ label: "تماس با ما" }]}
      />

      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="contact-info-title">
        <div className="container">
          <div className={styles.grid}>
            <div className={`glassPanel ${styles.info}`}>
              <h2 id="contact-info-title" className={styles.title}>
                راه‌های ارتباط با املاک دهدشت
              </h2>
              <p className={styles.lead}>
                از هر راهی که راحت‌تر هستید با ما در تماس باشید. مشاوره اولیه کاملاً رایگان است.
              </p>

              <div className={styles.methods}>
                <a href={SITE.phoneHref} className={styles.method}>
                  <span className={styles.methodIcon}>
                    <Icon name="phone" />
                  </span>
                  <div>
                    <strong>تلفن همراه</strong>
                    <span className={styles.ltr}>{SITE.phone}</span>
                  </div>
                </a>

                <a href={SITE.landlineHref} className={styles.method}>
                  <span className={styles.methodIcon}>
                    <Icon name="headset" />
                  </span>
                  <div>
                    <strong>تلفن دفتر</strong>
                    <span className={styles.ltr}>{SITE.landline}</span>
                  </div>
                </a>

                <a href={`mailto:${SITE.email}`} className={styles.method}>
                  <span className={styles.methodIcon}>
                    <Icon name="mail" />
                  </span>
                  <div>
                    <strong>ایمیل</strong>
                    <span className={styles.ltr}>{SITE.email}</span>
                  </div>
                </a>

                <div className={styles.method}>
                  <span className={styles.methodIcon}>
                    <Icon name="pin" />
                  </span>
                  <div>
                    <strong>آدرس دفتر</strong>
                    <span>{SITE.address}</span>
                  </div>
                </div>

                <div className={styles.method}>
                  <span className={styles.methodIcon}>
                    <Icon name="clock" />
                  </span>
                  <div>
                    <strong>ساعات کاری</strong>
                    <span>{SITE.hours}</span>
                  </div>
                </div>
              </div>

              <a href={mapUrl} target="_blank" rel="noopener noreferrer" className={styles.map} aria-label="مشاهده موقعیت دفتر روی نقشه">
                <span className={styles.pin} aria-hidden="true">
                  <Icon name="pin" />
                </span>
                <span className={styles.mapLabel}>مشاهده روی نقشه</span>
              </a>
            </div>

            <ContactForm />
          </div>
        </div>
      </section>

      <section className="sectionSoft" aria-labelledby="contact-faq-title">
        <div className="container">
          <SectionHeading
            eyebrow="سوالات پرتکرار"
            icon="doc"
            title={<span id="contact-faq-title">پاسخ سوالات رایج شما</span>}
            text="اگر پاسخ سوال خود را پیدا نکردید، با ما تماس بگیرید تا راهنمایی‌تان کنیم."
          />
          <Faq items={faqs} />
        </div>
      </section>
    </>
  );
}
