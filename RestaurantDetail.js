import React, { useState } from "react";
import {
  FaArrowLeft,
  FaHeart,
  FaStar,
  FaClock,
  FaMapMarkerAlt,
  FaSearch,
  FaPlus,
  FaMinus,
  FaShareAlt,
  FaCheckCircle,
} from "react-icons/fa";

const restaurantData = {
  id: 1,

  name: "Spice Garden",

  cuisine: "North Indian • Biryani • Chinese",

  rating: 4.8,

  reviews: "2.5K",

  time: "25-30 min",

  distance: "1.2 km",

  price: "₹₹",

  status: "Open",

  image:
    "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=1200",

  description:
    "Spice Garden brings authentic Indian flavours to your doorstep. Enjoy delicious biryanis, curries, breads and more prepared with fresh ingredients.",

  categories: [
    "Popular",
    "Biryani",
    "Starters",
    "Main Course",
    "Breads",
    "Desserts",
    "Drinks",
  ],

  menu: [
    {
      id: 101,
      name: "Chicken Biryani",
      category: "Popular",
      price: 280,
      type: "nonveg",
      rating: 4.9,
      description:
        "Aromatic basmati rice cooked with tender chicken, spices and herbs.",
      image:
        "https://images.unsplash.com/photo-1631515242808-497c3fbd3972?w=600",
      popular: true,
    },

    {
      id: 102,
      name: "Paneer Butter Masala",
      category: "Popular",
      price: 220,
      type: "veg",
      rating: 4.8,
      description:
        "Soft paneer cubes cooked in a creamy tomato and butter gravy.",
      image:
        "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600",
      popular: true,
    },

    {
      id: 103,
      name: "Chicken Tikka",
      category: "Starters",
      price: 240,
      type: "nonveg",
      rating: 4.7,
      description:
        "Juicy chicken pieces marinated with Indian spices and grilled.",
      image:
        "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600",
    },

    {
      id: 104,
      name: "Veg Manchurian",
      category: "Starters",
      price: 180,
      type: "veg",
      rating: 4.6,
      description:
        "Crispy vegetable balls tossed in a spicy Manchurian sauce.",
      image:
        "https://images.unsplash.com/photo-1625398407796-82650a8c135f?w=600",
    },

    {
      id: 105,
      name: "Butter Chicken",
      category: "Main Course",
      price: 290,
      type: "nonveg",
      rating: 4.9,
      description:
        "Tender chicken cooked in a rich creamy tomato-based gravy.",
      image:
        "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600",
    },

    {
      id: 106,
      name: "Dal Tadka",
      category: "Main Course",
      price: 160,
      type: "veg",
      rating: 4.5,
      description:
        "Yellow lentils tempered with garlic, cumin and Indian spices.",
      image:
        "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600",
    },

    {
      id: 107,
      name: "Garlic Naan",
      category: "Breads",
      price: 80,
      type: "veg",
      rating: 4.7,
      description:
        "Soft naan topped with garlic, coriander and butter.",
      image:
        "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600",
    },

    {
      id: 108,
      name: "Gulab Jamun",
      category: "Desserts",
      price: 100,
      type: "veg",
      rating: 4.8,
      description:
        "Soft milk-solid dumplings served with sweet sugar syrup.",
      image:
        "https://images.unsplash.com/photo-1601303516534-6f3c5b2b6d2c?w=600",
    },

    {
      id: 109,
      name: "Mango Lassi",
      category: "Drinks",
      price: 90,
      type: "veg",
      rating: 4.6,
      description:
        "Refreshing creamy mango yogurt drink.",
      image:
        "https://images.unsplash.com/photo-1577805947697-89e18249d767?w=600",
    },
  ],
};

