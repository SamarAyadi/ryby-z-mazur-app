import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { LanguageNavbar } from "@/components/LanguageNavbar.jsx";
import { Hero } from "@/components/Hero.jsx";
import { Products } from "@/components/Products.jsx";
import { About } from "@/components/About.jsx";
import { InteractiveMap } from "@/components/InteractiveMap.jsx";
import { ContactForm } from "@/components/ContactForm.jsx";
import { MapLocation } from "@/components/MapLocation.jsx";
import { Footer } from "@/components/Footer.jsx";
import { ScrollToTop } from "@/components/ScrollToTop.jsx";

export default function LandingPage({ lang }) {
  const { i18n } = useTranslation();

  useEffect(() => {
    if (lang && lang !== i18n.language) {
      i18n.changeLanguage(lang);
    }
  }, [lang, i18n]);

  useEffect(() => {
    document.documentElement.lang = i18n.language.startsWith("pl") ? "pl" : "en";
  }, [i18n.language]);

  return (
    <div className="min-h-screen bg-background">
      <LanguageNavbar />
      <main>
        <Hero />
        <Products />
        <About />
        <InteractiveMap />
        <ContactForm />
        <MapLocation />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
