import React from "react";
import PropTypes from "prop-types";

function ItemView(props) {
  const { item, onClickingDelete, onClickingEdit, onClickingBuy, onClickingRestock } = props;
  
  const imageSizing = {
    width: "100%",
    borderRadius: "12px 12px 0 0",
    borderBottom: "1px solid lightgray"
  }

  const containerDivStyles = {
    maxWidth: "50%"
  }

  const mainDivStyles = {
    border: "1px solid lightgray",
    borderRadius: "12px"
  }

  const textAreaStyles = {
    padding: "4%",
    paddingLeft: "8%",
    overflowX: "hidden"
  }

  const purchaseButtonStyles = {
    display: "inline-flex",
    alignItems: "center"
  }

  const buttonAreaStyles = {
    justifyContent: "center"
  }
  
  return (
    <React.Fragment>
      <div style={containerDivStyles}>
        <h1 className="text-center">Item Details</h1>
        <div style={mainDivStyles}>
          <img src={props.checkColor(item.color)} alt={`${item.color} jersey`} style={imageSizing}/>
          <div className="row">
            <div style={textAreaStyles} className="col-md-9">
              <h3>{item.name} - {item.color}</h3>
              <p>{item.description}</p>
              <p><em>${item.price}</em> - Stock: <em>{item.stock}</em></p>
            </div>
            <div className="col-md-3" style={purchaseButtonStyles}>
              <button className="btn btn-outline-success" id={item.id} onClick={() => onClickingBuy()}>Buy Item</button>
            </div>
          </div>
          <hr/>
          <div style={buttonAreaStyles} className="row mb-3">
            <div className="col-md-4 text-center">
              <button className="btn btn-outline-secondary" onClick={onClickingEdit}>Edit Item</button>
            </div>
            <div className="col-md-4 text-center">
              <button className="btn btn-outline-secondary" onClick={() => onClickingDelete(item.id)}>Delete Item</button>
            </div>
            <div className="col-md-4 text-center">
            <button className="btn btn-outline-secondary" onClick={() => onClickingRestock(item)}>Restock Item</button>
            </div>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
}

ItemView.propTypes = {
  item: PropTypes.object,
  onClickingDelete: PropTypes.func,
  onClickingEdit: PropTypes.func
}

export default ItemView;