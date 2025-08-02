import { useLoaderData, useNavigate } from "react-router";
import './CountryPage.css';
import Header  from "../../components/Header/Header";'../../components/Header/Header.jsx';

const CountryPage = () => {
  const country = useLoaderData(); // This is an array with one country object
  const navigate = useNavigate();
  console.log(country);

  return (
    <div>
       <Header />
    <div className="main">
     
      <button onClick={() => navigate(-1)} className="back-button">← Back</button>

      {country.map((oneCountry, index) => {
        
        const nativeNames = oneCountry.name.nativeName;
        const nativeNameValue = nativeNames ? Object.values(nativeNames)[0]?.common : "N/A";

        const currenciesObj = oneCountry.currencies;
        const currencies = currenciesObj
          ? Object.values(currenciesObj).map((cur) => cur.name).join(", ")
          : "N/A";

        
        const languagesObj = oneCountry.languages;
        const languages = languagesObj
          ? Object.values(languagesObj).join(", ")
          : "N/A";

        return (
          <div key={index} className="parent-container">
            
            <img src={oneCountry.flags.svg} alt="flag" className="image" />
            

            <div className="container">
              <div className="children-container">
                <div className="child1-container">
                  <h3 className="country-name">{oneCountry.name.common}</h3>

                  <p className="country-info">
                    <strong>Native Name: </strong>
                    {nativeNameValue}
                  </p>

                  <p className="country-info">
                    <strong>Population: </strong>{oneCountry.population}
                  </p>
                  <p className="country-info">
                    <strong>Region: </strong>{oneCountry.region}
                  </p>
                  <p className="country-info">
                    <strong>Sub Region: </strong>{oneCountry.subregion}
                  </p>
                  <p className="country-info">
                    <strong>Capital: </strong>{oneCountry.capital?.[0] || "N/A"}
                  </p>
                </div>

                <div className="child2-container">
                  <p className="country-info">
                    <strong>Top Level Domain: </strong>{oneCountry.tld?.[0] || "N/A"}
                  </p>

                  <p className="country-info">
                    <strong>Currencies: </strong>{currencies}
                  </p>

                  <p className="country-info">
                    <strong>Languages: </strong>{languages}
                  </p>
                </div>
              </div>

              <div className="border">
                <p><strong>Border Countries:</strong></p>
                {oneCountry.borders?.length > 0 ? (
                  oneCountry.borders.map((border, i) => (
                    <button key={i} className="border-btn">{border}</button>
                  ))
                ) : (
                  <span>No border countries</span>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
    </div>
  );
};

export default CountryPage;
