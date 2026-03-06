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
      <div class="row">
        <h1 class="col" style={textStyles}>Merch Store</h1>
        <div class="col">
          <button class="btn btn-primary" onClick={handleClick} style={buttonStyles}>{buttonText}</button>
        </div>
      </div>
      <hr/>
    </React.Fragment>
  );
}

export default Header;