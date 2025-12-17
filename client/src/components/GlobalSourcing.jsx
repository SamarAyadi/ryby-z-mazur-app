import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Globe } from "lucide-react";
import infographicImage from "@assets/generated_images/canada_great_lakes_to_poland_map.png";

export function GlobalSourcing() {
  const { t } = useTranslation();

  return (
    <section id="sourcing" className="py-16 bg-background" data-testid="section-sourcing">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <Globe className="h-6 w-6 text-amber-600" />
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground" data-testid="text-sourcing-title">
              {t("sourcing.title")}
            </h2>
          </div>
          <p className="text-muted-foreground max-w-2xl mx-auto" data-testid="text-sourcing-subtitle">
            {t("sourcing.subtitle")}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full rounded-lg overflow-hidden shadow-lg border border-border"
        >
          <img
            src={infographicImage}
            alt={t("sourcing.imageAlt")}
            className="w-full h-auto object-cover"
            data-testid="img-sourcing-infographic"
          />
        </motion.div>
      </div>
    </section>
  );
}
