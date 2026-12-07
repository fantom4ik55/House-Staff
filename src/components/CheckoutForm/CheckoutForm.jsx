import React, { useState } from "react";
import "./CheckoutForm.css";

export default function CheckoutForm({ total, onSubmit, onCancel }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    comment: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Введите имя";
    if (!form.phone.trim()) newErrors.phone = "Введите телефон";
    else if (!/^[\d\s+\-()]{7,}$/.test(form.phone))
      newErrors.phone = "Некорректный телефон";
    if (!form.email.trim()) newErrors.email = "Введите email";
    else if (!/^\S+@\S+\.\S+$/.test(form.email))
      newErrors.email = "Некорректный email";
    if (!form.address.trim()) newErrors.address = "Введите адрес";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (onSubmit) onSubmit(form);
    }, 600);
  };

  return (
    <form className="checkout-form" onSubmit={handleSubmit} noValidate>
      <div className="checkout-form__head">
        <h2>Оформление заказа</h2>
        <p className="checkout-form__subtitle">
          Сумма к оплате: <b>{Number(total).toFixed(2)} $</b>
        </p>
      </div>

      <label className="checkout-form__field">
        <span>Имя *</span>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Иван Иванов"
          className={errors.name ? "error" : ""}
        />
        {errors.name && <em>{errors.name}</em>}
      </label>

      <label className="checkout-form__field">
        <span>Телефон *</span>
        <input
          type="tel"
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="+7 (999) 123-45-67"
          className={errors.phone ? "error" : ""}
        />
        {errors.phone && <em>{errors.phone}</em>}
      </label>

      <label className="checkout-form__field">
        <span>Email *</span>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="you@example.com"
          className={errors.email ? "error" : ""}
        />
        {errors.email && <em>{errors.email}</em>}
      </label>

      <label className="checkout-form__field">
        <span>Адрес доставки *</span>
        <input
          type="text"
          name="address"
          value={form.address}
          onChange={handleChange}
          placeholder="Город, улица, дом, квартира"
          className={errors.address ? "error" : ""}
        />
        {errors.address && <em>{errors.address}</em>}
      </label>

      <label className="checkout-form__field">
        <span>Комментарий</span>
        <textarea
          name="comment"
          value={form.comment}
          onChange={handleChange}
          rows="3"
          placeholder="Пожелания к заказу"
        />
      </label>

      <div className="checkout-form__actions">
        {onCancel && (
          <button
            type="button"
            className="checkout-form__cancel"
            onClick={onCancel}
            disabled={loading}
          >
            Отмена
          </button>
        )}
        <button
          type="submit"
          className="checkout-form__submit"
          disabled={loading}
        >
          {loading ? "Отправка…" : "Подтвердить заказ"}
        </button>
      </div>
    </form>
  );
}