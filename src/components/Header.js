import React from "react";

function Header(props) {
  const { handleClick, buttonText } = props;

  const textStyles = {
    paddingTop: "10px"
  }

  const buttonStyles = {
    float: "right",
    width: "fit-content",
    height: "fit-content",
    marginTop: "3%",
    marginRight: "3%"
  }

  return (
    <React.Fragment>
      <div className="row">
        <h1 className="col" style={textStyles}>Merch Store</h1>
        <div className="col">
          <button className="btn btn-primary" onClick={handleClick} style={buttonStyles}>{buttonText}</button>
        </div>
      </div>
      <hr/>
    </React.Fragment>
  );
}

export default Header;