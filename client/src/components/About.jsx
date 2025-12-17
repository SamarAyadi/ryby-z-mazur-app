import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge.jsx";
import { Award, Clock, Leaf } from "lucide-react";
import aboutImage from "@assets/generated_images/about_section_smokehouse_image.png";

export function About() {
  const { t } = useTranslation();

  const badges = [
    { key: "established", icon: Clock },
    { key: "artisan", icon: Award },
    { key: "sustainable", icon: Leaf },
  ];

  return (
    <section id="about" className="py-16 lg:py-24 bg-card">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="order-2 lg:order-1"
          >
            <div className="relative">
              <img
                src={aboutImage}
                alt="Traditional smokehouse craftsmanship"
                className="w-full rounded-2xl shadow-lg"
                data-testid="img-about"
              />
              <div className="absolute -bottom-4 -right-4 lg:-bottom-6 lg:-right-6 bg-primary text-primary-foreground px-6 py-3 rounded-lg shadow-lg">
                <span className="font-serif text-lg lg:text-xl font-semibold">
                  {t("about.badges.established")}
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="order-1 lg:order-2"
          >
            <span className="text-primary font-medium text-sm uppercase tracking-wider">
              {t("about.subtitle")}
            </span>
            <h2
              className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground mt-2 mb-6"
              data-testid="text-about-title"
            >
              {t("about.title")}
            </h2>

            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p data-testid="text-about-story">{t("about.story")}</p>
              <p data-testid="text-about-tradition">{t("about.tradition")}</p>
              <p data-testid="text-about-quality">{t("about.quality")}</p>
            </div>

            <div className="flex flex-wrap gap-3 mt-8">
              {badges.map(({ key, icon: Icon }) => (
                <Badge
                  key={key}
                  variant="secondary"
                  className="px-4 py-2 text-sm font-medium gap-2"
                  data-testid={`badge-${key}`}
                >
                  <Icon className="w-4 h-4" />
                  {t(`about.badges.${key}`)}
                </Badge>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
