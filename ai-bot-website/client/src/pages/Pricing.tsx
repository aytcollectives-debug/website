import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import AnimatedBackground from "@/components/AnimatedBackground";
import PageTransition from "@/components/PageTransition";
import FadeInWhenVisible from "@/components/FadeInWhenVisible";
import { Link } from "wouter";
import { Check, ArrowRight, Mail } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";

export default function Pricing() {
  const { t } = useLanguage();

  const starterFeatures = [
    t("pricing.features.automation"),
    t("pricing.features.support"),
    t("pricing.features.integrations"),
    t("pricing.features.analytics"),
  ];

  const enterpriseFeatures = [
    t("pricing.features.automation"),
    t("pricing.features.support"),
    t("pricing.features.integrations"),
    t("pricing.features.analytics"),
    t("pricing.features.security"),
    t("pricing.features.infrastructure"),
    t("pricing.features.api"),
    t("pricing.features.updates"),
  ];

  return (
    <PageTransition>
      <div className="min-h-screen">
        <AnimatedBackground />
        <Navbar />

        <section className="relative pt-32 pb-20 md:pt-40 md:pb-32">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl mx-auto text-center mb-16"
            >
              <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-b from-foreground to-foreground/70 bg-clip-text text-transparent">
                {t("pricing.title")}
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground">
                {t("pricing.subtitle")}
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {/* Starter Plan Card */}
              <FadeInWhenVisible delay={0.2} direction="left">
                <motion.div
                  whileHover={{ scale: 1.03, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="p-8 bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all duration-300 h-full">
                    <div className="mb-6">
                      <h3 className="text-2xl font-bold mb-2">{t("pricing.starter.title")}</h3>
                      <p className="text-muted-foreground">{t("pricing.starter.desc")}</p>
                    </div>

                    <div className="mb-8">
                      <div className="flex items-baseline gap-2 mb-2">
                        <span className="text-4xl font-bold">{t("pricing.starter.price")}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {t("pricing.starter.note")}
                      </p>
                    </div>

                    <ul className="space-y-3 mb-8">
                      {starterFeatures.map((feature, index) => (
                        <motion.li
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.1 }}
                          className="flex items-start gap-3"
                        >
                          <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                          <span className="text-foreground/80">{feature}</span>
                        </motion.li>
                      ))}
                    </ul>

                    <Link href="/contact">
                      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                        <Button className="w-full group" variant="outline">
                          <span className="flex items-center gap-2">
                            {t("pricing.cta.button")}
                            <Mail className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                          </span>
                        </Button>
                      </motion.div>
                    </Link>
                  </Card>
                </motion.div>
              </FadeInWhenVisible>

              {/* Enterprise Plan Card */}
              <FadeInWhenVisible delay={0.3} direction="right">
                <motion.div
                  whileHover={{ scale: 1.03, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="p-8 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent border-primary/50 backdrop-blur-sm relative overflow-hidden h-full">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.5 }}
                      className="absolute top-4 right-4"
                    >
                      <span className="px-3 py-1 text-xs font-semibold bg-primary text-primary-foreground rounded-full">
                        {t("pricing.enterprise.badge")}
                      </span>
                    </motion.div>

                    <div className="mb-6">
                      <h3 className="text-2xl font-bold mb-2">{t("pricing.enterprise.title")}</h3>
                      <p className="text-muted-foreground">{t("pricing.enterprise.desc")}</p>
                    </div>

                    <div className="mb-8">
                      <div className="flex items-baseline gap-2 mb-2">
                        <span className="text-4xl font-bold">{t("pricing.enterprise.price")}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {t("pricing.enterprise.note")}
                      </p>
                    </div>

                    <ul className="space-y-3 mb-8">
                      {enterpriseFeatures.map((feature, index) => (
                        <motion.li
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.1 }}
                          className="flex items-start gap-3"
                        >
                          <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                          <span className="text-foreground/80">{feature}</span>
                        </motion.li>
                      ))}
                    </ul>

                    <Link href="/contact">
                      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                        <Button className="w-full group relative overflow-hidden">
                          <span className="relative z-10 flex items-center gap-2">
                            {t("pricing.cta.button")}
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                          </span>
                          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </Button>
                      </motion.div>
                    </Link>
                  </Card>
                </motion.div>
              </FadeInWhenVisible>
            </div>

            {/* Contact CTA */}
            <FadeInWhenVisible delay={0.4}>
              <div className="mt-16 text-center">
                <Card className="p-8 bg-card/30 backdrop-blur-sm border-border/50 max-w-3xl mx-auto">
                  <h3 className="text-2xl font-bold mb-4">{t("pricing.custom.title")}</h3>
                  <p className="text-muted-foreground mb-6">
                    {t("pricing.custom.desc")}
                  </p>
                  <Link href="/contact">
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button size="lg" className="group">
                        <span className="flex items-center gap-2">
                          {t("pricing.custom.button")}
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </span>
                      </Button>
                    </motion.div>
                  </Link>
                </Card>
              </div>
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
