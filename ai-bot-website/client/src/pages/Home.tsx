import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import AnimatedBackground from "@/components/AnimatedBackground";
import PageTransition from "@/components/PageTransition";
import FadeInWhenVisible from "@/components/FadeInWhenVisible";
import { Link } from "wouter";
import { Bot, Zap, Shield, TrendingUp, ArrowRight, Sparkles } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useEasterEggs } from "@/hooks/useEasterEggs";
import { motion } from "framer-motion";

export default function Home() {
  const { t } = useLanguage();
  useEasterEggs();

  const features = [
    {
      icon: Bot,
      title: t("features.automation.title"),
      desc: t("features.automation.desc"),
    },
    {
      icon: Zap,
      title: t("features.fast.title"),
      desc: t("features.fast.desc"),
    },
    {
      icon: Shield,
      title: t("features.security.title"),
      desc: t("features.security.desc"),
    },
    {
      icon: TrendingUp,
      title: t("features.growth.title"),
      desc: t("features.growth.desc"),
    },
  ];

  return (
    <PageTransition>
      <div className="min-h-screen">
        <AnimatedBackground />
        <Navbar />

        {/* Hero Section */}
        <section className="relative pt-32 pb-20 md:pt-40 md:pb-32">
          <div className="container">
            <div className="max-w-4xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm"
              >
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-sm text-primary font-medium">
                  {t("hero.badge")}
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-b from-foreground to-foreground/70 bg-clip-text text-transparent leading-tight"
              >
                {t("hero.title")}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto"
              >
                {t("hero.subtitle")}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              >
                <Link href="/contact">
                  <Button size="lg" className="group relative overflow-hidden">
                    <span className="relative z-10 flex items-center gap-2">
                      {t("hero.cta.primary")}
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </Button>
                </Link>
                <Link href="/pricing">
                  <Button size="lg" variant="outline" className="group">
                    <span className="flex items-center gap-2">
                      {t("hero.cta.secondary")}
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </Button>
                </Link>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 md:py-32 relative">
          <div className="container">
            <FadeInWhenVisible>
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-bold mb-4">
                  {t("features.title")}
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  {t("features.subtitle")}
                </p>
              </div>
            </FadeInWhenVisible>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <FadeInWhenVisible key={index} delay={index * 0.1} direction="up">
                  <motion.div
                    whileHover={{ scale: 1.05, y: -5 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all duration-300 h-full group">
                      <motion.div
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.6 }}
                        className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors"
                      >
                        <feature.icon className="w-6 h-6 text-primary" />
                      </motion.div>
                      <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                      <p className="text-muted-foreground">{feature.desc}</p>
                    </Card>
                  </motion.div>
                </FadeInWhenVisible>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 md:py-32 relative">
          <div className="container">
            <FadeInWhenVisible>
              <Card className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-primary/5 to-transparent border-primary/20 backdrop-blur-sm">
                <div className="absolute inset-0 bg-grid-white/5" />
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="relative p-12 md:p-16 text-center"
                >
                  <h2 className="text-3xl md:text-5xl font-bold mb-4">
                    {t("cta.title")}
                  </h2>
                  <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                    {t("cta.subtitle")}
                  </p>
                  <Link href="/contact">
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button size="lg" className="group relative overflow-hidden">
                        <span className="relative z-10 flex items-center gap-2">
                          {t("cta.button")}
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </span>
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </Button>
                    </motion.div>
                  </Link>
                </motion.div>
              </Card>
            </FadeInWhenVisible>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-border/50 py-12">
          <FadeInWhenVisible>
            <div className="container">
              <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="text-muted-foreground text-sm">
                  {t("footer.rights")}
                </p>
                <div className="flex gap-6">
                  <Link href="/">
                    <a className="text-muted-foreground hover:text-foreground transition-colors text-sm">
                      {t("nav.home")}
                    </a>
                  </Link>
                  <Link href="/pricing">
                    <a className="text-muted-foreground hover:text-foreground transition-colors text-sm">
                      {t("nav.pricing")}
                    </a>
                  </Link>
                  <Link href="/contact">
                    <a className="text-muted-foreground hover:text-foreground transition-colors text-sm">
                      {t("nav.contact")}
                    </a>
                  </Link>
                </div>
              </div>
            </div>
          </FadeInWhenVisible>
        </footer>
      </div>
    </PageTransition>
  );
}
