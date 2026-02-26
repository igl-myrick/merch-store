import React from "react";
import PropTypes from "prop-types";
import ReusableForm from "./ReusableForm";

function EditItemForm(props) {
  const { item, onItemEdit } = props;

  function handleEditItemFormSubmission(event) {
    event.preventDefault();
    onItemEdit({
      name: event.target.name.value,
      color: event.target.color.value,
      description: event.target.description.value,
      price: event.target.price.value,
      stock: event.target.stock.value,
      id: item.id
    });
  }

  return (
    <React.Fragment>
      <ReusableForm
        formSubmissionHandler={handleEditItemFormSubmission}
        buttonText={"Update Item"}/>
    </React.Fragment>
  );
}

EditItemForm.propTypes = {
  onItemEdit: PropTypes.func
}

export default EditItemForm;