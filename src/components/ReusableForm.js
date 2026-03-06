import React from "react";
import PropTypes from "prop-types";

function ReusableForm(props) {
  const { formSubmissionHandler, buttonText } = props;
  const formStyles = {textAlign: "center"}

  return (
    <React.Fragment>
      <form class="col-md-4" style={formStyles} onSubmit={formSubmissionHandler}>
        <input
          class="form-control mb-3"
          type="text"
          name="name"
          placeholder="Item Name"
          required/>

        <select class="form-select mb-3" required name="color" id="color">
          <option value="">Choose a color</option>
          <option value="Blue">Blue</option>
          <option value="Green">Green</option>
          <option value="Orange">Orange</option>
          <option value="Red">Red</option>
          <option value="Striped">Striped</option>
        </select>

        <textarea
          class="form-control mb-3"
          name="description"
          placeholder="Description"
          required/>

        <input
          class="form-control mb-3"
          type="number"
          name="price"
          placeholder="Price"
          required/>
          
        <input
          class="form-control mb-3"
          type="number"
          name="stock"
          placeholder="Stock"
          required/>
          
        <button class="btn btn-outline-secondary" type="submit">{buttonText}</button>
      </form>
    </React.Fragment>
  );
}

ReusableForm.propTypes = {
  formSubmissionHandler: PropTypes.func,
  buttonText: PropTypes.string
}

export default ReusableForm;