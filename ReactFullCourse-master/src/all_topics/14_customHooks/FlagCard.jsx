import React from "react";

const FlagCard = (ele) => {
  return (
    <div>
      <h2>{ele.name}</h2>
      <img src={ele.flag} alt={ele.abbr} height={100} width={150} />
    </div>
  );
};

export default FlagCard;
