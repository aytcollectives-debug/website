import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { APP_LOGO } from "@/const";
import { useState, useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Globe } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleLanguage = () => {
    setLanguage(language === "nl" ? "fr" : "nl");
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/80 backdrop-blur-lg border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link href="/">
            <a className="flex items-center gap-3 hover:opacity-80 transition-opacity">
              <img src={APP_LOGO} alt="AYT Collective" className="h-8 w-8 md:h-10 md:w-10" />
              <span className="text-xl md:text-2xl font-bold bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
                AYT Collective
              </span>
            </a>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="/">
              <a className="text-foreground/80 hover:text-foreground transition-colors">
                {t("nav.home")}
              </a>
            </Link>
            <Link href="/pricing">
              <a className="text-foreground/80 hover:text-foreground transition-colors">
                {t("nav.pricing")}
              </a>
            </Link>
            <Link href="/contact">
              <a className="text-foreground/80 hover:text-foreground transition-colors">
                {t("nav.contact")}
              </a>
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleLanguage}
              className="gap-2"
            >
              <Globe className="w-4 h-4" />
              <span className="uppercase font-semibold">{language}</span>
            </Button>
            
            <Link href="/contact">
              <Button className="relative overflow-hidden group">
                <span className="relative z-10">{t("nav.getStarted")}</span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
