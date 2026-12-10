import React from "react";

const Card = (props) => {
  return (
    <div className="parent">
      <div className="card">
        <img
          src="https://images.unsplash.com/photo-1606041008023-472dfb5e530f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
          alt=""
        />
        <h1>{props.user}, {props.age} </h1>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Soluta, non?
        </p>
        <button>View profile</button>
      </div>
    </div>
  );
};

export default Card;
