import Link from "next/link";
import Hero from "@/components/home/Hero";
import FeaturedShowcase from "@/components/home/FeaturedShowcase";
import Cities from "@/components/home/Cities";
import SectionHeading from "@/components/ui/SectionHeading";
import ServiceCard from "@/components/ui/ServiceCard";
import Steps from "@/components/ui/Steps";
import Testimonials from "@/components/ui/Testimonials";
import CtaBanner from "@/components/ui/CtaBanner";
import Icon from "@/components/ui/Icon";
import { services } from "@/lib/data";
import styles from "./home.module.css";

export default function HomePage() {
  return (
    <>
      <Hero />

      <FeaturedShowcase />

      <section className="sectionSoft" aria-labelledby="home-services-title">
        <div className="container">
          <SectionHeading
            eyebrow="خدمات املاک دهدشت"
            icon="layers"
            title={<span id="home-services-title">هر آنچه برای یک معامله مطمئن نیاز دارید</span>}
            text="از پیدا کردن ملک مناسب تا تنظیم قرارداد و تحویل کلید، در همه مراحل کنار شما هستیم."
          />

          <div className={styles.servicesGrid}>
            {services.map((service, index) => (
              <ServiceCard key={service.slug} service={service} index={index} />
            ))}
          </div>

          <div className={styles.moreWrap}>
            <Link href="/services" className={`glassBtn ${styles.moreBtn}`}>
              مشاهده جزئیات خدمات
              <Icon name="arrow-left" />
            </Link>
          </div>
        </div>
      </section>

      <Cities />

      <section className="section" aria-labelledby="home-steps-title">
        <div className="container">
          <SectionHeading
            eyebrow="مسیر ساده تا خانه جدید"
            icon="check"
            title={<span id="home-steps-title">در چهار قدم ساده به خانه دلخواه برسید</span>}
            text="فرآیند خرید، فروش یا اجاره ملک با املاک دهدشت شفاف، سریع و بدون دردسر است."
          />
          <Steps />
        </div>
      </section>

      <section className="sectionSoft" aria-label="نظرات مشتریان">
        <Testimonials />
      </section>

      <section className={`section ${styles.ctaSection}`}>
        <CtaBanner
          title="به دنبال خرید یا فروش ملک در دهدشت هستید؟"
          text="همین حالا با کارشناسان املاک دهدشت تماس بگیرید و مشاوره رایگان دریافت کنید."
          primary={{ href: "/listings", label: "مشاهده آگهی‌ها", icon: "search" }}
          secondary={{ href: "/contact", label: "تماس با ما" }}
        />
      </section>
    </>
  );
}
