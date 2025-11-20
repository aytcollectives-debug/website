import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import AnimatedBackground from "@/components/AnimatedBackground";
import PageTransition from "@/components/PageTransition";
import { Link } from "wouter";
import { Home, ArrowLeft, Bot, Sparkles } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function NotFound() {
  const { language } = useLanguage();
  const [clicks, setClicks] = useState(0);
  const [showSecret, setShowSecret] = useState(false);

  const funMessages = {
    nl: [
      "Oeps! Deze pagina is verdwaald in de digitale ruimte... 🚀",
      "404: Pagina niet gevonden (maar wel een leuke animatie!) ✨",
      "Deze pagina is op vakantie gegaan zonder ons te vertellen 🏖️",
      "Onze AI bots zijn deze pagina nog aan het zoeken... 🤖",
      "Plot twist: Deze pagina heeft nooit bestaan! 🎭",
    ],
    fr: [
      "Oups! Cette page s'est perdue dans l'espace numérique... 🚀",
      "404: Page introuvable (mais belle animation!) ✨",
      "Cette page est partie en vacances sans nous prévenir 🏖️",
      "Nos bots IA cherchent encore cette page... 🤖",
      "Rebondissement: Cette page n'a jamais existé! 🎭",
    ],
  };

  const secretMessages = {
    nl: "🎉 Gefeliciteerd! Je hebt een geheim ontdekt! Je bent blijkbaar heel nieuwsgierig... of heel verveeld. Beide zijn prima! 😄",
    fr: "🎉 Félicitations! Vous avez découvert un secret! Vous êtes apparemment très curieux... ou très ennuyé. Les deux sont bien! 😄",
  };

  const [currentMessage, setCurrentMessage] = useState(funMessages[language][0]);

  useEffect(() => {
    const interval = setInterval(() => {
      const messages = funMessages[language];
      setCurrentMessage(messages[Math.floor(Math.random() * messages.length)]);
    }, 5000);

    return () => clearInterval(interval);
  }, [language]);

  const handleRobotClick = () => {
    const newClicks = clicks + 1;
    setClicks(newClicks);
    
    if (newClicks === 10) {
      setShowSecret(true);
      setTimeout(() => setShowSecret(false), 5000);
    }
  };

  return (
    <PageTransition>
      <div className="min-h-screen">
        <AnimatedBackground />
        <Navbar />

        <section className="relative pt-32 pb-20 md:pt-40 md:pb-32">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              {/* Animated 404 */}
              <div className="mb-8 relative">
                <motion.h1
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="text-[150px] md:text-[250px] font-bold bg-gradient-to-br from-primary via-blue-400 to-purple-500 bg-clip-text text-transparent leading-none animate-pulse-slow"
                >
                  404
                </motion.h1>
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                  onClick={handleRobotClick}
                >
                  <Bot className="w-16 h-16 md:w-24 md:h-24 text-primary/50 animate-float" />
                </motion.div>
              </div>

              {/* Fun rotating message */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <Card className="p-8 mb-8 bg-card/50 backdrop-blur-sm border-border/50 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5 animate-gradient-shift" />
                  <motion.p
                    key={currentMessage}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.5 }}
                    className="text-xl md:text-2xl font-semibold mb-2 relative z-10 flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-6 h-6 text-primary animate-spin-slow" />
                    {currentMessage}
                  </motion.p>
                </Card>
              </motion.div>

              {/* Secret message */}
              {showSecret && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8, y: -20 }}
                  transition={{ duration: 0.5 }}
                >
                  <Card className="p-6 mb-8 bg-gradient-to-br from-primary/20 via-purple-500/10 to-transparent border-primary/50 backdrop-blur-sm">
                    <p className="text-lg font-medium">
                      {secretMessages[language]}
                    </p>
                  </Card>
                </motion.div>
              )}

              {/* Action buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              >
                <Link href="/">
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button size="lg" className="group relative overflow-hidden">
                      <span className="relative z-10 flex items-center gap-2">
                        <Home className="w-5 h-5" />
                        {language === "nl" ? "Terug naar Home" : "Retour à l'Accueil"}
                      </span>
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </Button>
                  </motion.div>
                </Link>
                
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="group"
                    onClick={() => window.history.back()}
                  >
                    <span className="flex items-center gap-2">
                      <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                      {language === "nl" ? "Ga Terug" : "Retour"}
                    </span>
                  </Button>
                </motion.div>
              </motion.div>

              {/* Easter egg hint */}
              {clicks > 0 && clicks < 10 && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-8 text-sm text-muted-foreground"
                >
                  {language === "nl" 
                    ? `🤖 Psst... klik nog ${10 - clicks} keer op de robot...`
                    : `🤖 Psst... cliquez encore ${10 - clicks} fois sur le robot...`
                  }
                </motion.p>
              )}
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
