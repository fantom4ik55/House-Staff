import React from "react";
import { Navigate } from "react-router-dom";
import "./Account.css";

// временная имитация авторизации — потом заменишь на реальную
const getUser = () => {
  try {
    return JSON.parse(localStorage.getItem("house-staff-user") || "null");
  } catch {
    return null;
  }
};

class Account extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      user: null,
      loading: true,
      activeTab: "profile",
      orders: [],
      addresses: [],
      favorites: [],
      timer: null,
    };
    this.handleTab = this.handleTab.bind(this);
    this.handleLogout = this.handleLogout.bind(this);
    this.handleSaveProfile = this.handleSaveProfile.bind(this);
  }

  componentDidMount() {
    this.state.timer = setTimeout(() => {
      const user = getUser();
      this.setState({
        user,
        loading: false,
        orders: [
          { id: 101, date: "2025-12-01", total: 149.97, status: "Доставлен" },
          { id: 102, date: "2025-11-20", total: 49.99, status: "В пути" },
        ],
        addresses: [
          { id: 1, title: "Дом", value: "Москва, ул. Ленина, 10, кв. 5" },
        ],
        favorites: [
          { id: 3, title: "Диван", price: 49.99, img: "sofa.jpeg" },
        ],
      });
    }, 300);
  }

  componentWillUnmount() {
    if (this.state.timer) clearTimeout(this.state.timer);
  }

  handleTab(tab) {
    this.setState({ activeTab: tab });
  }

  handleLogout() {
    localStorage.removeItem("house-staff-user");
    this.setState({ user: null });
  }

  handleSaveProfile(e) {
    e.preventDefault();
    const form = new FormData(e.target);
    const updated = {
      ...this.state.user,
      name: form.get("name"),
      email: form.get("email"),
      phone: form.get("phone"),
    };
    localStorage.setItem("house-staff-user", JSON.stringify(updated));
    this.setState({ user: updated });
    alert("Профиль сохранён");
  }

  render() {
    const { user, loading, activeTab, orders, addresses, favorites } = this.state;

    if (loading) {
      return (
        <div className="account-page wrapper">
          <div className="account-loading">
            <span className="spinner" />
            <p>Загружаем кабинет…</p>
          </div>
        </div>
      );
    }

    // если не залогинен — редирект на главную (или на /login, если сделаешь)
    if (!user) {
      return <Navigate to="/" replace />;
    }

    return (
      <div className="account-page wrapper">
        <div className="account-layout">
          {/* ===== БОКОВОЕ МЕНЮ ===== */}
          <aside className="account-sidebar">
            <div className="account-user">
              <div className="account-user__avatar">
                {user.name ? user.name[0].toUpperCase() : "?"}
              </div>
              <div>
                <b>{user.name || "Гость"}</b>
                <p>{user.email || "email не указан"}</p>
              </div>
            </div>

            <nav className="account-nav">
              {[
                { id: "profile", label: "Профиль", icon: "👤" },
                { id: "orders", label: "Заказы", icon: "📦" },
                { id: "addresses", label: "Адреса", icon: "📍" },
                { id: "favorites", label: "Избранное", icon: "❤️" },
                { id: "settings", label: "Настройки", icon: "⚙️" },
              ].map((item) => (
                <button
                  key={item.id}
                  className={`account-nav__item ${
                    activeTab === item.id ? "active" : ""
                  }`}
                  onClick={() => this.handleTab(item.id)}
                >
                  <span>{item.icon}</span>
                  {item.label}
                </button>
              ))}
            </nav>

            <button className="account-logout" onClick={this.handleLogout}>
              Выйти
            </button>
          </aside>

          {/* ===== КОНТЕНТ ===== */}
          <main className="account-content">
            {activeTab === "profile" && (
              <section>
                <h1>Профиль</h1>
                <form className="account-form" onSubmit={this.handleSaveProfile}>
                  <label>
                    <span>Имя</span>
                    <input name="name" defaultValue={user.name || ""} />
                  </label>
                  <label>
                    <span>Email</span>
                    <input
                      name="email"
                      type="email"
                      defaultValue={user.email || ""}
                    />
                  </label>
                  <label>
                    <span>Телефон</span>
                    <input name="phone" defaultValue={user.phone || ""} />
                  </label>
                  <button type="submit" className="account-btn account-btn--primary">
                    Сохранить
                  </button>
                </form>
              </section>
            )}

            {activeTab === "orders" && (
              <section>
                <h1>Мои заказы</h1>
                {orders.length === 0 ? (
                  <p className="account-empty">Заказов пока нет</p>
                ) : (
                  <div className="account-orders">
                    {orders.map((o) => (
                      <div className="account-order" key={o.id}>
                        <div>
                          <b>Заказ #{o.id}</b>
                          <p>{o.date}</p>
                        </div>
                        <span
                          className={`account-order__status ${
                            o.status === "Доставлен" ? "done" : "pending"
                          }`}
                        >
                          {o.status}
                        </span>
                        <b className="account-order__total">{o.total} $</b>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            )}

            {activeTab === "addresses" && (
              <section>
                <h1>Адреса доставки</h1>
                {addresses.length === 0 ? (
                  <p className="account-empty">Адресов пока нет</p>
                ) : (
                  <div className="account-addresses">
                    {addresses.map((a) => (
                      <div className="account-address" key={a.id}>
                        <b>{a.title}</b>
                        <p>{a.value}</p>
                      </div>
                    ))}
                  </div>
                )}
                <button className="account-btn">+ Добавить адрес</button>
              </section>
            )}

            {activeTab === "favorites" && (
              <section>
                <h1>Избранное</h1>
                {favorites.length === 0 ? (
                  <p className="account-empty">Пусто</p>
                ) : (
                  <div className="account-favorites">
                    {favorites.map((f) => (
                      <div className="account-favorite" key={f.id}>
                        <img
                          src={`/House-Staff/img/${f.img}`}
                          alt={f.title}
                        />
                        <b>{f.title}</b>
                        <p>{f.price} $</p>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            )}

            {activeTab === "settings" && (
              <section>
                <h1>Настройки</h1>
                <label className="account-toggle">
                  <input type="checkbox" defaultChecked />
                  <span>Получать уведомления о скидках</span>
                </label>
                <label className="account-toggle">
                  <input type="checkbox" />
                  <span>Следить за заказами по email</span>
                </label>
                <button className="account-btn account-btn--danger">
                  Удалить аккаунт
                </button>
              </section>
            )}
          </main>
        </div>
      </div>
    );
  }
}

export default Account;