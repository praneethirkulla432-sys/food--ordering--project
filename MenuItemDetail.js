import React, { useState } from "react";
import {
  FaArrowLeft,
  FaHeart,
  FaStar,
  FaMinus,
  FaPlus,
  FaShoppingCart,
  FaCheck,
} from "react-icons/fa";

function MenuItemDetail({ onBack }) {
  const [quantity, setQuantity] = useState(1);
  const [favorite, setFavorite] = useState(false);
  const [size, setSize] = useState("Regular");
  const [spice, setSpice] = useState("Medium");
  const [extras, setExtras] = useState([]);

  const item = {
    name: "Chicken Biryani",
    price: 280,
    rating: 4.9,
    reviews: "1.2K",
    image:
      "https://images.unsplash.com/photo-1631515242808-497c3fbd3972?w=1000",
    description:
      "Aromatic basmati rice cooked with tender chicken, traditional spices, fried onions and fresh herbs.",
  };

  const sizes = [
    { name: "Regular", price: 0 },
    { name: "Large", price: 70 },
    { name: "Family", price: 150 },
  ];

  const extraItems = [
    { name: "Extra Chicken", price: 80 },
    { name: "Boiled Egg", price: 30 },
    { name: "Raita", price: 40 },
  ];

  const toggleExtra = (extra) => {
    if (extras.includes(extra.name)) {
      setExtras(extras.filter((x) => x !== extra.name));
    } else {
      setExtras([...extras, extra.name]);
    }
  };

  const sizePrice =
    sizes.find((x) => x.name === size)?.price || 0;

  const extraPrice = extraItems
    .filter((x) => extras.includes(x.name))
    .reduce((total, x) => total + x.price, 0);

  const total =
    (item.price + sizePrice + extraPrice) * quantity;

  return (
    <div className="menu-detail-page">

      {/* HEADER */}
      <div className="menu-header">

        <button onClick={onBack}>
          <FaArrowLeft />
        </button>

        <h2>Item Details</h2>

        <button
          onClick={() => setFavorite(!favorite)}
        >
          <FaHeart
            className={
              favorite ? "heart-active" : ""
            }
          />
        </button>

      </div>

      {/* IMAGE */}
      <div className="food-image">

        <img
          src={item.image}
          alt={item.name}
        />

        <div className="food-tag">
          🔴 Non-Vegetarian
        </div>

      </div>

      {/* DETAILS */}
      <div className="food-details">

        <div className="food-title">

          <div>
            <h1>{item.name}</h1>

            <div className="rating">
              <FaStar />
              {item.rating}
              <span>
                ({item.reviews} reviews)
              </span>
            </div>
          </div>

          <strong>₹{item.price}</strong>

        </div>

        <p className="description">
          {item.description}
        </p>

      </div>

      {/* SIZE */}
      <div className="option-box">

        <div className="option-title">
          <div>
            <h3>Choose Size</h3>
            <p>Select your preferred portion</p>
          </div>

          <span>Required</span>
        </div>

        {sizes.map((itemSize) => (

          <button
            className={
              size === itemSize.name
                ? "option selected"
                : "option"
            }
            onClick={() =>
              setSize(itemSize.name)
            }
            key={itemSize.name}
          >

            <div className="option-left">

              <span className="radio">

                {size === itemSize.name && (
                  <FaCheck />
                )}

              </span>

              {itemSize.name}

            </div>

            <strong>
              {itemSize.price === 0
                ? "₹" + item.price
                : "+₹" + itemSize.price}
            </strong>

          </button>

        ))}

      </div>

      {/* SPICE */}
      <div className="option-box">

        <div className="option-title">
          <div>
            <h3>Spice Level</h3>
            <p>Choose how spicy you want it</p>
          </div>
        </div>

        <div className="spice-buttons">

          {["Mild", "Medium", "Spicy"].map(
            (level) => (

              <button
                key={level}
                className={
                  spice === level
                    ? "spice active"
                    : "spice"
                }
                onClick={() =>
                  setSpice(level)
                }
              >
                {level}
              </button>

            )
          )}

        </div>

      </div>

      {/* EXTRAS */}
      <div className="option-box">

        <div className="option-title">

          <div>
            <h3>Add Extras</h3>
            <p>Make your meal better</p>
          </div>

          <span>Optional</span>

        </div>

        {extraItems.map((extra) => {

          const selected = extras.includes(
            extra.name
          );

          return (
            <button
              className={
                selected
                  ? "extra selected"
                  : "extra"
              }
              key={extra.name}
              onClick={() =>
                toggleExtra(extra)
              }
            >

              <div className="option-left">

                <span
                  className={
                    selected
                      ? "checkbox checked"
                      : "checkbox"
                  }
                >
                  {selected && <FaCheck />}
                </span>

                {extra.name}

              </div>

              <strong>
                +₹{extra.price}
              </strong>

            </button>
          );
        })}

      </div>

      {/* SPECIAL INSTRUCTIONS */}
      <div className="option-box">

        <div className="option-title">

          <div>
            <h3>Special Instructions</h3>
            <p>
              Tell the restaurant your preferences
            </p>
          </div>

          <span>Optional</span>

        </div>

        <textarea
          placeholder="Example: Make it less spicy..."
        ></textarea>

      </div>

      {/* BOTTOM CART */}
      <div className="bottom-cart">

        <div className="quantity">

          <button
            onClick={() =>
              setQuantity(
                Math.max(1, quantity - 1)
              )
            }
          >
            <FaMinus />
          </button>

          <span>{quantity}</span>

          <button
            onClick={() =>
              setQuantity(quantity + 1)
            }
          >
            <FaPlus />
          </button>

        </div>

        <button
          className="cart-button"
          onClick={() =>
            alert(
              `${quantity} × ${item.name} added to cart`
            )
          }
        >
          <FaShoppingCart />

          <span>Add to Cart</span>

          <strong>₹{total}</strong>

        </button>

      </div>

    </div>
  );
}

export default MenuItemDetail;