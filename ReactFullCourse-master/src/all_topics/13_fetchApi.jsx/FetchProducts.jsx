import React, { useEffect, useState } from "react";

const FetchProducts = () => {
  const [prod, setProd] = useState([]);
  async function getProd() {
    let response = await fetch("https://fakestoreapi.in/api/products");
    let data = await response.json();
    console.log(data);
    setProd(data.products);
  }
  useEffect(() => {
    getProd();
  }, []);
  console.log(prod);

  return (
    <div>
      <h1>Fetch Products</h1>
      {prod.map((ele, idx) => {
        return (
          <div key={idx}>
            <img src={ele.image} alt="" />
            <h2>{ele.id}</h2>
            <h2>{ele.brand}</h2>
            <h2>{ele.color}</h2>
            <h2>{ele.price}</h2>
          </div>
        );
      })}
    </div>
  );
};

export default FetchProducts;
