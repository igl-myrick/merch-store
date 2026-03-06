import React from "react";
import PropTypes from "prop-types";

function Item(props) {
  const imageSizing = {
    width: "100%",
    borderRadius: "12px 12px 0 0",
    borderBottom: "1px solid lightgray"
  }

  const divStyles = {
    border: "1px solid lightgray",
    borderRadius: "12px"
  }

  const textAreaStyles = {
    padding: "4%",
    paddingLeft: "8%",
    overflowX: "hidden"
  }

  return (
    <React.Fragment>
      <div onClick={() => props.whenItemClicked(props.id)} style={divStyles}>
        <img src={props.imgSrc} alt={`${props.color} jersey`} style={imageSizing}/>
        <div style={textAreaStyles}>
          <h3>{props.name} - {props.color}</h3>
          <p>{props.description}</p>
          <p><em>${props.price}</em> - Stock: <em>{props.stock}</em></p>
        </div>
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