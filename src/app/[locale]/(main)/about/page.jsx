import AboutHero from "@/components/about/AboutHero";
import BusinessOverview from "@/components/about/BusinessOverview";
import CompanyPhilosophy from "@/components/about/CompanyPhilosophy";
import CompanyStory from "@/components/about/CompanyStory";
import CorporateIdentity from "@/components/about/CorporateIdentity";
import FutureDirection from "@/components/about/FutureDirection";

export const metadata = {
  title: "About Us | ORVESTA GLOBAL COMPANY",
  description:
    "Learn about ORVESTA GLOBAL COMPANY, our corporate identity, business philosophy and long-term direction.",
};

const AboutPage = () => {
  return (
    <div>
      <AboutHero />
      <CompanyStory />
      <CompanyPhilosophy />
      <CorporateIdentity />
      <BusinessOverview />
      <FutureDirection />
    </div>
  );
};

export default AboutPage;
