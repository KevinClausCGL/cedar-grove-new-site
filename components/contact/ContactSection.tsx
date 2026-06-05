import { ContactForm } from "@/components/contact/ContactForm";
import { ContactInfo } from "@/components/contact/ContactInfo";

export function ContactSection() {
  return (
    <section className="section-padding section-overlap-top bg-cream">
      <div className="container-content">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start lg:gap-16">
          <ContactInfo />
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
