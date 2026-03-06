import React from "react";
import PropTypes from "prop-types";

function ReusableForm(props) {
  const { formSubmissionHandler, buttonText } = props;
  const formStyles = {textAlign: "center"}

  return (
    <React.Fragment>
      <form class="col-md-4" style={formStyles} onSubmit={formSubmissionHandler}>
        <div class="input-group mb-3">
          <input
            class="form-control"
            type="text"
            name="name"
            placeholder="Item Name"
            maxLength={12}
            required/>
          <span class="input-group-text">Max Length: 12</span>
        </div>

        <select class="form-select mb-3" required name="color" id="color">
          <option value="">Choose a color</option>
          <option value="Blue">Blue</option>
          <option value="Green">Green</option>
          <option value="Orange">Orange</option>
          <option value="Red">Red</option>
          <option value="Striped">Striped</option>
        </select>


        <div class="input-group mb-3">
          <textarea
            class="form-control"
            name="description"
            placeholder="Description"
            maxLength={36}
            required/>
          <span class="input-group-text">Max Length: 36</span>
        </div>

        <input
          class="form-control mb-3"
          type="number"
          name="price"
          placeholder="Price"
          max={9999}
          required/>
          
        <input
          class="form-control mb-3"
          type="number"
          name="stock"
          placeholder="Stock"
          max={9999}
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