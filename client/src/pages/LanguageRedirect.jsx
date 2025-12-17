import { useEffect } from "react";
import { useLocation } from "wouter";
import { Fish } from "lucide-react";

export default function LanguageRedirect() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    const savedLang = localStorage.getItem("i18nextLng");
    if (savedLang) {
      const lang = savedLang.startsWith("pl") ? "pl" : "en";
      setLocation(`/${lang}`, { replace: true });
      return;
    }

    const browserLang = navigator.language || navigator.userLanguage || "en";
    const lang = browserLang.startsWith("pl") ? "pl" : "en";
    localStorage.setItem("i18nextLng", lang);
    setLocation(`/${lang}`, { replace: true });
  }, [setLocation]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center">
        <Fish className="w-12 h-12 mx-auto text-primary animate-pulse" />
        <p className="mt-4 text-muted-foreground">Loading...</p>
      </div>
    </div>
  );
}
