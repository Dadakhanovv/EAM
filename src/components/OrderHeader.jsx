import { useEffect, useState } from "react";
import logoLight from "../assets/energo-logo.png";
import logoDark from "../assets/energo-logo-dark.png";

const OrderHeader = () => {
  const [currentLogo, setCurrentLogo] = useState(logoLight);

  useEffect(() => {
    // Dark mode class borligini kuzatish
    const updateLogo = () => {
      if (document.documentElement.classList.contains("dark")) {
        setCurrentLogo(logoDark);
      } else {
        setCurrentLogo(logoLight);
      }
    };

    // Birinchi ishga tushishda tekshirish
    updateLogo();

    // Dark mode o‘zgarganda ham tekshirish
    const observer = new MutationObserver(updateLogo);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-gray-100 dark:bg-zinc-900 p-6 sm:p-10 rounded-2xl mb-8 shadow-sm transition-colors duration-300">
      {/* Logo */}
      <div className="flex justify-center mb-6">
        <img
          src={currentLogo}
          alt="Energo Audit Logo"
          className="w-40 sm:w-52 md:w-64 h-auto object-contain rounded-xl shadow-lg"
        />
      </div>

      {/* Sarlavha */}
      <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-center text-gray-800 dark:text-white leading-snug tracking-wide mb-4">
        Yoqilg‘i-energetika iste'molchisini energiya
        <br />
        auditidan o‘tkazish uchun <br />
        BUYURTMA
      </h1>

      {/* Matn */}
      <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300 text-justify leading-relaxed">
        O‘zbekiston Respublikasining “Energiyani tejash, undan oqilona
        foydalanish va energiya samaradorligini oshirish to‘g‘risida”gi
        07.08.2024 yil O‘RQ-940-son qonuni, Vazirlar Mahkamasi 19.10.2024 yil
        690-son qarori talablari asosida yoqilg‘i-energetika resurslari
        iste'molchilarini energiya auditidan o‘tkazish uchun
      </p>

      {/* Kontaktlar */}
      <div className="mt-4 space-y-1 text-sm sm:text-base text-gray-700 dark:text-gray-300">
        <p>
          <strong>Elektron manzil:</strong>{" "}
          <a
            href="mailto:e.a.menejment@mail.ru"
            className="text-blue-600 dark:text-blue-400 underline hover:text-blue-800 dark:hover:text-blue-300 transition"
          >
            e.a.menejment@mail.ru
          </a>
        </p>
        <p>
          <strong>Telegram manzil:</strong>{" "}
          <a
            href="https://t.me/energo_audit_menejer"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 dark:text-blue-400 underline hover:text-blue-800 dark:hover:text-blue-300 transition"
          >
            @energo_audit_menejer
          </a>
        </p>
      </div>
    </div>
  );
};

export default OrderHeader;
