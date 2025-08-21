"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [data, setData] = useState([]);

  const getData = async () => {
    await fetch("https://restcountries.com/v3.1/independent?status=true")
      .then((res) => res.json())
      .then((response) => {
        setData(response);
      })
      .catch((error) => console.log("Error", error));
  };

  useEffect(() => {
    getData();
  }, []);

  if (data.length < 1) {
    return <div>Loading ...</div>;
  }

  return (
    <div>
      <div className="header">
        <h1>All countries</h1>
        <input placeholder="search here" />
      </div>

      <div className="container">
        {data.map((country) => (
          <div key={country.cca3} className="country_card">
            <h2>
              {country.name.common} {country.flag}
            </h2>
            <p>capital: {country.capital ? country.capital[0] : "N/A"}</p>
            <p>population: {country.population.toLocaleString()}</p>
            <p>area: {country.area.toLocaleString()} km²</p>
            <img src={country.flags.png} alt={country.name.common} />
          </div>
        ))}
      </div>
    </div>
  );
}
