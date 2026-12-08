import React from "react";
import "./About.css";

class About extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      team: [],
      loading: true,
    };
    this.timer = null;
  }

  // === ЖИЗНЕННЫЙ ЦИКЛ ===
  componentDidMount() {
    // имитация загрузки с сервера
    this.timer = setTimeout(() => {
      this.setState({
        loading: false,
        team: [
          { id: 1, name: "Иван Иванов", role: "Основатель", emoji: "👨‍💼" },
          { id: 2, name: "Мария Петрова", role: "Дизайнер", emoji: "👩‍🎨" },
          { id: 3, name: "Алексей Сидоров", role: "Логистика", emoji: "🚚" },
          { id: 4, name: "Ольга Смирнова", role: "Поддержка", emoji: "💬" },
        ],
      });
    }, 600);
  }

  componentWillUnmount() {
    // очистка таймера, чтобы не было setState на размонтированном компоненте
    if (this.timer) clearTimeout(this.timer);
  }

  render() {
    const { team, loading } = this.state;

    return (
      <div className="about-page wrapper">
        {/* HERO */}
        <section className="about-hero">
          <h1>О компании House Staff</h1>
          <p>
            Мы помогаем создавать уют в доме с 2015 года. Более 10 000
            довольных клиентов, собственный склад и доставка по всей России.
          </p>
        </section>

        {/* ЦИФРЫ */}
        <section className="about-stats">
          <div className="about-stat">
            <span className="about-stat__num">10+</span>
            <span className="about-stat__label">лет на рынке</span>
          </div>
          <div className="about-stat">
            <span className="about-stat__num">10 000+</span>
            <span className="about-stat__label">клиентов</span>
          </div>
          <div className="about-stat">
            <span className="about-stat__num">500+</span>
            <span className="about-stat__label">товаров</span>
          </div>
          <div className="about-stat">
            <span className="about-stat__num">24/7</span>
            <span className="about-stat__label">поддержка</span>
          </div>
        </section>

        {/* ЦЕННОСТИ */}
        <section className="about-values">
          <h2>Наши ценности</h2>
          <div className="about-values__grid">
            <div className="about-value">
              <span className="about-value__icon">🏠</span>
              <h3>Качество</h3>
              <p>Только проверенные поставщики и контроль на каждом этапе.</p>
            </div>
            <div className="about-value">
              <span className="about-value__icon">💚</span>
              <h3>Забота</h3>
              <p>Помогаем выбрать, доставляем в срок, поддерживаем после покупки.</p>
            </div>
            <div className="about-value">
              <span className="about-value__icon">⚡</span>
              <h3>Скорость</h3>
              <p>Собственный склад — доставка от 1 дня по Москве и области.</p>
            </div>
          </div>
        </section>

        {/* КОМАНДА */}
        <section className="about-team">
          <h2>Наша команда</h2>
          {loading ? (
            <div className="about-team__loading">
              <span className="spinner" />
              <p>Загружаем команду…</p>
            </div>
          ) : (
            <div className="about-team__grid">
              {team.map((member) => (
                <div className="about-member" key={member.id}>
                  <span className="about-member__emoji">{member.emoji}</span>
                  <h3>{member.name}</h3>
                  <p>{member.role}</p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* КОНТАКТЫ */}
        <section className="about-contacts" id="contacts">
          <h2>Свяжитесь с нами</h2>
          <div className="about-contacts__grid">
            <a href="tel:+79991234567" className="about-contact">
              <span>📞</span>
              <div>
                <b>Телефон</b>
                <p>+7 (999) 123-45-67</p>
              </div>
            </a>
            <a href="mailto:info@housestaff.ru" className="about-contact">
              <span>✉️</span>
              <div>
                <b>Email</b>
                <p>info@housestaff.ru</p>
              </div>
            </a>
            <a
              href="https://t.me/твой_никнейм"
              target="_blank"
              rel="noopener noreferrer"
              className="about-contact"
            >
              <span>💬</span>
              <div>
                <b>Telegram</b>
                <p>@твой_никнейм</p>
              </div>
            </a>
          </div>
        </section>
      </div>
    );
  }
}

export default About;