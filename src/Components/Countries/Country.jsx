import { useState } from "react";

const  Country = ({para}) => {
    console.log(para)
    const {name,flags} = para

    const [visited,setVisited] = useState(false)

    
    const handleVisited = () =>{
        setVisited(!visited) 
    }

    return (
        <div className="country-box">
            <h4>Name: {name.common}</h4>
            <img src={flags.png} alt="" />
            <button className="country-button" onClick={handleVisited}>{visited? "Visited" : "Want to Go"}</button>
        </div>
    );
};

export default Country