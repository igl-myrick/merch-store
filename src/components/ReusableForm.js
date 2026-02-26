import React from "react";
import PropTypes from "prop-types";

function ReusableForm(props) {
  const { formSubmissionHandler, buttonText } = props;

  return (
    <React.Fragment>
      <form onSubmit={formSubmissionHandler}>
        <input
          type="text"
          name="name"
          placeholder="Item Name"/>
        <input
          type="text"
          name="color"
          placeholder="Color"/>
        <textarea
          name="description"
          placeholder="Description"/>
        <input
          type="number"
          name="price"
          placeholder="Price"/>
        <input
          type="number"
          name="stock"
          placeholder="Stock"/>
        <button type="submit">{buttonText}</button>
      </form>
    </React.Fragment>
  );
}

ReusableForm.propTypes = {
  formSubmissionHandler: PropTypes.func,
  buttonText: PropTypes.string
}

export default ReusableForm;