import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Navbar from "@/components/Navbar";
import AnimatedBackground from "@/components/AnimatedBackground";
import PageTransition from "@/components/PageTransition";
import FadeInWhenVisible from "@/components/FadeInWhenVisible";
import { Link } from "wouter";
import { Mail, MessageSquare, Send } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";

export default function Contact() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(t("contact.form.success"));
    setFormData({ name: "", email: "", company: "", message: "" });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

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
                {t("contact.title")}
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground">
                {t("contact.subtitle")}
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {/* Contact Info Cards */}
              <div className="md:col-span-1 space-y-6">
                <FadeInWhenVisible delay={0.2} direction="left">
                  <motion.div whileHover={{ scale: 1.05, y: -5 }} transition={{ duration: 0.3 }}>
                    <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all duration-300">
                      <motion.div
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.6 }}
                        className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4"
                      >
                        <Mail className="w-6 h-6 text-primary" />
                      </motion.div>
                      <h3 className="text-lg font-semibold mb-2">{t("contact.email.title")}</h3>
                      <p className="text-sm text-muted-foreground">
                        {t("contact.email.desc")}
                      </p>
                    </Card>
                  </motion.div>
                </FadeInWhenVisible>

                <FadeInWhenVisible delay={0.3} direction="left">
                  <motion.div whileHover={{ scale: 1.05, y: -5 }} transition={{ duration: 0.3 }}>
                    <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all duration-300">
                      <motion.div
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.6 }}
                        className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4"
                      >
                        <MessageSquare className="w-6 h-6 text-primary" />
                      </motion.div>
                      <h3 className="text-lg font-semibold mb-2">{t("contact.chat.title")}</h3>
                      <p className="text-sm text-muted-foreground">
                        {t("contact.chat.desc")}
                      </p>
                    </Card>
                  </motion.div>
                </FadeInWhenVisible>
              </div>

              {/* Contact Form */}
              <FadeInWhenVisible delay={0.4} direction="right">
                <Card className="md:col-span-2 p-8 bg-card/50 backdrop-blur-sm border-border/50">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 }}
                        className="space-y-2"
                      >
                        <label
                          htmlFor="name"
                          className="text-sm font-medium text-foreground"
                        >
                          {t("contact.form.name")} *
                        </label>
                        <Input
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder={t("contact.form.placeholder.name")}
                          required
                          className="bg-background/50 border-border/50 focus:border-primary transition-colors"
                        />
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.6 }}
                        className="space-y-2"
                      >
                        <label
                          htmlFor="email"
                          className="text-sm font-medium text-foreground"
                        >
                          {t("contact.form.email")} *
                        </label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder={t("contact.form.placeholder.email")}
                          required
                          className="bg-background/50 border-border/50 focus:border-primary transition-colors"
                        />
                      </motion.div>
                    </div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.7 }}
                      className="space-y-2"
                    >
                      <label
                        htmlFor="company"
                        className="text-sm font-medium text-foreground"
                      >
                        {t("contact.form.company")}
                      </label>
                      <Input
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder={t("contact.form.placeholder.company")}
                        className="bg-background/50 border-border/50 focus:border-primary transition-colors"
                      />
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.8 }}
                      className="space-y-2"
                    >
                      <label
                        htmlFor="message"
                        className="text-sm font-medium text-foreground"
                      >
                        {t("contact.form.message")} *
                      </label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder={t("contact.form.placeholder.message")}
                        required
                        rows={6}
                        className="bg-background/50 border-border/50 focus:border-primary transition-colors resize-none"
                      />
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.9 }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Button
                        type="submit"
                        size="lg"
                        className="w-full group relative overflow-hidden"
                      >
                        <span className="relative z-10 flex items-center justify-center gap-2">
                          {t("contact.form.submit")}
                          <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </span>
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </Button>
                    </motion.div>
                  </form>
                </Card>
              </FadeInWhenVisible>
            </div>

            {/* Additional Info */}
            <FadeInWhenVisible delay={0.5}>
              <div className="mt-16 text-center">
                <Card className="p-8 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent border-primary/20 backdrop-blur-sm max-w-3xl mx-auto">
                  <h3 className="text-2xl font-bold mb-4">{t("contact.info.title")}</h3>
                  <p className="text-muted-foreground mb-6">
                    {t("contact.info.desc")}
                  </p>
                  <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
                    <motion.span
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.6 }}
                    >
                      {t("contact.info.consultation")}
                    </motion.span>
                    <motion.span
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.7 }}
                    >
                      {t("contact.info.custom")}
                    </motion.span>
                    <motion.span
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.8 }}
                    >
                      {t("contact.info.commitment")}
                    </motion.span>
                  </div>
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
