import { useState, useMemo, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useQuery } from "@tanstack/react-query";
import { useRoute } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Filter, X, Grid3X3, List } from "lucide-react";
import { Input } from "@/components/ui/input.jsx";
import { Button } from "@/components/ui/button.jsx";
import { Badge } from "@/components/ui/badge.jsx";
import { Card, CardContent } from "@/components/ui/card.jsx";
import { AspectRatio } from "@/components/ui/aspect-ratio.jsx";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select.jsx";
import { LanguageNavbar } from "@/components/LanguageNavbar.jsx";
import { Footer } from "@/components/Footer.jsx";

import snackiImage from "@assets/SUSZONE_RYBY_'_SNACKI_Z_ŁOSOSIA_I_PSTRĄGA_'_1764878429190.png";
import salcesonImage from "@assets/GARMAŻERKA_RYBY_'SALCESON'_(2)_(1)_1764878468795.png";
import wegorzImage from "@assets/WĘDZONE_RYBY_'WĘGORZ_'_(2)_1764878533637.png";
import szynkaImage from "@assets/GARMAŻERKA_RYBY_'SZYNKA'_(6)_1764878608516.png";
import pstragImage from "@assets/WĘDZONE_RYBY_'PSTRĄG_DZWONKA'_1_1764878625900.png";
import marlinImage from "@assets/WĘDZONA_RYBY_'MARLIN_POLĘDWICA_WĘDZONA_NA_ZIMNO'_1764878815974.png";
import sumImage from "@assets/GARMAŻERKA_RYBY_'SUM_W_GALARECIE'_(1)_1764878515566.png";
import pstragDzwonka2Image from "@assets/WĘDZONE_RYBY_'PSTRĄG_DZWONKA'_3_1764878707972.png";
import suszoneImage from "@assets/SUSZONE_RYBY_LUZ_1764878692595.png";
import filetImage from "@assets/PSTRĄG_FILET_PIECZONY_1764878676149.png";

const imageMap = {
  "/assets/snacki.png": snackiImage,
  "/assets/salceson.png": salcesonImage,
  "/assets/wegorz.png": wegorzImage,
  "/assets/szynka.png": szynkaImage,
  "/assets/pstrag.png": pstragImage,
  "/assets/marlin.png": marlinImage,
  "/assets/sum.png": sumImage,
  "/assets/pstrag2.png": pstragDzwonka2Image,
  "/assets/suszone.png": suszoneImage,
  "/assets/filet.png": filetImage,
};

const categories = [
  "all",
  "snacki",
  "garmazerka",
  "wedzone",
  "suszone",
];

