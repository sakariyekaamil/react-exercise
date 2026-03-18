import React, { createContext, useContext, useState } from "react";

const CartContext = createContext();

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);

  const products = [
    { id: 1, name: "Laptop", price: 800 },
    { id: 2, name: "Phone", price: 500 },
    { id: 3, name: "Headphones", price: 100 },
  ];

  const addToCart = (product) => {
    setCartItems([...cartItems, product]);
  };

  const removeFromCart = (id) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  const ProductItem = ({ product }) => {
    const { addToCart } = useContext(CartContext);

    return (
      <div style={{ border: "1px solid gray", padding: "10px", margin: "10px" }}>
        <h4>{product.name}</h4>
        <p>Price: ${product.price}</p>
        <button onClick={() => addToCart(product)}>Add to Cart</button>
      </div>
    );
  };

  const CartSummary = () => {
    const { cartItems, removeFromCart } = useContext(CartContext);

    const totalPrice = cartItems.reduce((total, item) => total + item.price, 0);

    return (
      <div style={{ marginTop: "20px" }}>
        <h3>Cart Summary</h3>
        <p>Total Items: {cartItems.length}</p>
        <p>Total Price: ${totalPrice}</p>

        <ul>
          {cartItems.map((item) => (
            <li key={item.id}>
              {item.name} - ${item.price}
              <button
                onClick={() => removeFromCart(item.id)}
                style={{ marginLeft: "10px" }}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      </div>
    );
  };

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart }}>
      <div style={{ textAlign: "center", marginTop: "40px" }}>
        <h1>Shopping Cart</h1>

        <h2>Products</h2>
        {products.map((product) => (
          <ProductItem key={product.id} product={product} />
        ))}

        <CartSummary />
      </div>
    </CartContext.Provider>
  );
};

export default Cart;