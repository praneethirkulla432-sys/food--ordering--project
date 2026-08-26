import React, { useState } from "react";
import {
  FaSearch,
  FaStar,
  FaClock,
  FaHeart,
  FaMapMarkerAlt,
  FaSlidersH,
  FaArrowRight,
} from "react-icons/fa";

const restaurants = [
  {
    id: 1,
    name: "Spice Garden",
    cuisine: "Indian",
    rating: 4.8,
    reviews: "2.5K",
    time: "25-30 min",
    price: "₹₹",
    distance: "1.2 km",
    discount: "50% OFF",
    image:
      "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800",
  },

  {
    id: 2,
    name: "Pizza Palace",
    cuisine: "Italian",
    rating: 4.7,
    reviews: "1.8K",
    time: "20-25 min",
    price: "₹₹",
    distance: "2.1 km",
    discount: "30% OFF",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800",
  },

  {
    id: 3,
    name: "Burger Hub",
    cuisine: "Fast Food",
    rating: 4.5,
    reviews: "1.2K",
    time: "15-20 min",
    price: "₹",
    distance: "1.8 km",
    discount: "20% OFF",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800",
  },

  {
    id: 4,
    name: "Healthy Bowl",
    cuisine: "Healthy",
    rating: 4.6,
    reviews: "950",
    time: "20-30 min",
    price: "₹₹",
    distance: "2.5 km",
    discount: "25% OFF",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800",
  },

  {
    id: 5,
    name: "Biryani House",
    cuisine: "Indian",
    rating: 4.9,
    reviews: "3.2K",
    time: "30-35 min",
    price: "₹₹",
    distance: "3.0 km",
    discount: "40% OFF",
    image:
      "https://images.unsplash.com/photo-1631515242808-497c3fbd3972?w=800",
  },

  {
    id: 6,
    name: "Taco Fiesta",
    cuisine: "Mexican",
    rating: 4.4,
    reviews: "870",
    time: "25-30 min",
    price: "₹₹",
    distance: "2.7 km",
    discount: "20% OFF",
    image:
      "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=800",
  },

  {
    id: 7,
    name: "Dessert Corner",
    cuisine: "Desserts",
    rating: 4.8,
    reviews: "1.5K",
    time: "15-20 min",
    price: "₹",
    distance: "1.5 km",
    discount: "35% OFF",
    image:
      "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800",
  },

  {
    id: 8,
    name: "Chinese Wok",
    cuisine: "Chinese",
    rating: 4.6,
    reviews: "1.1K",
    time: "25-30 min",
    price: "₹₹",
    distance: "2.3 km",
    discount: "25% OFF",
    image:
      "https://images.unsplash.com/photo-1525755662778-989d0524087e?w=800",
  },
];

const categories = [
  {
    name: "All",
    emoji: "🍽️",
  },
  {
    name: "Indian",
    emoji: "🍛",
  },
  {
    name: "Italian",
    emoji: "🍕",
  },
  {
    name: "Fast Food",
    emoji: "🍔",
  },
  {
    name: "Chinese",
    emoji: "🥡",
  },
  {
    name: "Mexican",
    emoji: "🌮",
  },
  {
    name: "Healthy",
    emoji: "🥗",
  },
  {
    name: "Desserts",
    emoji: "🍰",
  },
];

