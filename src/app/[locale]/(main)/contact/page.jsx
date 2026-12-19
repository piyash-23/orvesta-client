import ContactHero from "./components/ContactHero";
import ContactDetails from "./components/ContactDetails";
import ContactForm from "./components/ContactForm";

export default function ContactPage() {
  return (
    <main className="overflow-hidden bg-white text-[#10294A]">
      <ContactHero />
      <ContactDetails />
      <ContactForm />
    </main>
  );
}
