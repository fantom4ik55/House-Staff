import React from "react";
import { Link } from "react-router-dom";
import { brands } from "../../data/brands";
import "./BrandMosaic.css";

export default function BrandMosaic() {
  return (
    <section className="brand-mosaic">
      <h2 className="brand-mosaic__title">Бренды, которым доверяют</h2>
      <p className="brand-mosaic__subtitle">
        Выберите бренд — и посмотрите все товары в его каталоге
      </p>

      <div className="brand-mosaic__grid">
        {brands.map((brand, idx) => (
          <Link
            key={brand.slug}
            to={`/brand/${brand.slug}`}
            className={`brand-mosaic__card brand-mosaic__card--${idx % 5}`}
            style={{ "--accent": brand.accent }}
          >
            <img
              src={brand.cover}
              alt={brand.name}
              className="brand-mosaic__img"
              loading="lazy"
            />
            <div className="brand-mosaic__overlay" />
            <div className="brand-mosaic__content">
              <span className="brand-mosaic__tag">{brand.tagline}</span>
              <h3>{brand.name}</h3>
              <span className="brand-mosaic__arrow">→</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}