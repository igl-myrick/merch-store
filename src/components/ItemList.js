import React from "react";
import Item from "./Item";
import PropTypes from "prop-types";

function ItemList(props) {
  const colStyle = {
    maxWidth: "33%",
    padding: "1.25%"
  }

  return (
    <React.Fragment>
      {props.itemList.map((item) => 
        <div style={colStyle} key={item.id}>
          <Item
            imgSrc={props.checkColor(item.color)}
            whenItemClicked={props.onItemSelection}
            name={item.name}
            color={item.color}
            description={item.description}
            price={item.price}
            stock={item.stock}
            id={item.id}/>
        </div>
      )}
    </React.Fragment>
  );
}

ItemList.propTypes = {
  itemList: PropTypes.array,
  onItemSelection: PropTypes.func
}

export default ItemList;