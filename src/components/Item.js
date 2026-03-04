import React from "react";
import PropTypes from "prop-types";

function Item(props) {
  return (
    <React.Fragment>
      <div onClick={() => props.whenItemClicked(props.id)}>
        <img src={props.imgSrc} alt={`${props.color} jersey`}/>
        <h3>{props.name} - {props.color}</h3>
        <p>{props.description}</p>
        <p><em>${props.price}</em> - Stock: <em>{props.stock}</em></p>
      </div>
    </React.Fragment>
  );
}

Item.propTypes = {
  name: PropTypes.string,
  color: PropTypes.string,
  description: PropTypes.string, 
  id: PropTypes.string,
  whenItemClicked: PropTypes.func
}

export default Item;