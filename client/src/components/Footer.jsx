import { useTranslation } from "react-i18next";
import { Link } from "wouter";
import { Instagram, Facebook } from "lucide-react";
import { SiX } from "react-icons/si";
import { Input } from "@/components/ui/input.jsx";
import { Button } from "@/components/ui/button.jsx";
import logoImage from "@assets/PhotoshopExtension_Image_(2)_1765978222267.png";

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: SiX, href: "#", label: "X" },
];

const navLinks = [
  { key: "home", href: "#home" },
  { key: "products", href: "#products" },
  { key: "about", href: "#about" },
  { key: "contact", href: "#contact" },
];

export function Footer() {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language.startsWith("pl") ? "pl" : "en";

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-6 py-12 lg:py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div className="lg:col-span-1">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("#home");
              }}
              className="inline-flex mb-3"
              data-testid="link-footer-logo"
            >
              <div className="flex items-center justify-center bg-white rounded-lg h-16 px-3">
                <img 
                  src={logoImage} 
                  alt="Ryby z Mazur" 
                  className="h-12 w-auto"
                />
              </div>
            </a>
            <p className="text-xs text-muted-foreground mb-2" data-testid="text-company-name">
              Ryby z Mazur Sp. z o.o.
            </p>
            <p
              className="text-muted-foreground text-sm leading-relaxed"
              data-testid="text-footer-tagline"
            >
              {currentLang === "pl" 
                ? "Przetwórstwo i dystrybucja ryb słodkowodnych" 
                : "Freshwater fish sourcing and processing"}
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">
              {t("footer.quickLinks")}
            </h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.key}>
                  {link.isPage ? (
                    <Link
                      href={`/${currentLang}${link.href}`}
                      className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                      data-testid={`link-footer-${link.key}`}
                    >
                      {t(`nav.${link.key}`)}
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(link.href);
                      }}
                      className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                      data-testid={`link-footer-${link.key}`}
                    >
                      {t(`nav.${link.key}`)}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">
              {t("footer.connect")}
            </h4>
            <div className="flex gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                  data-testid={`link-social-${label.toLowerCase()}`}
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">
              {t("footer.newsletter.title")}
            </h4>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex gap-2"
            >
              <Input
                type="email"
                placeholder={t("footer.newsletter.placeholder")}
                className="flex-1"
                data-testid="input-newsletter-email"
              />
              <Button type="submit" data-testid="button-newsletter-submit">
                {t("footer.newsletter.button")}
              </Button>
            </form>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-muted-foreground text-sm" data-testid="text-copyright">
              &copy; {new Date().getFullYear()} Ryby z Mazur. {t("footer.copyright")}
            </p>
            <div className="flex gap-6">
              <a
                href="#"
                className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                data-testid="link-privacy"
              >
                {t("footer.privacy")}
              </a>
              <a
                href="#"
                className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                data-testid="link-terms"
              >
                {t("footer.terms")}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
