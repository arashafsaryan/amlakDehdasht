import PageHeader from "@/components/ui/PageHeader";
import SectionHeading from "@/components/ui/SectionHeading";
import ServiceCard from "@/components/ui/ServiceCard";
import Steps from "@/components/ui/Steps";
import CtaBanner from "@/components/ui/CtaBanner";
import { services } from "@/lib/data";
import styles from "./services.module.css";

export const metadata = {
  title: "خدمات ما | خرید، فروش، رهن و اجاره و کارشناسی ملک",
  description:
    "خدمات املاک دهدشت: خرید و فروش ملک، رهن و اجاره، مشاوره سرمایه‌گذاری و کارشناسی ارزش ملک در دهدشت و استان کهگیلویه و بویراحمد.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="خدمات ما"
        icon="layers"
        title={
          <>
            خدمات کامل املاک، از <span className="textGradient">جستجو</span> تا تحویل کلید
          </>
        }
        text="در هر مرحله از خرید، فروش، رهن و اجاره ملک کنار شما هستیم. خدمات ما شفاف، سریع و بر اساس نیاز واقعی شما طراحی شده است."
        breadcrumb={[{ label: "خدمات ما" }]}
      />

      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="services-list-title">
        <div className="container">
          <SectionHeading
            eyebrow="تخصص ما"
            icon="sparkles"
            title={<span id="services-list-title">چهار خدمت اصلی املاک دهدشت</span>}
            text="هر خدمت را با جزئیات کامل بخوانید و برای شروع مشاوره رایگان با ما تماس بگیرید."
          />

          <div className={styles.servicesGrid}>
            {services.map((service, index) => (
              <div key={service.slug} id={service.slug} className={styles.anchor}>
                <ServiceCard service={service} index={index} detailed />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sectionSoft" aria-labelledby="services-steps-title">
        <div className="container">
          <SectionHeading
            eyebrow="فرآیند کار"
            icon="check"
            title={<span id="services-steps-title">معامله با ما فقط چهار قدم دارد</span>}
            text="در هر قدم، مشاور اختصاصی شما را راهنمایی می‌کند تا بدون نگرانی تصمیم بگیرید."
          />
          <Steps />
        </div>
      </section>

      <section className={`section ${styles.ctaSection}`}>
        <CtaBanner
          title="نمی‌دانید از کجا شروع کنید؟"
          text="با کارشناسان ما تماس بگیرید تا بر اساس بودجه و نیازتان بهترین مسیر را پیدا کنیم."
          primary={{ href: "/contact", label: "درخواست مشاوره رایگان", icon: "headset" }}
          secondary={{ href: "/listings", label: "مشاهده آگهی‌ها" }}
        />
      </section>
    </>
  );
}
