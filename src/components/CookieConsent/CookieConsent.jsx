import React, { useState, useEffect } from "react";
import "./CookieConsent.css";

const STORAGE_KEY = "house-staff-cookie-consent";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        // небольшая задержка, чтобы не «выскакивало» сразу при загрузке
        const timer = setTimeout(() => setVisible(true), 800);
        return () => clearTimeout(timer);
      }
    } catch {
      // localStorage может быть недоступен (приватный режим) — показываем
      setVisible(true);
    }
  }, []);

  const handleChoice = (choice) => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ choice, date: new Date().toISOString() })
      );
    } catch {
      // игнорируем ошибку записи
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="cookie" role="dialog" aria-live="polite" aria-label="Согласие на использование cookie">
      <div className="cookie__inner">
        <div className="cookie__text">
          <h3>Мы используем cookie</h3>
          <p>
            Это нужно для корректной работы сайта, анализа трафика и улучшения
            сервиса. Вы можете принять все cookie или оставить только
            необходимые.
          </p>
        </div>

        <div className="cookie__actions">
          <button
            className="cookie__btn cookie__btn--ghost"
            onClick={() => handleChoice("necessary")}
          >
            Только необходимые
          </button>
          <button
            className="cookie__btn cookie__btn--primary"
            onClick={() => handleChoice("all")}
          >
            Принять все
          </button>
        </div>
      </div>
    </div>
  );
}