function RestaurantDetail({
  restaurant = restaurantData,
  onBack,
  onAddToCart,
}) {
  const [activeCategory, setActiveCategory] =
    useState("Popular");

  const [searchMenu, setSearchMenu] =
    useState("");

  const [favorite, setFavorite] =
    useState(false);

  const [showMore, setShowMore] =
    useState(false);

  const [cartItems, setCartItems] =
    useState({});

  const menu = restaurant.menu || restaurantData.menu;

  const categories =
    restaurant.categories ||
    restaurantData.categories;

  const filteredMenu = menu.filter((item) => {
    const matchesCategory =
      activeCategory === "Popular"
        ? item.popular === true ||
          item.category === "Popular"
        : item.category === activeCategory;

    const matchesSearch =
      item.name
        .toLowerCase()
        .includes(searchMenu.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const increaseItem = (item) => {
    setCartItems((prev) => ({
      ...prev,
      [item.id]: (prev[item.id] || 0) + 1,
    }));

    if (onAddToCart) {
      onAddToCart(item);
    }
  };

  const decreaseItem = (item) => {
    setCartItems((prev) => ({
      ...prev,
      [item.id]: Math.max(
        0,
        (prev[item.id] || 0) - 1
      ),
    }));
  };

  const totalItems = Object.values(cartItems).reduce(
    (sum, quantity) => sum + quantity,
    0
  );

  return (
    <main className="restaurant-detail-page">

      {/* BACK BUTTON */}

      <div className="detail-top-bar">

        <button
          className="detail-back-button"
          onClick={onBack}
        >
          <FaArrowLeft />
          <span>Back</span>
        </button>

        <div className="detail-actions">

          <button
            className="detail-action-button"
            onClick={() =>
              setFavorite(!favorite)
            }
          >
            <FaHeart
              className={
                favorite
                  ? "heart-filled"
                  : ""
              }
            />
          </button>

          <button className="detail-action-button">
            <FaShareAlt />
          </button>

        </div>

      </div>

      {/* RESTAURANT HERO */}

      <section className="restaurant-detail-hero">

        <img
          src={restaurant.image}
          alt={restaurant.name}
        />

        <div className="restaurant-hero-overlay"></div>

        <div className="restaurant-hero-content">

          <div className="verified-restaurant">
            <FaCheckCircle />
            Verified Restaurant
          </div>

          <h1>{restaurant.name}</h1>

          <p>{restaurant.cuisine}</p>

          <div className="hero-info">

            <span>
              <FaStar />
              {restaurant.rating}
              <small>
                ({restaurant.reviews})
              </small>
            </span>

            <span>
              <FaClock />
              {restaurant.time}
            </span>

            <span>
              <FaMapMarkerAlt />
              {restaurant.distance}
            </span>

          </div>

        </div>

      </section>

      {/* QUICK INFO */}

      <section className="restaurant-quick-info">

        <div>
          <strong>
            {restaurant.rating}
          </strong>

          <span>
            ⭐ Rating
          </span>
        </div>

        <div>
          <strong>
            {restaurant.time}
          </strong>

          <span>
            🕐 Delivery
          </span>
        </div>

        <div>
          <strong>
            {restaurant.price}
          </strong>

          <span>
            💰 Price
          </span>
        </div>

        <div>
          <strong className="open-status">
            {restaurant.status}
          </strong>

          <span>
            🟢 Restaurant
          </span>
        </div>

      </section>

      {/* ABOUT */}

      <section className="restaurant-about">

        <h2>About Restaurant</h2>

        <p>
          {showMore
            ? restaurant.description
            : `${restaurant.description.substring(
                0,
                150
              )}...`}
        </p>

        <button
          onClick={() =>
            setShowMore(!showMore)
          }
        >
          {showMore
            ? "Show Less"
            : "Read More"}
        </button>

      </section>

      {/* SEARCH MENU */}

      <section className="menu-search-section">

        <div className="menu-search-box">

          <FaSearch />

          <input
            type="text"
            placeholder="Search in menu..."
            value={searchMenu}
            onChange={(e) =>
              setSearchMenu(e.target.value)
            }
          />

        </div>

      </section>

      {/* MENU CATEGORIES */}

      <section className="menu-category-bar">

        {categories.map((category) => (
          <button
            key={category}
            className={
              activeCategory === category
                ? "menu-category-active"
                : ""
            }
            onClick={() =>
              setActiveCategory(category)
            }
          >
            {category}
          </button>
        ))}

      </section>

      {/* MENU */}

      <section className="restaurant-menu-section">

        <div className="menu-section-heading">

          <div>
            <h2>
              {activeCategory}
            </h2>

            <p>
              {filteredMenu.length} items
            </p>
          </div>

        </div>

        {filteredMenu.length > 0 ? (
          <div className="restaurant-menu-list">

            {filteredMenu.map((item) => (

              <MenuItem
                key={item.id}
                item={item}
                quantity={
                  cartItems[item.id] || 0
                }
                onIncrease={() =>
                  increaseItem(item)
                }
                onDecrease={() =>
                  decreaseItem(item)
                }
              />

            ))}

          </div>
        ) : (
          <div className="menu-empty">

            <div>🍽️</div>

            <h3>
              No items found
            </h3>

            <p>
              Try another search.
            </p>

          </div>
        )}

      </section>

      {/* CART BAR */}

      {totalItems > 0 && (
        <div className="restaurant-cart-bar">

          <div>
            <strong>
              {totalItems} item
              {totalItems > 1
                ? "s"
                : ""}
            </strong>

            <span>
              Added to cart
            </span>
          </div>

          <button>
            View Cart
            <FaArrowLeft
              style={{
                transform:
                  "rotate(180deg)",
              }}
            />
          </button>

        </div>
      )}

    </main>
  );
}

/* MENU ITEM */

function MenuItem({
  item,
  quantity,
  onIncrease,
  onDecrease,
}) {
  return (
    <article className="restaurant-menu-item">

      <div className="menu-item-content">

        {/* VEG / NON VEG */}

        <span
          className={
            item.type === "veg"
              ? "food-type veg"
              : "food-type nonveg"
          }
        >
          <span></span>
        </span>

        <h3>{item.name}</h3>

        <div className="menu-item-rating">
          <FaStar />
          {item.rating}
        </div>

        <strong className="menu-item-price">
          ₹{item.price}
        </strong>

        <p>
          {item.description}
        </p>

      </div>

      <div className="menu-item-image">

        <img
          src={item.image}
          alt={item.name}
        />

        <div className="add-control">

          {quantity > 0 ? (
            <div className="quantity-control">

              <button
                onClick={onDecrease}
              >
                <FaMinus />
              </button>

              <span>
                {quantity}
              </span>

              <button
                onClick={onIncrease}
              >
                <FaPlus />
              </button>

            </div>
          ) : (
            <button
              className="add-item-button"
              onClick={onIncrease}
            >
              <FaPlus />
              Add
            </button>
          )}

        </div>

      </div>

    </article>
  );
}

export default RestaurantDetail;s