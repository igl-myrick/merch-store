import React from "react";
import PropTypes from "prop-types";

function ItemView(props) {
  const { item, onClickingDelete, onClickingEdit } = props;

  return (
    <React.Fragment>
      <h1>Item Details</h1>
      <h3>{item.name} - {item.color}</h3>
      <p>{item.description}</p>
      <p><em>${props.price}</em> - Stock: <em>{props.stock}</em></p>
      <button onClick={onClickingEdit}>Edit Item</button>
      <button onClick={() => onClickingDelete(item.id)}>Delete Item</button>
      <hr/>
    </React.Fragment>
  );
}

ItemView.propTypes = {
  item: PropTypes.object,
  onClickingDelete: PropTypes.func,
  onClickingEdit: PropTypes.func
}

export default ItemView;