import React from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { getBrand } from "../../data/brands";
import "./BrandPage.css";

const CATEGORIES = [
  { id: "all", label: "Все" },
  { id: "chairs", label: "Стулья" },
  { id: "tables", label: "Столы" },
  { id: "sofa", label: "Диваны" },
  { id: "light", label: "Свет" },
];

class BrandPage extends React.Component {
  constructor(props) {
    super(props);
    this.state = { activeCategory: "all" };
    this.handleCategory = this.handleCategory.bind(this);
  }

  handleCategory(id) {
    this.setState({ activeCategory: id });
  }

  render() {
    const { slug } = this.props.params;
    const { items } = this.props;
    const brand = getBrand(slug);
    if (!brand) return <Navigate to="/" replace />;

    const brandProducts = items.filter((p) => p.brand === slug);

    const { activeCategory } = this.state;
    const filtered =
      activeCategory === "all"
        ? brandProducts
        : brandProducts.filter((p) => p.category === activeCategory);

    return (
      <div className="brand-page wrapper">
        <Link to="/" className="brand-page__back">
          ← На главную
        </Link>

        <header className="brand-page__hero">
          <img src={brand.cover} alt={brand.name} />
          <div className="brand-page__hero-overlay" />
          <div className="brand-page__hero-content">
            <span>{brand.tagline}</span>
            <h1>{brand.name}</h1>
          </div>
        </header>

        <div className="brand-page__filters">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              className={`brand-page__filter ${
                activeCategory === c.id ? "active" : ""
              }`}
              onClick={() => this.handleCategory(c.id)}
            >
              {c.label}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <p className="brand-page__empty">
            В этой категории у бренда пока нет товаров
          </p>
        ) : (
          <main className="brand-page__grid">
            {filtered.map((p) => (
              <div className="brand-card" key={p.id}>
                <img
                  src={`/House-Staff/img/${p.img}`}
                  alt={p.title}
                  className="brand-card__img"
                />
                <h2>{p.title}</h2>
                <b>{Number(p.price).toFixed(2)} $</b>
              </div>
            ))}
          </main>
        )}
      </div>
    );
  }
}

export default function BrandPageWrapper({ items }) {
  const params = useParams();
  return <BrandPage params={params} items={items} />;
}