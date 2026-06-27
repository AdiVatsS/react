import React from "react";

const ReactCss = () => {
  const h1Style = {
    color: "white",
    backgroundColor: "blueviolet",
    boxShadow: "10px 10px 5px black",
  };
  return (
    <div>
        {/* //*  1. INLINE CSS */}
      <h1 style={h1Style}>style me using inline css</h1>
      <h1 style={{ textAlign: "center", backgroundColor: "yellow" }}>
        Hello World
      </h1>
      <button className="primary_btn">style me using global css</button>
    </div>
  );
};

export default ReactCss;
