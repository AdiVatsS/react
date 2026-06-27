import React from "react";
import { useApi } from "./CustomHooks";
import FlagCard from "./FlagCard";

const Flags = () => {
  let flagData = useApi("https://xcountries-backend.azurewebsites.net/all");
  console.log(flagData);
  
  return <div>flags
    <section >
        {flagData.legth === 0 ? <h1>Loading.....</h1> : flagData.map((ele, idx) => {
            return <FlagCard key={idx} ele={ele}/>;
          })}
    </section>
  </div>;
};

export default Flags;
