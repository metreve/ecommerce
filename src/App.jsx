import { useState } from "react";
import "./App.css";
import Middle from "./components/organisms/Middle";
import Topbar from "./components/organisms/Topbar";

function App() {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (count) => {
    setCartItems([
      { name: "Fall Limited Edition Sneakers", price: 125, count },
    ]);
  };

  return (
    <>
      <div className="container h-full w-full flex gap-9 flex-col">
        <Topbar cartItems={cartItems} />
        <Middle addToCart={addToCart} />
      </div>
    </>
  );
}

export default App;
