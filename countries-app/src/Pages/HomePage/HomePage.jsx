import React, { useState } from "react";
import { useLoaderData } from "react-router";
import SearchBar from "../../components/SearchBar/SearchBar";
import Filter from "../../components/Filter/Filter";
import Countries from "../../components/Countries/Countries";
import Header from "../../components/Header/Header";

const HomePage = () => {
  const countries = useLoaderData();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("");


  const filteredCountries = countries.filter((country) => {
    const matchesRegion = selectedRegion
      ? country.region === selectedRegion
      : true;

    const matchesSearch = country.name.common
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    return matchesRegion && matchesSearch;
  });

  return (
    <>
      <Header />
      <div className="controls-container">
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <Filter selectedRegion={selectedRegion} setSelectedRegion={setSelectedRegion} />
      </div>
      <Countries countries={filteredCountries} />
    </>
  );
};

export default HomePage;
