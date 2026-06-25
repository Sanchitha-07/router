import React from "react";

function Course(props){
    return(
        <>
        <div className="Course">
            <h1>{props.name}</h1>
            <p>{props.des}</p>
            <h3>{props.price}</h3>

        </div>

        </>
    );
}

export default Course