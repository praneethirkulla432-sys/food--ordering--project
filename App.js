import RestaurantDetail from "./RestaurantDetail";

onRestaurantSelect=(restaurant) => {
  setSelectedRestaurant(restaurant);
  setScreen("restaurant");
}
{screen === "restaurant" && (
  <RestaurantDetail
    restaurant={selectedRestaurant}
    onBack={() => setScreen("home")}
    onAddToCart={(item) => {
      addToCart(item);
    }}
  />
)}