import React from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Social from "./components/Social";
import Items from "./components/items";
import Categories from "./components/Categories";
import ShowRullItem from "./components/ShowRullItem";
import Banner from "./components/BannerTop";
import Cart from "./pages/Cart/Cart";
import BrandMarquee from "./components/BrandMarquee/BrandMarquee";
import CookieConsent from "./components/CookieConsent/CookieConsent";
import About from "./pages/About/About";
import Account from "./pages/Account/Account";
import Auth from "./pages/Auth/Auth";
import BrandMosaic from "./components/BrandMosaic/BrandMosaic";
import BrandPage from "./pages/BrandPage/BrandPage";

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      orders: [],
      currentItems: [],
      currentCategory: "all",
      items: [
        { id: 1, title: "Стул серый",  img: "chair-grey.jpeg",  desc: "Lorem ipsum...", category: "chairs", price: 49.99, brand: "ikea" },
        { id: 2, title: "Стол",        img: "table.webp",       desc: "Lorem ipsum...", category: "tables", price: 49.99, brand: "hoff" },
        { id: 3, title: "Диван",       img: "sofa.jpeg",        desc: "Lorem ipsum...", category: "sofa",   price: 49.99, brand: "ikea" },
        { id: 4, title: "Лампа",       img: "wall-light.jpeg",  desc: "Lorem ipsum...", category: "light",  price: 49.99, brand: "leroy" },
        { id: 5, title: "Стул белый",  img: "chair-white.jpeg", desc: "Lorem ipsum...", category: "chairs", price: 49.99, brand: "hoff" },
      ],
      ShowRullItem: false,
      fullItem: {},
    };

    this.state.currentItems = this.state.items;

    this.addToOrder = this.addToOrder.bind(this);
    this.deleteOrder = this.deleteOrder.bind(this);
    this.chooseCategory = this.chooseCategory.bind(this);
    this.onShowRullItem = this.onShowRullItem.bind(this);
    this.incrementQty = this.incrementQty.bind(this);
    this.decrementQty = this.decrementQty.bind(this);
    this.clearCart = this.clearCart.bind(this);
  }

  addToOrder(item) {
    this.setState((prev) => {
      const existing = prev.orders.find((el) => el.id === item.id);
      if (existing) {
        return {
          orders: prev.orders.map((el) =>
            el.id === item.id ? { ...el, qty: el.qty + 1 } : el
          ),
        };
      }
      return { orders: [...prev.orders, { ...item, qty: 1 }] };
    });
  }

  deleteOrder(id) {
    this.setState((prev) => ({
      orders: prev.orders.filter((el) => el.id !== id),
    }));
  }

  incrementQty(id) {
    this.setState((prev) => ({
      orders: prev.orders.map((el) =>
        el.id === id ? { ...el, qty: el.qty + 1 } : el
      ),
    }));
  }

  decrementQty(id) {
    this.setState((prev) => ({
      orders: prev.orders.map((el) =>
        el.id === id && el.qty > 1 ? { ...el, qty: el.qty - 1 } : el
      ),
    }));
  }

  clearCart() {
    this.setState({ orders: [] });
  }

  chooseCategory(category) {
    if (category === "all") {
      this.setState({
        currentItems: this.state.items,
        currentCategory: "all",
      });
      return;
    }
    this.setState({
      currentItems: this.state.items.filter((el) => el.category === category),
      currentCategory: category,
    });
  }

  onShowRullItem(item) {
    this.setState({ fullItem: item });
    this.setState({ ShowRullItem: !this.state.ShowRullItem });
  }

  render() {
    const totalCount = this.state.orders.reduce((s, i) => s + i.qty, 0);
    const totalPrice = this.state.orders.reduce(
      (s, i) => s + Number(i.price) * i.qty,
      0
    );

    const cartProps = {
      orders: this.state.orders,
      totalCount,
      totalPrice,
      onDelete: this.deleteOrder,
      onIncrement: this.incrementQty,
      onDecrement: this.decrementQty,
      onClear: this.clearCart,
    };

    return (
      <>
        <Header {...cartProps} />
        <Routes>
          <Route
            path="/"
            element={
              <>
                <div className="wrapper">
                  <Banner />
                  <Categories
                    chooseCategory={this.chooseCategory}
                    currentCategory={this.state.currentCategory}
                  />
                  <Items
                    onShowRullItem={this.onShowRullItem}
                    items={this.state.currentItems}
                    onAdd={this.addToOrder}
                  />
                  {this.state.ShowRullItem && (
                    <ShowRullItem
                      item={this.state.fullItem}
                      onShowRullItem={this.onShowRullItem}
                      onAdd={this.addToOrder}
                    />
                  )}
                </div>

                <BrandMarquee />

                <div className="wrapper">
                  <BrandMosaic />
                </div>
              </>
            }
          />
          <Route path="/cart" element={<Cart {...cartProps} />} />
          <Route path="/about" element={<About />} />
          <Route path="/account" element={<Account />} />
          <Route path="/login" element={<Auth />} />
          <Route
            path="/brand/:slug"
            element={
              <BrandPage
                items={this.state.items}
                onAdd={this.addToOrder}
                onShowFullItem={this.onShowRullItem}
              />
            }
          />
        </Routes>
        <Footer />
        <Social />
        <CookieConsent />
      </>
    );
  }
}

export default App;