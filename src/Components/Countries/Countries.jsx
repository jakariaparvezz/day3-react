import { useEffect, useState } from "react";
import './countries.css'
import Country from "./Country";

const Countries = () => {

    const [countries,setCountries] = useState([])

    useEffect(() =>{
        fetch('https://restcountries.com/v3.1/all?fields=name,flags')
        .then(res => res.json())
        .then(data => setCountries(data))
    },[])

    return (
        <div>
            <h2>Countries: {countries.length}</h2>
            <div className="container">
                {
                    countries.map(country => <Country para= {country}></Country>)
                }
            </div>
            
        </div>
    );
};

export default Countries;