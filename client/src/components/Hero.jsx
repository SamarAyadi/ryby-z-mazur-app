import { useState, useEffect, useCallback, useRef } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button.jsx";

import smokedFishImg from "@assets/generated_images/hero_smokehouse_interior.png";
import marinatedFishImg from "@assets/generated_images/marinated_fish_in_glass_jars.png";
import freshFishImg from "@assets/generated_images/fresh_fish_on_ice.png";
import frozenFishImg from "@assets/generated_images/frozen_fish_products.png";
import preparedFishImg from "@assets/generated_images/prepared_fish_dishes_plated.png";
import seafoodImg from "@assets/generated_images/seafood_assortment_premium_style.png";

const slides = [
  {
    id: 1,
    image: smokedFishImg,
    titlePl: "Ryby tradycyjnie wędzone",
    titleEn: "Traditional Smoked Fish",
    subtitlePl: "Nasza firma od lat zajmuje się produkcją ryb wędzonych metodą tradycyjną, przy wykorzystaniu drewna bukowego, olchowego i drzew owocowych.",
    subtitleEn: "Our company has been producing smoked fish for years using traditional methods with beech, alder, and fruit tree wood.",
  },
  {
    id: 2,
    image: marinatedFishImg,
    titlePl: "Ryby marynowane w słoikach",
    titleEn: "Marinated Fish in Jars",
  },
  {
    id: 3,
    image: freshFishImg,
    titlePl: "Ryby świeże",
    titleEn: "Fresh Fish",
  },
  {
    id: 4,
    image: frozenFishImg,
    titlePl: "Ryby mrożone",
    titleEn: "Frozen Fish",
  },
  {
    id: 5,
    image: preparedFishImg,
    titlePl: "Rybne wyroby garmażeryjne",
    titleEn: "Prepared Fish Dishes",
  },
  {
    id: 6,
    image: seafoodImg,
    titlePl: "Owoce morza",
    titleEn: "Seafood",
  },
];

const AUTOPLAY_INTERVAL = 5000;

export function Hero() {
  const { t, i18n } = useTranslation();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const autoplayRef = useRef(null);

  const currentLang = i18n.language.startsWith("pl") ? "pl" : "en";
  const minSwipeDistance = 50;

  const startAutoplay = useCallback(() => {
    if (autoplayRef.current) {
      clearInterval(autoplayRef.current);
    }
    autoplayRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, AUTOPLAY_INTERVAL);
  }, []);

  const stopAutoplay = useCallback(() => {
    if (autoplayRef.current) {
      clearInterval(autoplayRef.current);
      autoplayRef.current = null;
    }
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    if (!isPaused) startAutoplay();
  }, [isPaused, startAutoplay]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    if (!isPaused) startAutoplay();
  }, [isPaused, startAutoplay]);

  const goToSlide = useCallback((index) => {
    setCurrentSlide(index);
    if (!isPaused) startAutoplay();
  }, [isPaused, startAutoplay]);

  useEffect(() => {
    if (isPaused) {
      stopAutoplay();
      return;
    }
    
    startAutoplay();

    return () => stopAutoplay();
  }, [isPaused, startAutoplay, stopAutoplay]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowLeft") {
        prevSlide();
      } else if (e.key === "ArrowRight") {
        nextSlide();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSlide, prevSlide]);

  const onTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      nextSlide();
    } else if (isRightSwipe) {
      prevSlide();
    }
  };

  const scrollToProducts = () => {
    const element = document.querySelector("#products");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const currentSlideData = slides[currentSlide];

  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      role="region"
      aria-label="Hero carousel"
      aria-roledescription="carousel"
    >
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
            index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
          style={{
            backgroundImage: `url(${slide.image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
          role="group"
          aria-roledescription="slide"
          aria-label={`Slide ${index + 1} of ${slides.length}`}
          aria-hidden={index !== currentSlide}
        />
      ))}

      <div className="absolute inset-0 bg-black/50 z-20" />

      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30 z-20" />

      <div className="relative z-30 min-h-screen flex items-center">
        <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mb-6"
            >
              <span className="inline-block px-4 py-1.5 rounded-sm bg-amber-500/15 border border-amber-500/40 text-amber-400 text-xs font-medium tracking-[0.2em] uppercase">
                {t("hero.badge")}
              </span>
            </motion.div>

            <AnimatePresence mode="wait">
              <motion.h1
                key={currentSlide}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-[1.1] tracking-tight"
                data-testid="text-hero-title"
              >
                {currentLang === "pl" ? currentSlideData.titlePl : currentSlideData.titleEn}
              </motion.h1>
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <motion.p
                key={`subtitle-${currentSlide}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="text-base sm:text-lg md:text-xl text-white/80 mb-10 max-w-xl leading-relaxed font-light"
                data-testid="text-hero-subtitle"
              >
                {currentSlideData.subtitlePl || currentSlideData.subtitleEn
                  ? (currentLang === "pl" ? currentSlideData.subtitlePl : currentSlideData.subtitleEn)
                  : t("hero.subtitle")}
              </motion.p>
            </AnimatePresence>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <Button
                size="lg"
                onClick={scrollToProducts}
                className="bg-amber-500 hover:bg-amber-400 text-black font-semibold px-8 py-6 text-base tracking-wide shadow-lg shadow-amber-500/20 transition-all duration-300"
                data-testid="button-hero-cta"
              >
                {currentLang === "pl" ? "Poznaj ofertę" : "Explore Products"}
              </Button>
            </motion.div>
          </div>
        </div>
      </div>

      <button
        onClick={prevSlide}
        className="absolute left-4 sm:left-6 lg:left-8 top-1/2 -translate-y-1/2 z-40 p-3 rounded-full bg-black/30 backdrop-blur-sm border border-white/10 text-white/70 hover:text-white hover:bg-black/50 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
        aria-label="Previous slide"
        data-testid="button-carousel-prev"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 sm:right-6 lg:right-8 top-1/2 -translate-y-1/2 z-40 p-3 rounded-full bg-black/30 backdrop-blur-sm border border-white/10 text-white/70 hover:text-white hover:bg-black/50 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
        aria-label="Next slide"
        data-testid="button-carousel-next"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      <div className="absolute bottom-24 sm:bottom-20 left-1/2 -translate-x-1/2 z-40 flex items-center gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-2 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-amber-500/50 ${
              index === currentSlide 
                ? "bg-amber-500 w-8" 
                : "bg-white/40 hover:bg-white/60 w-2"
            }`}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={index === currentSlide ? "true" : "false"}
            data-testid={`button-carousel-dot-${index}`}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-40"
      >
        <motion.button
          onClick={scrollToProducts}
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="text-white/50 hover:text-white/80 transition-colors duration-300 focus:outline-none"
          aria-label="Scroll to products"
          data-testid="button-scroll-down"
        >
          <ChevronDown className="w-8 h-8" />
        </motion.button>
      </motion.div>

      <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-background to-transparent pointer-events-none z-40" />
    </section>
  );
}
