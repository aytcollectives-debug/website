import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type Language = "nl" | "fr";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem("language");
    return (saved === "nl" || saved === "fr") ? saved : "nl";
  });

  useEffect(() => {
    localStorage.setItem("language", language);
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const t = (key: string): string => {
    return translations[language]?.[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}

// Translations
const translations: Record<Language, Record<string, string>> = {
  nl: {
    // Navigation
    "nav.home": "Home",
    "nav.pricing": "Prijzen",
    "nav.contact": "Contact",
    "nav.getStarted": "Aan de slag",

    // Hero Section
    "hero.badge": "Volgende Generatie AI Automatisering",
    "hero.title": "Transformeer Uw Bedrijf met Intelligente AI Bots",
    "hero.subtitle": "Automatiseer workflows, verbeter klantenervaringen en schaal uw operaties met ons geavanceerde AI bot platform. Gebouwd voor de toekomst van bedrijfsautomatisering.",
    "hero.cta.primary": "Aan de slag",
    "hero.cta.secondary": "Bekijk prijzen",

    // Features Section
    "features.title": "Waarom Kiezen Voor Ons AI Platform",
    "features.subtitle": "Krachtige functies ontworpen om u volledige controle te geven over uw automatiseringsbehoeften",
    
    "features.automation.title": "Intelligente Automatisering",
    "features.automation.desc": "Geavanceerde AI-algoritmen die leren en zich aanpassen aan uw bedrijfsprocessen",
    
    "features.fast.title": "Bliksemnel",
    "features.fast.desc": "Verwerk duizenden verzoeken per seconde met minimale latentie",
    
    "features.security.title": "Enterprise Beveiliging",
    "features.security.desc": "Encryptie op bankniveau en naleving van industriestandaarden",
    
    "features.growth.title": "Schaalbare Groei",
    "features.growth.desc": "Schaal naadloos van startup naar enterprise zonder beperkingen",

    // CTA Section
    "cta.title": "Klaar Om Uw Bedrijf Te Transformeren?",
    "cta.subtitle": "Sluit u aan bij duizenden bedrijven die ons AI-platform al gebruiken om hun operaties te automatiseren en te schalen",
    "cta.button": "Vandaag Beginnen",

    // Footer
    "footer.rights": "© 2025 AYT Collective. Alle rechten voorbehouden.",

    // Pricing Page
    "pricing.title": "Flexibele Prijzen Voor Elk Bedrijf",
    "pricing.subtitle": "Krijg een op maat gemaakte oplossing afgestemd op uw specifieke behoeften en schaal",
    
    "pricing.starter.title": "Starter",
    "pricing.starter.desc": "Perfect voor kleine bedrijven",
    "pricing.starter.price": "Op maat",
    "pricing.starter.note": "Neem contact met ons op voor een persoonlijke offerte",
    
    "pricing.enterprise.title": "Enterprise",
    "pricing.enterprise.desc": "Voor grootschalige operaties",
    "pricing.enterprise.badge": "Populair",
    "pricing.enterprise.price": "Op maat",
    "pricing.enterprise.note": "Op maat gemaakte oplossingen voor uw organisatie",
    
    "pricing.features.automation": "Geavanceerde AI automatisering",
    "pricing.features.support": "24/7 klantenondersteuning",
    "pricing.features.integrations": "Aangepaste integraties",
    "pricing.features.analytics": "Real-time analytics",
    "pricing.features.security": "Enterprise beveiliging",
    "pricing.features.infrastructure": "Schaalbare infrastructuur",
    "pricing.features.api": "API toegang",
    "pricing.features.updates": "Prioriteit updates",
    
    "pricing.cta.button": "Neem Contact Op",
    "pricing.custom.title": "Heeft U Een Op Maat Gemaakte Oplossing Nodig?",
    "pricing.custom.desc": "We begrijpen dat elk bedrijf uniek is. Neem contact met ons op om uw specifieke vereisten te bespreken en een gepersonaliseerd prijsplan te krijgen dat perfect bij uw behoeften past.",
    "pricing.custom.button": "Neem Contact Op",

    // Contact Page
    "contact.title": "Neem Contact Op",
    "contact.subtitle": "Heeft u vragen? We horen graag van u. Stuur ons een bericht en we reageren zo snel mogelijk.",
    
    "contact.email.title": "E-mail Ons",
    "contact.email.desc": "Contactgegevens binnenkort beschikbaar",
    
    "contact.chat.title": "Live Chat",
    "contact.chat.desc": "Binnenkort beschikbaar voor directe ondersteuning",
    
    "contact.form.name": "Naam",
    "contact.form.email": "E-mail",
    "contact.form.company": "Bedrijf",
    "contact.form.message": "Bericht",
    "contact.form.placeholder.name": "Jan Jansen",
    "contact.form.placeholder.email": "jan@voorbeeld.nl",
    "contact.form.placeholder.company": "Uw Bedrijfsnaam",
    "contact.form.placeholder.message": "Vertel ons over uw project...",
    "contact.form.submit": "Verstuur Bericht",
    "contact.form.success": "Bedankt voor uw interesse! We nemen binnenkort contact met u op.",
    
    "contact.info.title": "Klaar Om Te Beginnen?",
    "contact.info.desc": "Vul het bovenstaande formulier in en ons team neemt binnen 24 uur contact met u op om te bespreken hoe we uw bedrijf kunnen helpen transformeren met AI-automatisering.",
    "contact.info.consultation": "✓ Gratis consultatie",
    "contact.info.custom": "✓ Op maat gemaakte oplossingen",
    "contact.info.commitment": "✓ Geen verplichtingen",
  },
  fr: {
    // Navigation
    "nav.home": "Accueil",
    "nav.pricing": "Tarifs",
    "nav.contact": "Contact",
    "nav.getStarted": "Commencer",

    // Hero Section
    "hero.badge": "Automatisation IA Nouvelle Génération",
    "hero.title": "Transformez Votre Entreprise avec des Bots IA Intelligents",
    "hero.subtitle": "Automatisez les workflows, améliorez les expériences client et développez vos opérations avec notre plateforme de bot IA de pointe. Conçue pour l'avenir de l'automatisation d'entreprise.",
    "hero.cta.primary": "Commencer",
    "hero.cta.secondary": "Voir les tarifs",

    // Features Section
    "features.title": "Pourquoi Choisir Notre Plateforme IA",
    "features.subtitle": "Des fonctionnalités puissantes conçues pour vous donner un contrôle total sur vos besoins d'automatisation",
    
    "features.automation.title": "Automatisation Intelligente",
    "features.automation.desc": "Algorithmes IA avancés qui apprennent et s'adaptent à vos processus métier",
    
    "features.fast.title": "Ultra Rapide",
    "features.fast.desc": "Traitez des milliers de requêtes par seconde avec une latence minimale",
    
    "features.security.title": "Sécurité Entreprise",
    "features.security.desc": "Cryptage de niveau bancaire et conformité aux normes de l'industrie",
    
    "features.growth.title": "Croissance Évolutive",
    "features.growth.desc": "Évoluez sans effort de la startup à l'entreprise sans limitations",

    // CTA Section
    "cta.title": "Prêt À Transformer Votre Entreprise?",
    "cta.subtitle": "Rejoignez des milliers d'entreprises qui utilisent déjà notre plateforme IA pour automatiser et développer leurs opérations",
    "cta.button": "Commencer Aujourd'hui",

    // Footer
    "footer.rights": "© 2025 AYT Collective. Tous droits réservés.",

    // Pricing Page
    "pricing.title": "Tarifs Flexibles Pour Chaque Entreprise",
    "pricing.subtitle": "Obtenez une solution personnalisée adaptée à vos besoins spécifiques et à votre échelle",
    
    "pricing.starter.title": "Starter",
    "pricing.starter.desc": "Parfait pour les petites entreprises",
    "pricing.starter.price": "Personnalisé",
    "pricing.starter.note": "Contactez-nous pour un devis personnalisé",
    
    "pricing.enterprise.title": "Enterprise",
    "pricing.enterprise.desc": "Pour les opérations à grande échelle",
    "pricing.enterprise.badge": "Populaire",
    "pricing.enterprise.price": "Personnalisé",
    "pricing.enterprise.note": "Solutions sur mesure pour votre organisation",
    
    "pricing.features.automation": "Automatisation IA avancée",
    "pricing.features.support": "Support client 24/7",
    "pricing.features.integrations": "Intégrations personnalisées",
    "pricing.features.analytics": "Analyses en temps réel",
    "pricing.features.security": "Sécurité entreprise",
    "pricing.features.infrastructure": "Infrastructure évolutive",
    "pricing.features.api": "Accès API",
    "pricing.features.updates": "Mises à jour prioritaires",
    
    "pricing.cta.button": "Contactez-nous",
    "pricing.custom.title": "Besoin D'une Solution Personnalisée?",
    "pricing.custom.desc": "Nous comprenons que chaque entreprise est unique. Contactez-nous pour discuter de vos besoins spécifiques et obtenir un plan tarifaire personnalisé qui correspond parfaitement à vos besoins.",
    "pricing.custom.button": "Contactez-nous",

    // Contact Page
    "contact.title": "Contactez-nous",
    "contact.subtitle": "Vous avez des questions? Nous serions ravis de vous entendre. Envoyez-nous un message et nous vous répondrons dans les plus brefs délais.",
    
    "contact.email.title": "Envoyez-nous un Email",
    "contact.email.desc": "Coordonnées bientôt disponibles",
    
    "contact.chat.title": "Chat en Direct",
    "contact.chat.desc": "Bientôt disponible pour un support instantané",
    
    "contact.form.name": "Nom",
    "contact.form.email": "Email",
    "contact.form.company": "Entreprise",
    "contact.form.message": "Message",
    "contact.form.placeholder.name": "Jean Dupont",
    "contact.form.placeholder.email": "jean@exemple.fr",
    "contact.form.placeholder.company": "Nom de Votre Entreprise",
    "contact.form.placeholder.message": "Parlez-nous de votre projet...",
    "contact.form.submit": "Envoyer le Message",
    "contact.form.success": "Merci pour votre intérêt! Nous vous contacterons bientôt.",
    
    "contact.info.title": "Prêt À Commencer?",
    "contact.info.desc": "Remplissez le formulaire ci-dessus et notre équipe vous contactera dans les 24 heures pour discuter de la façon dont nous pouvons aider à transformer votre entreprise avec l'automatisation IA.",
    "contact.info.consultation": "✓ Consultation gratuite",
    "contact.info.custom": "✓ Solutions personnalisées",
    "contact.info.commitment": "✓ Aucun engagement requis",
  },
};
