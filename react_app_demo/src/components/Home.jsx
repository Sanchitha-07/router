import React from "react";
import herrr from "../assets/hero.png";

function Home(props){
    return(
        <>
        <div className="Home">
            <img src={herrr}/>
            <h1>{props.name}</h1>
            <p>{props.des}</p>
            <h3>{props.price}</h3>
        </div>
        </>
    );
}

export default Home