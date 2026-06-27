import React from "react";

const Cart = ({cartCount}) => {
  return (
    <h1>
      My cart <sup>{cartCount}</sup>
    </h1>
  );
};

export default Cart;
