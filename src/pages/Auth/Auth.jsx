import React from "react";
import { Navigate, Link } from "react-router-dom";
import "./Auth.css";

const USERS_KEY = "house-staff-users";
const CURRENT_KEY = "house-staff-user";

const getUsers = () => {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
  } catch {
    return [];
  }
};

const saveUsers = (users) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

class Auth extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      mode: "login", // "login" | "register"
      form: {
        name: "",
        email: "",
        phone: "",
        password: "",
        confirm: "",
      },
      errors: {},
      success: "",
    };
    this.handleChange = this.handleChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
    this.switchMode = this.switchMode.bind(this);
  }

  switchMode(mode) {
    this.setState({ mode, errors: {}, success: "" });
  }

  handleChange(e) {
    const { name, value } = e.target;
    this.setState((prev) => ({
      form: { ...prev.form, [name]: value },
      errors: { ...prev.errors, [name]: "" },
    }));
  }

  validate() {
    const { mode, form } = this.state;
    const errors = {};

    if (!form.email.trim()) errors.email = "Введите email";
    else if (!/^\S+@\S+\.\S+$/.test(form.email))
      errors.email = "Некорректный email";

    if (!form.password) errors.password = "Введите пароль";
    else if (form.password.length < 6)
      errors.password = "Минимум 6 символов";

    if (mode === "register") {
      if (!form.name.trim()) errors.name = "Введите имя";
      if (!form.phone.trim()) errors.phone = "Введите телефон";
      if (form.password !== form.confirm)
        errors.confirm = "Пароли не совпадают";
    }

    return errors;
  }

  handleSubmit(e) {
    e.preventDefault();
    const errors = this.validate();
    if (Object.keys(errors).length > 0) {
      this.setState({ errors });
      return;
    }

    const { mode, form } = this.state;
    const users = getUsers();

    if (mode === "register") {
      if (users.some((u) => u.email === form.email)) {
        this.setState({ errors: { email: "Этот email уже зарегистрирован" } });
        return;
      }
      const newUser = {
        id: Date.now(),
        name: form.name,
        email: form.email,
        phone: form.phone,
        password: form.password, // ⚠️ только для учебного проекта
      };
      saveUsers([...users, newUser]);
      localStorage.setItem(
        CURRENT_KEY,
        JSON.stringify({
          id: newUser.id,
          name: newUser.name,
          email: newUser.email,
          phone: newUser.phone,
        })
      );
      this.setState({ success: "Регистрация успешна! Перенаправляем…" });
      setTimeout(() => {
        window.location.href = (process.env.PUBLIC_URL || "") + "/account";
      }, 800);
    } else {
      const found = users.find(
        (u) => u.email === form.email && u.password === form.password
      );
      if (!found) {
        this.setState({ errors: { password: "Неверный email или пароль" } });
        return;
      }
      localStorage.setItem(
        CURRENT_KEY,
        JSON.stringify({
          id: found.id,
          name: found.name,
          email: found.email,
          phone: found.phone,
        })
      );
      this.setState({ success: "Вход выполнен! Перенаправляем…" });
      setTimeout(() => {
        window.location.href = (process.env.PUBLIC_URL || "") + "/account";
      }, 800);
    }
  }

  render() {
    const { mode, form, errors, success } = this.state;

    // если уже залогинен — редирект в кабинет
    try {
      if (localStorage.getItem(CURRENT_KEY)) {
        return <Navigate to="/account" replace />;
      }
    } catch {
      // localStorage недоступен — показываем форму
    }

    return (
      <div className="auth-page wrapper">
        <div className="auth-card">
          <div className="auth-tabs">
            <button
              className={mode === "login" ? "active" : ""}
              onClick={() => this.switchMode("login")}
              type="button"
            >
              Вход
            </button>
            <button
              className={mode === "register" ? "active" : ""}
              onClick={() => this.switchMode("register")}
              type="button"
            >
              Регистрация
            </button>
          </div>

          <h1>{mode === "login" ? "С возвращением" : "Создать аккаунт"}</h1>
          <p className="auth-subtitle">
            {mode === "login"
              ? "Войдите, чтобы отслеживать заказы и сохранять избранное"
              : "Зарегистрируйтесь, чтобы делать покупки быстрее"}
          </p>

          {success && <div className="auth-success">{success}</div>}

          <form className="auth-form" onSubmit={this.handleSubmit} noValidate>
            {mode === "register" && (
              <label>
                <span>Имя *</span>
                <input
                  name="name"
                  value={form.name}
                  onChange={this.handleChange}
                  placeholder="Иван Иванов"
                  className={errors.name ? "error" : ""}
                />
                {errors.name && <em>{errors.name}</em>}
              </label>
            )}

            <label>
              <span>Email *</span>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={this.handleChange}
                placeholder="you@example.com"
                className={errors.email ? "error" : ""}
              />
              {errors.email && <em>{errors.email}</em>}
            </label>

            {mode === "register" && (
              <label>
                <span>Телефон *</span>
                <input
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={this.handleChange}
                  placeholder="+7 (999) 123-45-67"
                  className={errors.phone ? "error" : ""}
                />
                {errors.phone && <em>{errors.phone}</em>}
              </label>
            )}

            <label>
              <span>Пароль *</span>
              <input
                name="password"
                type="password"
                value={form.password}
                onChange={this.handleChange}
                placeholder="Минимум 6 символов"
                className={errors.password ? "error" : ""}
              />
              {errors.password && <em>{errors.password}</em>}
            </label>

            {mode === "register" && (
              <label>
                <span>Повторите пароль *</span>
                <input
                  name="confirm"
                  type="password"
                  value={form.confirm}
                  onChange={this.handleChange}
                  placeholder="Повторите пароль"
                  className={errors.confirm ? "error" : ""}
                />
                {errors.confirm && <em>{errors.confirm}</em>}
              </label>
            )}

            <button type="submit" className="auth-submit">
              {mode === "login" ? "Войти" : "Зарегистрироваться"}
            </button>
          </form>

          <p className="auth-bottom">
            {mode === "login" ? (
              <>
                Нет аккаунта?{" "}
                <button
                  type="button"
                  className="auth-link"
                  onClick={() => this.switchMode("register")}
                >
                  Зарегистрироваться
                </button>
              </>
            ) : (
              <>
                Уже есть аккаунт?{" "}
                <button
                  type="button"
                  className="auth-link"
                  onClick={() => this.switchMode("login")}
                >
                  Войти
                </button>
              </>
            )}
          </p>

          <Link to="/" className="auth-back">
            ← На главную
          </Link>
        </div>
      </div>
    );
  }
}

export default Auth;