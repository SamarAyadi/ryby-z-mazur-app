import { useTranslation } from "react-i18next";
import { MapPin } from "lucide-react";

export function MapLocation() {
  const { t } = useTranslation();

  return (
    <section id="location" className="py-16 bg-muted/30" data-testid="section-location">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <MapPin className="h-6 w-6 text-amber-600" />
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground" data-testid="text-location-title">
              {t("location.title")}
            </h2>
          </div>
          <p className="text-muted-foreground max-w-2xl mx-auto" data-testid="text-location-address">
            Sędki 4B, 19-300 Ełk, Poland
          </p>
        </div>
        
        <div className="w-full rounded-lg overflow-hidden shadow-lg border border-border">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2378.5!2d22.3457!3d53.8289!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x46e11d8e8e8e8e8e%3A0x1234567890abcdef!2zU8SZZGtpIDRCLCAxOS0zMDAgRcWCaw!5e0!3m2!1spl!2spl!4v1702000000000!5m2!1spl!2spl"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title={t("location.title")}
            className="w-full"
            data-testid="map-iframe"
          />
        </div>
      </div>
    </section>
  );
}
