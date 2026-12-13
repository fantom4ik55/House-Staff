import React from "react";
import { Link } from "react-router-dom";
import "./BurgerMenu.css";

class BurgerMenu extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      open: false,
    };
    this.toggle = this.toggle.bind(this);
    this.close = this.close.bind(this);
    this.handleKeyDown = this.handleKeyDown.bind(this);
    this.handleClickOutside = this.handleClickOutside.bind(this);
    this.menuRef = React.createRef();
    this.burgerRef = React.createRef();
  }

  // === ЖИЗНЕННЫЙ ЦИКЛ ===

  componentDidMount() {
    document.addEventListener("keydown", this.handleKeyDown);
    document.addEventListener("mousedown", this.handleClickOutside);
  }

  componentDidUpdate(prevProps, prevState) {
    // когда меню открылось — блокируем скролл body
    if (!prevState.open && this.state.open) {
      document.body.style.overflow = "hidden";
    }
    // когда закрылось — возвращаем
    if (prevState.open && !this.state.open) {
      document.body.style.overflow = "";
    }
  }

  componentWillUnmount() {
    // очистка, чтобы не было утечек
    document.removeEventListener("keydown", this.handleKeyDown);
    document.removeEventListener("mousedown", this.handleClickOutside);
    document.body.style.overflow = "";
  }

  // === ОБРАБОТЧИКИ ===

  toggle() {
    this.setState((prev) => ({ open: !prev.open }));
  }

  close() {
    this.setState({ open: false });
  }

  handleKeyDown(e) {
    if (e.key === "Escape" && this.state.open) this.close();
  }

  handleClickOutside(e) {
    if (!this.state.open) return;
    const menu = this.menuRef.current;
    const burger = this.burgerRef.current;
    if (
      menu && !menu.contains(e.target) &&
      burger && !burger.contains(e.target)
    ) {
      this.close();
    }
  }

  render() {
    const { open } = this.state;
 const isLogged = !!localStorage.getItem("house-staff-user");
    return (
      <>
        <button
          ref={this.burgerRef}
          className={`burger ${open ? "burger--active" : ""}`}
          onClick={this.toggle}
          aria-label={open ? "Закрыть меню" : "Открыть меню"}
          aria-expanded={open}
          aria-controls="burger-menu"
        >
          <span />
          <span />
          <span />
        </button>

        <div
          className={`burger-menu ${open ? "burger-menu--open" : ""}`}
          ref={this.menuRef}
          id="burger-menu"
          role="dialog"
          aria-modal="true"
          aria-hidden={!open}
        >
          <nav className="burger-menu__nav">
            <Link to="/" className="burger-menu__link" onClick={this.close}>
              Главная
            </Link>
            <Link to="/cart" className="burger-menu__link" onClick={this.close}>
              Корзина
            </Link>
            <Link to="/about" className="burger-menu__link" onClick={this.close}>
                 Про нас
            </Link>
            <a href="#contacts" className="burger-menu__link" onClick={this.close}>
              Контакты
            </a>
            <Link to={isLogged ? "/account" : "/login"} className="burger-menu__link">
              {isLogged ? "Кабинет" : "Войти"}
            </Link>
          </nav>
        </div>

        {open && <div className="burger-overlay" onClick={this.close} />}
      </>
    );
  }
}

export default BurgerMenu;