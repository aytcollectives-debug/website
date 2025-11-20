import { useEffect } from "react";

export function useEasterEggs() {
  useEffect(() => {
    // Fun console messages
    console.log(
      "%c🤖 AYT Collective - AI Bot Platform",
      "font-size: 20px; font-weight: bold; color: #3b82f6; text-shadow: 2px 2px 4px rgba(0,0,0,0.3);"
    );
    
    console.log(
      "%c✨ Hé nieuwsgierige developer! Leuk dat je hier rondkijkt!",
      "font-size: 14px; color: #8b5cf6;"
    );
    
    console.log(
      "%c💼 Wil je met ons werken? Stuur een mail naar: jobs@aytcollective.com",
      "font-size: 12px; color: #10b981;"
    );
    
    console.log(
      "%c🎮 Probeer de Konami code: ↑ ↑ ↓ ↓ ← → ← → B A",
      "font-size: 12px; color: #f59e0b; font-style: italic;"
    );

    // Konami code easter egg
    const konamiCode = [
      "ArrowUp",
      "ArrowUp",
      "ArrowDown",
      "ArrowDown",
      "ArrowLeft",
      "ArrowRight",
      "ArrowLeft",
      "ArrowRight",
      "b",
      "a",
    ];
    let konamiIndex = 0;

    const handleKonami = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === konamiCode[konamiIndex].toLowerCase()) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
          console.log(
            "%c🎉 KONAMI CODE ACTIVATED! 🎉",
            "font-size: 24px; font-weight: bold; color: #ff0000; background: #ffff00; padding: 10px;"
          );
          console.log(
            "%c🚀 Je hebt het geheim niveau ontgrendeld!",
            "font-size: 16px; color: #8b5cf6;"
          );
          console.log(
            "%c🎁 Geheime boodschap: 'De beste AI bots worden gemaakt met passie en koffie ☕'",
            "font-size: 14px; color: #10b981; font-style: italic;"
          );
          
          // Visual effect
          document.body.style.animation = "rainbow 2s linear";
          setTimeout(() => {
            document.body.style.animation = "";
          }, 2000);
          
          konamiIndex = 0;
        }
      } else {
        konamiIndex = 0;
      }
    };

    // Add rainbow animation
    const style = document.createElement("style");
    style.textContent = `
      @keyframes rainbow {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
      }
    `;
    document.head.appendChild(style);

    window.addEventListener("keydown", handleKonami);

    return () => {
      window.removeEventListener("keydown", handleKonami);
      style.remove();
    };
  }, []);
}
