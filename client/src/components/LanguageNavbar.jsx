import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useLocation, Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button.jsx";
import { useTheme } from "./ThemeProvider.jsx";
import logoImage from "@assets/PhotoshopExtension_Image_(2)_1765978222267.png";

const navItems = [
  { key: "home", href: "#home" },
  { key: "products", href: "#products" },
  { key: "catalog", href: "/catalog", isPage: true },
  { key: "about", href: "#about" },
  { key: "contact", href: "#contact" },
];

export function LanguageNavbar() {
  const { t, i18n } = useTranslation();
  const { theme, toggleTheme } = useTheme();
  const [, setLocation] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const currentLang = i18n.language.startsWith("pl") ? "pl" : "en";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const switchLanguage = (lang) => {
    i18n.changeLanguage(lang);
    localStorage.setItem("i18nextLng", lang);
    setLocation(`/${lang}`);
  };

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-background/95 backdrop-blur-md border-b border-border shadow-sm"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <nav className="flex items-center justify-between gap-4 h-[60px] lg:h-[72px]">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("#home");
              }}
              className="flex items-center h-full"
              data-testid="link-logo"
            >
              <div className="flex items-center justify-center bg-white rounded-lg h-12 px-2.5">
                <img 
                  src={logoImage} 
                  alt="Ryby z Mazur" 
                  className="h-9 w-auto"
                />
              </div>
            </a>

            <div className="hidden lg:flex items-center gap-8">
              {navItems.map((item) =>
                item.isPage ? (
                  <Link
                    key={item.key}
                    href={`/${currentLang}${item.href}`}
                    className={`text-sm font-medium transition-colors hover:opacity-80 ${
                      isScrolled ? "text-foreground" : "text-white"
                    }`}
                    data-testid={`link-nav-${item.key}`}
                  >
                    {t(`nav.${item.key}`)}
                  </Link>
                ) : (
                  <a
                    key={item.key}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.href);
                    }}
                    className={`text-sm font-medium transition-colors hover:opacity-80 ${
                      isScrolled ? "text-foreground" : "text-white"
                    }`}
                    data-testid={`link-nav-${item.key}`}
                  >
                    {t(`nav.${item.key}`)}
                  </a>
                )
              )}
            </div>

            <div className="flex items-center gap-2">
              <div className="flex items-center border border-border rounded-md overflow-hidden">
                <button
                  onClick={() => switchLanguage("en")}
                  className={`px-3 py-1.5 text-sm font-medium transition-colors ${
                    currentLang === "en"
                      ? "bg-primary text-primary-foreground"
                      : isScrolled
                      ? "text-foreground hover:bg-muted"
                      : "text-white hover:bg-white/10"
                  }`}
                  data-testid="button-lang-en"
                  aria-label="Switch to English"
                >
                  EN
                </button>
                <button
                  onClick={() => switchLanguage("pl")}
                  className={`px-3 py-1.5 text-sm font-medium transition-colors ${
                    currentLang === "pl"
                      ? "bg-primary text-primary-foreground"
                      : isScrolled
                      ? "text-foreground hover:bg-muted"
                      : "text-white hover:bg-white/10"
                  }`}
                  data-testid="button-lang-pl"
                  aria-label="Switch to Polish"
                >
                  PL
                </button>
              </div>

              <Button
                size="icon"
                variant="ghost"
                onClick={toggleTheme}
                className={isScrolled ? "" : "text-white hover:bg-white/10"}
                data-testid="button-theme-toggle"
                aria-label="Toggle theme"
              >
                {theme === "light" ? (
                  <Moon className="w-5 h-5" />
                ) : (
                  <Sun className="w-5 h-5" />
                )}
              </Button>

              <Button
                size="icon"
                variant="ghost"
                className={`lg:hidden ${isScrolled ? "" : "text-white hover:bg-white/10"}`}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                data-testid="button-mobile-menu"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </Button>
            </div>
          </nav>
        </div>
      </motion.header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-16 lg:top-20 left-0 right-0 z-40 bg-background border-b border-border lg:hidden"
          >
            <div className="max-w-7xl mx-auto px-6 py-4">
              <div className="flex flex-col gap-2">
                {navItems.map((item) =>
                  item.isPage ? (
                    <Link
                      key={item.key}
                      href={`/${currentLang}${item.href}`}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="py-3 text-base font-medium text-foreground hover:text-primary transition-colors"
                      data-testid={`link-mobile-nav-${item.key}`}
                    >
                      {t(`nav.${item.key}`)}
                    </Link>
                  ) : (
                    <a
                      key={item.key}
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(item.href);
                      }}
                      className="py-3 text-base font-medium text-foreground hover:text-primary transition-colors"
                      data-testid={`link-mobile-nav-${item.key}`}
                    >
                      {t(`nav.${item.key}`)}
                    </a>
                  )
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
