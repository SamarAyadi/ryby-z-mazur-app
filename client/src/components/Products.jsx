import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card.jsx";
import { AspectRatio } from "@/components/ui/aspect-ratio.jsx";

import snackiImage from "@assets/SUSZONE_RYBY_'_SNACKI_Z_ŁOSOSIA_I_PSTRĄGA_'_1764878429190.png";
import salcesonImage from "@assets/GARMAŻERKA_RYBY_'SALCESON'_(2)_(1)_1764878468795.png";
import wegorzImage from "@assets/WĘDZONE_RYBY_'WĘGORZ_'_(2)_1764878533637.png";
import szynkaImage from "@assets/GARMAŻERKA_RYBY_'SZYNKA'_(6)_1764878608516.png";
import pstragImage from "@assets/WĘDZONE_RYBY_'PSTRĄG_DZWONKA'_1_1764878625900.png";
import marlinImage from "@assets/WĘDZONA_RYBY_'MARLIN_POLĘDWICA_WĘDZONA_NA_ZIMNO'_1764878815974.png";

const products = [
  { id: "snacki", image: snackiImage },
  { id: "salceson", image: salcesonImage },
  { id: "wegorz", image: wegorzImage },
  { id: "szynka", image: szynkaImage },
  { id: "pstrag", image: pstragImage },
  { id: "marlin", image: marlinImage },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

export function Products() {
  const { t } = useTranslation();

  return (
    <section id="products" className="py-16 lg:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 lg:mb-16"
        >
          <h2
            className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground mb-4"
            data-testid="text-products-title"
          >
            {t("products.title")}
          </h2>
          <p
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
            data-testid="text-products-subtitle"
          >
            {t("products.subtitle")}
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {products.map((product) => (
            <motion.div key={product.id} variants={itemVariants}>
              <Card
                className="group overflow-visible hover-elevate transition-all duration-300"
                data-testid={`card-product-${product.id}`}
              >
                <CardContent className="p-0">
                  <div className="overflow-hidden rounded-t-md">
                    <AspectRatio ratio={4 / 3}>
                      <img
                        src={product.image}
                        alt={t(`products.items.${product.id}.name`)}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        data-testid={`img-product-${product.id}`}
                      />
                    </AspectRatio>
                  </div>
                  <div className="p-6">
                    <h3
                      className="font-serif text-xl lg:text-2xl font-semibold text-foreground mb-2"
                      data-testid={`text-product-name-${product.id}`}
                    >
                      {t(`products.items.${product.id}.name`)}
                    </h3>
                    <p
                      className="text-muted-foreground leading-relaxed"
                      data-testid={`text-product-desc-${product.id}`}
                    >
                      {t(`products.items.${product.id}.description`)}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
