import React from "react";

const Button = ({ setCartCount }) => {
  
    const updateCart = () => {
    setCartCount((prevState) => prevState + 1);
     };

  return <button onClick={updateCart}>Add to cart</button>;
};

export default Button;
