import reducer from './App';
import { addItem, updateItem, deleteItem } from './actionCreators';

let state = { cart: [] };

// ADD ITEM
state = reducer(state, addItem(1, "Baseball Bat", 89.99, "Aluminum bat", 1));
console.log("ADD ITEM:", state);

// UPDATE ITEM
state = reducer(state, updateItem(1, 3));
console.log("UPDATE ITEM:", state);

// DELETE ITEM
state = reducer(state, deleteItem(1));
console.log("DELETE ITEM:", state);
