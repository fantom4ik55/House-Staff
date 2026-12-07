import React, { useState } from "react";
import CheckoutForm from "../CheckoutForm/CheckoutForm";
import "./CheckoutModal.css";

export default function CheckoutModal({ total, onClose, onConfirm }) {
  const [success, setSuccess] = useState(false);

  const handleSubmit = (form) => {
    setSuccess(true);
    setTimeout(() => {
      onConfirm(form);
    }, 1500);
  };

  const handleBackdrop = (e) => {
    if (e.target === e.currentTarget && !success) onClose();
  };

  return (
    <div className="checkout-modal" onClick={handleBackdrop}>
      <div className="checkout-modal__box">
        {!success && (
          <button
            className="checkout-modal__close"
            onClick={onClose}
            aria-label="Закрыть"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        )}

        {success ? (
          <div className="checkout-modal__success">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
              <path
                d="M8 12l3 3 5-6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <h2>Заказ оформлен!</h2>
            <p>Мы свяжемся с вами в ближайшее время.</p>
          </div>
        ) : (
          <CheckoutForm
            total={total}
            onSubmit={handleSubmit}
            onCancel={onClose}
          />
        )}
      </div>
    </div>
  );
}