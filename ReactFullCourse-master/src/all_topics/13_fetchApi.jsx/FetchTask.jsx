import React, { useEffect, useState } from "react";
import style from "./FetchTask.module.css";

const FetchTask = () => {
  // to store dropdown data
  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [selectedCity, setSelectedCity] = useState("");

  // to store api data
  const [allCountries, setAllCountries] = useState([]);
  const [allState, setAllState] = useState([]);
  const [allCity, setAllCity] = useState([]);

  // to enable/disable select tags
  const [isStateDisable, setIsStateDisable] = useState(true);
  const [isCityDisable, setIsCityDisable] = useState(true);

  const [userData, setUserData] = useState({
    country:"",
    state:"",
    city:"",
  })

  // to get all countries
  useEffect(() => {
    async function getAllCountries() {
      let resp = await fetch(
        "https://crio-location-selector.onrender.com/countries"
      );
      let countriesData = await resp.json();
      setAllCountries(countriesData);
    }
    getAllCountries();
  }, []);

  // to get all state
  useEffect(() => {
    if (!selectedCountry) return;
    setIsStateDisable(false);
    async function getAllState() {
      let resp = await fetch(
        `https://crio-location-selector.onrender.com/country=${selectedCountry}/states`
      );
      let stateData = await resp.json();
      setAllState(stateData);
    }
    getAllState();
  }, [selectedCountry]);

  // to get all city
  useEffect(() => {
    if (!selectedState) return;
    setIsCityDisable(false);
    async function getAllCity() {
      let resp = await fetch(
        `https://crio-location-selector.onrender.com/country=${selectedCountry}/state=${selectedState}/cities`
      );
      let cityData = await resp.json();
      setAllCity(cityData);
    }
    getAllCity();
  }, [selectedState]);


  useEffect(()=>{
    if(!selectedCity) return;

    setUserData({
      country:selectedCountry,
      state:selectedState,
      city:selectedCity,
    }, [selectedCity])
  })
  return (
    <div className={style.FetchTaskContainer}>
      <h2>Fetch Task-1</h2>
      <section>

        <select
          name="country"
          id="country"
          value={selectedCountry}
          onChange={(e) => setSelectedCountry(e.target.value)}
        >
          <option value="" disabled>
            select country
          </option>
          {allCountries.map((countryName, idx) => {
            return (
              <option value={countryName} key={idx}>
                {countryName}
              </option>
            );
          })}
        </select>

        <select
          name="state"
          id="state"
          value={selectedState}
          onChange={(e) => setSelectedState(e.target.value)}
          disabled={isStateDisable}
        >
          <option value="" disabled>
            select state
          </option>
          {allState.map((stateName, idx) => {
            return (
              <option value={stateName} key={idx}>
                {stateName}
              </option>
            );
          })}
        </select>

        <select
          name="city"
          id="city"
          value={selectedCity}
          onChange={(e) => setSelectedCity(e.target.value)}
          disabled={isCityDisable}
        >
          <option value="" disabled>
            select city
          </option>
          {allCity.map((cityName, idx) => {
            return (
              <option value={cityName} key={idx}>
                {cityName}
              </option>
            );
          })}
        </select>

         
        {!selectedCity ? null : <h1>Country : {userData.country}  State : {userData.state}  City :{userData.city}</h1>}
      
      </section>
    </div>
  );
};

export default FetchTask;
