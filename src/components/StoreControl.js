import React, { useState } from "react";
import NewItemForm from "./NewItemForm";
import EditItemForm from "./EditItemForm";
import ItemList from "./ItemList";
import ItemView from "./ItemView";
import Header from "./Header";
import BlueJersey from "../img/blue-jersey.jpg";
import GreenJersey from "../img/green-jersey.jpg";
import OrangeJersey from "../img/orange-jersey.jpg";
import RedJersey from "../img/red-jersey.jpg";
import StripedJersey from "../img/striped-jersey.jpg";

function StoreControl() {
  const [formVisibleOnPage, setFormVisibleOnPage] = useState(false);
  const [mainItemList, setMainItemList] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  const handleClick = () => {
    if (selectedItem !== null) {
      setFormVisibleOnPage(false);
      setSelectedItem(null);
      setIsEditing(false);
    } else {
      setFormVisibleOnPage(!formVisibleOnPage);
    }
  }

  const handleAddingNewItemToList = (newItem) => {
    const newMainItemList = mainItemList.concat(newItem);
    setMainItemList(newMainItemList);
    setFormVisibleOnPage(false);
  }

  const handleChangingSelectedItem = (id) => {
    const selection = mainItemList.find(item => item.id === id);
    setSelectedItem(selection);
  }

  const handleItemDeletion = (id) => {
    const newMainItemList = mainItemList.filter(item => item.id !== id);
    setMainItemList(newMainItemList);
    setSelectedItem(null);
  }

  const handleEditClick = () => {
    setIsEditing(true);
  }

  const handleEditItem = (itemToEdit) => {
    const editedItemList =  mainItemList.map(item => 
      item.id === selectedItem.id ? itemToEdit : item
    );

    setMainItemList(editedItemList);
    setIsEditing(false);
    setSelectedItem(null);
  }

  const handleUpdateStock = () => {
    const editedItemList = mainItemList.map(item =>
      item.id === selectedItem.id ? selectedItem : item
    );
    setMainItemList(editedItemList);
  }

  const handleBuyingItem = () => {
    if (parseInt(selectedItem.stock) > 1) {
      setSelectedItem({...selectedItem, stock: parseInt(selectedItem.stock) - 1});
      console.log(selectedItem);
      handleUpdateStock();
    } else {
      toggleBtn();
      setSelectedItem({...selectedItem, stock: parseInt(selectedItem.stock) - 1});
      handleUpdateStock();
    }
  }

  const handleRestockingItem = () => {
    if (parseInt(selectedItem.stock) === 0) {
      toggleBtn();
      setSelectedItem({...selectedItem, stock: parseInt(selectedItem.stock) + 5});
      handleUpdateStock();
    } else {
      setSelectedItem({...selectedItem, stock: parseInt(selectedItem.stock) + 5});
      handleUpdateStock();
    }
  }

  const toggleBtn = () => {
    const btn = document.getElementById(selectedItem.id);
    btn.toggleAttribute("disabled");
  }

  const checkColor = (color) => {
    switch (color) {
      case "Blue":
        return BlueJersey;
      case "Green":
        return GreenJersey;
      case "Orange":
        return OrangeJersey;
      case "Red":
        return RedJersey;
      case "Striped":
        return StripedJersey;
      default:
        return StripedJersey;
    }
  };

  let currentlyVisibleState = null;
  let buttonText = null;

  if (isEditing) {
    currentlyVisibleState =(
      <EditItemForm
        item={selectedItem}
        onItemEdit={handleEditItem}/>
    );
    buttonText = "Return to Item List";
  } else if (selectedItem !== null) {
    currentlyVisibleState = 
      <ItemView
        item={selectedItem}
        onClickingDelete={handleItemDeletion}
        onClickingEdit={handleEditClick}
        onClickingBuy={handleBuyingItem}
        onClickingRestock={handleRestockingItem}
        checkColor={checkColor}
      />;
    buttonText = "Return to Item List";
  } else if (formVisibleOnPage) {
    currentlyVisibleState =
      <NewItemForm
        onNewItemCreation={handleAddingNewItemToList}
      />;
    buttonText = "Return to Item List";
  } else {
    if (mainItemList.length > 0) {
      currentlyVisibleState =
        <ItemList
          itemList={mainItemList}
          onItemSelection={handleChangingSelectedItem}
          checkColor={checkColor}
        />;
    } else {
      currentlyVisibleState = <p class="text-center fst-italic">No items yet...</p>
    }
    buttonText = "Add Item";
  }

  return (
    <React.Fragment>
      <div class="container">
        <Header handleClick={handleClick} buttonText={buttonText}/>
        <div class="row justify-content-center">
          {currentlyVisibleState}
        </div>
      </div>
    </React.Fragment>
  );
}

export default StoreControl;