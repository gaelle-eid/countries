import { useLoaderData , Link} from "react-router";
import './Styles.css';




const Countries = ({ countries }) => {/*props*/


  return (
    <div className="Allcountries_container">
      {countries.map((country, index) => ( //aam bemshe bel array countries 
       
          <Link to={`/country/${country.name.common}`} key={index} className="country_card">
          <img
            src={country.flags.svg}
            alt={ 'flag'}
            className='flag'
          />
           <div className='text_container'>
            <h3 className="country_name">{country.name.common}</h3>
            <p className="country_population"><strong>Population:</strong> {country.population.toLocaleString()}</p>
            <p className="country_region"><strong>Region:</strong> {country.region}</p>
            <p className="country_capital"><strong>Capital:</strong> {country.capital}</p> 
            
          </div>
        </Link>
      ))}
    </div>
  );
};

//lahze bl website mtrh mafi l api, capital hie array w bdna awal element w msh kln fiyun capitals krml hek fike thate:
//{country.capital?.[0] || "N/A"}
//bs awal 10 fyn so ma htyneha

export default Countries;
