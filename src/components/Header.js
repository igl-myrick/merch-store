import React from "react";

function Header(props) {
  const { handleClick, buttonText } = props;

  const textStyles = {
    paddingTop: "10px"
  }

  return (
    <React.Fragment>
      <h1 style={textStyles}>Merch Store</h1>
      <button onClick={handleClick}>{buttonText}</button>
      <hr/>
    </React.Fragment>
  );
}

export default Header;