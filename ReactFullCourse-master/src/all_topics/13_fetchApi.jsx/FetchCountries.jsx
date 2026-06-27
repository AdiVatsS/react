import React, { useEffect, useState } from "react";

const FetchCountries = () => {
  const [countries, setCountries] = useState([]);

  async function getCountries() {
    let response = await fetch(
      "https://xcountries-backend.azurewebsites.net/all"
    );
    let data = await response.json();
    console.log(data); // [{…}, {…}, {…}, {…}, {…}, {…}]
    setCountries(data); //storing users data in state
  }
  useEffect(() => {
    getCountries();
  }, []);

  return (
    <div>
      <h1>Fetch countries </h1>
      <section
        style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)" }}
      >
        {countries.length === 0 ? (
          <h3> Loading......</h3>
        ) : (
          countries.map((ele, idx) => {
            return (
              <div key={idx}>
                <h2>{ele.name}</h2>
                <img src={ele.flag} alt={ele.abbr} height={100} width={150} />
              </div>
            );
          })
        )}
      </section>
    </div>
  );
};

export default FetchCountries;