export default function ProductCatalog() {
  const { t, i18n } = useTranslation();
  const [matchEn] = useRoute("/en/catalog");
  const [matchPl] = useRoute("/pl/catalog");
  const currentLang = i18n.language.startsWith("pl") ? "pl" : "en";
  
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [viewMode, setViewMode] = useState("grid");

  useEffect(() => {
    if (matchEn && i18n.language !== "en") {
      i18n.changeLanguage("en");
    } else if (matchPl && i18n.language !== "pl") {
      i18n.changeLanguage("pl");
    }
  }, [matchEn, matchPl, i18n]);

  const { data: productsData, isLoading } = useQuery({
    queryKey: ["/api/products"],
  });

  const products = productsData?.data || [];

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === "all" || product.category === selectedCategory;
      
      const name = currentLang === "pl" ? product.namePl : product.nameEn;
      const description =
        currentLang === "pl" ? product.descriptionPl : product.descriptionEn;
      const matchesSearch =
        searchQuery === "" ||
        name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        description.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [products, selectedCategory, searchQuery, currentLang]);

  const formatPrice = (price) => {
    if (!price) return "";
    return new Intl.NumberFormat(currentLang === "pl" ? "pl-PL" : "en-US", {
      style: "currency",
      currency: currentLang === "pl" ? "PLN" : "USD",
    }).format(price / 100);
  };

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
  };

  const hasActiveFilters = searchQuery !== "" || selectedCategory !== "all";

  return (
    <div className="min-h-screen bg-background">
      <LanguageNavbar />
      
      <main className="pt-20 lg:pt-24">
        <section className="py-12 lg:py-16 bg-card border-b border-border">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center mb-8"
            >
              <h1
                className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4"
                data-testid="text-catalog-title"
              >
                {t("catalog.title")}
              </h1>
              <p
                className="text-muted-foreground text-lg max-w-2xl mx-auto"
                data-testid="text-catalog-subtitle"
              >
                {t("catalog.subtitle")}
              </p>
            </motion.div>

            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="relative w-full md:w-80">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder={t("catalog.searchPlaceholder")}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                  data-testid="input-catalog-search"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-center md:justify-end">
                <Select
                  value={selectedCategory}
                  onValueChange={setSelectedCategory}
                >
                  <SelectTrigger
                    className="w-40"
                    data-testid="select-category"
                  >
                    <Filter className="w-4 h-4 mr-2" />
                    <SelectValue placeholder={t("catalog.allCategories")} />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem
                        key={category}
                        value={category}
                        data-testid={`option-category-${category}`}
                      >
                        {t(`catalog.categories.${category}`)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <div className="flex border border-border rounded-md overflow-hidden">
                  <Button
                    size="icon"
                    variant={viewMode === "grid" ? "secondary" : "ghost"}
                    onClick={() => setViewMode("grid")}
                    data-testid="button-view-grid"
                    aria-label="Grid view"
                  >
                    <Grid3X3 className="w-4 h-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant={viewMode === "list" ? "secondary" : "ghost"}
                    onClick={() => setViewMode("list")}
                    data-testid="button-view-list"
                    aria-label="List view"
                  >
                    <List className="w-4 h-4" />
                  </Button>
                </div>

                {hasActiveFilters && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={clearFilters}
                    data-testid="button-clear-filters"
                  >
                    <X className="w-4 h-4 mr-2" />
                    {t("catalog.clearFilters")}
                  </Button>
                )}
              </div>
            </div>

            {hasActiveFilters && (
              <div className="mt-4 flex items-center gap-2 flex-wrap">
                <span className="text-sm text-muted-foreground">
                  {t("catalog.activeFilters")}:
                </span>
                {searchQuery && (
                  <Badge variant="secondary" data-testid="badge-filter-search">
                    "{searchQuery}"
                    <button
                      onClick={() => setSearchQuery("")}
                      className="ml-1"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                )}
                {selectedCategory !== "all" && (
                  <Badge variant="secondary" data-testid="badge-filter-category">
                    {t(`catalog.categories.${selectedCategory}`)}
                    <button
                      onClick={() => setSelectedCategory("all")}
                      className="ml-1"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                )}
              </div>
            )}
          </div>
        </section>

        <section className="py-12 lg:py-16">
          <div className="max-w-7xl mx-auto px-6">
            {isLoading ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <Card key={i} className="animate-pulse">
                    <CardContent className="p-0">
                      <div className="aspect-video bg-muted rounded-t-md" />
                      <div className="p-6 space-y-3">
                        <div className="h-6 bg-muted rounded w-3/4" />
                        <div className="h-4 bg-muted rounded" />
                        <div className="h-4 bg-muted rounded w-2/3" />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : filteredProducts.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-16"
              >
                <p
                  className="text-muted-foreground text-lg"
                  data-testid="text-no-products"
                >
                  {t("catalog.noProducts")}
                </p>
                <Button
                  variant="outline"
                  onClick={clearFilters}
                  className="mt-4"
                  data-testid="button-reset-filters"
                >
                  {t("catalog.resetFilters")}
                </Button>
              </motion.div>
            ) : (
              <AnimatePresence mode="wait">
                <motion.div
                  key={viewMode}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className={
                    viewMode === "grid"
                      ? "grid md:grid-cols-2 lg:grid-cols-3 gap-6"
                      : "flex flex-col gap-4"
                  }
                >
                  {filteredProducts.map((product, index) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                    >
                      {viewMode === "grid" ? (
                        <Card
                          className="group overflow-visible hover-elevate transition-all duration-300"
                          data-testid={`card-catalog-product-${product.slug}`}
                        >
                          <CardContent className="p-0">
                            <div className="overflow-hidden rounded-t-md">
                              <AspectRatio ratio={16 / 9}>
                                <img
                                  src={imageMap[product.imageUrl] || product.imageUrl}
                                  alt={
                                    currentLang === "pl"
                                      ? product.namePl
                                      : product.nameEn
                                  }
                                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                  data-testid={`img-catalog-product-${product.slug}`}
                                />
                              </AspectRatio>
                            </div>
                            <div className="p-6">
                              <div className="flex items-start justify-between gap-2 mb-2">
                                <h3
                                  className="font-serif text-xl font-semibold text-foreground"
                                  data-testid={`text-catalog-product-name-${product.slug}`}
                                >
                                  {currentLang === "pl"
                                    ? product.namePl
                                    : product.nameEn}
                                </h3>
                                {product.featured && (
                                  <Badge
                                    variant="default"
                                    className="shrink-0"
                                    data-testid={`badge-featured-${product.slug}`}
                                  >
                                    {t("catalog.featured")}
                                  </Badge>
                                )}
                              </div>
                              <p
                                className="text-muted-foreground text-sm leading-relaxed mb-4"
                                data-testid={`text-catalog-product-desc-${product.slug}`}
                              >
                                {currentLang === "pl"
                                  ? product.descriptionPl
                                  : product.descriptionEn}
                              </p>
                              {product.price && (
                                <p
                                  className="font-semibold text-lg text-primary"
                                  data-testid={`text-catalog-product-price-${product.slug}`}
                                >
                                  {formatPrice(product.price)}
                                </p>
                              )}
                            </div>
                          </CardContent>
                        </Card>
                      ) : (
                        <Card
                          className="overflow-visible hover-elevate transition-all duration-300"
                          data-testid={`card-catalog-product-list-${product.slug}`}
                        >
                          <CardContent className="p-0">
                            <div className="flex flex-col md:flex-row">
                              <div className="md:w-64 flex-shrink-0 overflow-hidden rounded-t-md md:rounded-l-md md:rounded-tr-none">
                                <img
                                  src={imageMap[product.imageUrl] || product.imageUrl}
                                  alt={
                                    currentLang === "pl"
                                      ? product.namePl
                                      : product.nameEn
                                  }
                                  className="w-full h-48 md:h-full object-cover"
                                />
                              </div>
                              <div className="flex-1 p-6">
                                <div className="flex items-start justify-between gap-2 mb-2">
                                  <h3 className="font-serif text-xl font-semibold text-foreground">
                                    {currentLang === "pl"
                                      ? product.namePl
                                      : product.nameEn}
                                  </h3>
                                  {product.featured && (
                                    <Badge variant="default" className="shrink-0">
                                      {t("catalog.featured")}
                                    </Badge>
                                  )}
                                </div>
                                <p className="text-muted-foreground leading-relaxed mb-4">
                                  {currentLang === "pl"
                                    ? product.descriptionPl
                                    : product.descriptionEn}
                                </p>
                                <div className="flex items-center justify-between">
                                  <Badge variant="secondary">
                                    {t(`catalog.categories.${product.category}`)}
                                  </Badge>
                                  {product.price && (
                                    <p className="font-semibold text-lg text-primary">
                                      {formatPrice(product.price)}
                                    </p>
                                  )}
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      )}
                    </motion.div>
                  ))}
                </motion.div>
              </AnimatePresence>
            )}

            <div className="mt-8 text-center">
              <p className="text-muted-foreground" data-testid="text-results-count">
                {t("catalog.showing", { count: filteredProducts.length })}
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
