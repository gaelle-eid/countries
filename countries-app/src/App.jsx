
import { createBrowserRouter, RouterProvider } from "react-router";
import HomePage from './Pages/HomePage/HomePage';
import "./App.css";
import "./index.css";
import CountryPage from './Pages/CountryPage/CountryPage.jsx';



const router= createBrowserRouter([
{
   path:"/",
   element:<HomePage/>,
   loader: async() =>{
    //fetches the data of the API
    const response= await fetch("https://restcountries.com/v3.1/all?fields=name,flags,population,region,capital");
    const countries= await response.json(); //fike mtl ydek l project ella eza aatit error
    const updatedCountries = countries.slice(0,30); //instead of 250 , btfarjine bs l 10 w bthtele yehn b new variable
    console.log(updatedCountries);
    return updatedCountries; //hyda l array of data
   }, 
},

{
  path: "/country/:name",
  element: <CountryPage />,
  loader: async ({ params }) => {
    let response = await fetch(
      `https://restcountries.com/v3.1/name/${params.name}?fullText=true&fields=name,flags,population,region,capital,nativeName,subregion,currencies,tld,borders,languages`
    );
    let data = await response.json();
    return data;
  },
},



])


function App() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App