function RestaurantList({ onRestaurantSelect }) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState("All");

  const [sort, setSort] = useState("Recommended");

  const [favorites, setFavorites] = useState([]);

  const toggleFavorite = (id) => {
    if (favorites.includes(id)) {
      setFavorites(
        favorites.filter((favorite) => favorite !== id)
      );
    } else {
      setFavorites([...favorites, id]);
    }
  };

  const filteredRestaurants = restaurants
    .filter((restaurant) => {
      const matchesSearch =
        restaurant.name
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        restaurant.cuisine
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesCategory =
        selectedCategory === "All" ||
        restaurant.cuisine === selectedCategory;

      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sort === "Rating") {
        return b.rating - a.rating;
      }

      if (sort === "Delivery Time") {
        return (
          parseInt(a.time) - parseInt(b.time)
        );
      }

      return 0;
    });

  return (
    <main className="restaurant-list-page">

      {/* PAGE HEADER */}

      <section className="restaurant-list-header">

        <div>
          <div className="location-small">
            <FaMapMarkerAlt />
            <span>Delivering to</span>
          </div>

          <h1>Restaurants Near You</h1>

          <p>
            Discover delicious food from the best
            restaurants around you.
          </p>
        </div>

        <div className="location-badge">
          <FaMapMarkerAlt />
          <span>Hyderabad</span>
        </div>

      </section>

      {/* SEARCH */}

      <section className="restaurant-search-area">

        <div className="restaurant-search">

          <FaSearch />

          <input
            type="text"
            placeholder="Search restaurants or cuisines..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

          {search && (
            <button
              onClick={() => setSearch("")}
            >
              ×
            </button>
          )}

        </div>

        <button className="filter-button">
          <FaSlidersH />
          Filters
        </button>

      </section>

      {/* CATEGORIES */}

      <section className="restaurant-categories">

        {categories.map((category) => (
          <button
            key={category.name}
            className={
              selectedCategory === category.name
                ? "category-selected"
                : ""
            }
            onClick={() =>
              setSelectedCategory(category.name)
            }
          >
            <span>{category.emoji}</span>
            {category.name}
          </button>
        ))}

      </section>

      {/* FEATURED */}

      {selectedCategory === "All" &&
        search === "" && (
          <section className="featured-section">

            <div className="featured-banner">

              <div>
                <span>
                  🔥 SPECIAL OFFER
                </span>

                <h2>
                  Get 50% OFF
                  <br />
                  on your first order
                </h2>

                <p>
                  Use code FOODIE50
                </p>

                <button>
                  Order Now
                  <FaArrowRight />
                </button>
              </div>

              <div className="featured-food">
                🍕
              </div>

            </div>

          </section>
        )}

      {/* RESTAURANT HEADING */}

      <section className="restaurant-results-header">

        <div>
          <h2>
            {selectedCategory === "All"
              ? "Popular Restaurants"
              : `${selectedCategory} Restaurants`}
          </h2>

          <span>
            {filteredRestaurants.length} restaurants
            available
          </span>
        </div>

        <div className="sort-container">

          <label>Sort by:</label>

          <select
            value={sort}
            onChange={(e) =>
              setSort(e.target.value)
            }
          >
            <option>Recommended</option>
            <option>Rating</option>
            <option>Delivery Time</option>
          </select>

        </div>

      </section>

      {/* RESTAURANT GRID */}

      {filteredRestaurants.length > 0 ? (
        <section className="restaurant-list-grid">

          {filteredRestaurants.map(
            (restaurant) => (
              <RestaurantListCard
                key={restaurant.id}
                restaurant={restaurant}
                favorite={favorites.includes(
                  restaurant.id
                )}
                onFavorite={() =>
                  toggleFavorite(
                    restaurant.id
                  )
                }
                onClick={() =>
                  onRestaurantSelect &&
                  onRestaurantSelect(
                    restaurant
                  )
                }
              />
            )
          )}

        </section>
      ) : (
        <div className="restaurant-not-found">

          <div>🔍</div>

          <h2>
            No restaurants found
          </h2>

          <p>
            Try searching for another
            restaurant or cuisine.
          </p>

          <button
            onClick={() => {
              setSearch("");
              setSelectedCategory("All");
            }}
          >
            Show All Restaurants
          </button>

        </div>
      )}

    </main>
  );
}

/* RESTAURANT CARD */

function RestaurantListCard({
  restaurant,
  favorite,
  onFavorite,
  onClick,
}) {
  return (
    <article
      className="restaurant-list-card"
      onClick={onClick}
    >

      {/* IMAGE */}

      <div className="restaurant-list-image">

        <img
          src={restaurant.image}
          alt={restaurant.name}
        />

        {/* DISCOUNT */}

        <span className="restaurant-discount">
          {restaurant.discount}
        </span>

        {/* FAVORITE */}

        <button
          className={
            favorite
              ? "favorite-button favorite-active"
              : "favorite-button"
          }
          onClick={(e) => {
            e.stopPropagation();
            onFavorite();
          }}
        >
          <FaHeart />
        </button>

      </div>

      {/* CONTENT */}

      <div className="restaurant-list-info">

        <div className="restaurant-name-row">

          <h3>{restaurant.name}</h3>

          <span className="rating-badge">
            <FaStar />
            {restaurant.rating}
          </span>

        </div>

        <p className="restaurant-cuisine">
          {restaurant.cuisine}
        </p>

        <div className="restaurant-details">

          <span>
            <FaClock />
            {restaurant.time}
          </span>

          <span>
            {restaurant.price}
          </span>

          <span>
            {restaurant.distance}
          </span>

        </div>

        <div className="restaurant-card-footer">

          <span>
            ⭐ {restaurant.reviews} reviews
          </span>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onClick();
            }}
          >
            View Menu
            <FaArrowRight />
          </button>

        </div>

      </div>

    </article>
  );
}

export default RestaurantList;