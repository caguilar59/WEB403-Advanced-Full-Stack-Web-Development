import { ADD_ITEM, UPDATE_ITEM, DELETE_ITEM } from './actionTypes';
//Action Functions
// ADD ITEM
const addItem = (itemId, itemName, itemPrice, itemDesc, qty) => {
    return {
        type: ADD_ITEM,
        payload: {
            itemId,
            itemName,
            itemPrice,
            itemDesc,
            qty
        }
    };
};

// UPDATE ITEM
const updateItem = (itemId, qty) => {
    return {
        type: UPDATE_ITEM,
        payload: {
            itemId,
            qty
        }
    };
};

// DELETE ITEM
const deleteItem = (itemId) => {
    return {
        type: DELETE_ITEM,
        payload: {
            itemId
        }
    };
};

export { addItem, updateItem, deleteItem };
