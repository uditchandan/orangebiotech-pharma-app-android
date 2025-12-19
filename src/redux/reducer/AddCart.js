import AsyncStorage from '@react-native-async-storage/async-storage';
import {createSlice} from '@reduxjs/toolkit';

export const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
  },
  reducers: {
    addToCart: (state, action) => {
      const {id, title, price, image} = action.payload;
      const existingItem = state.items.find(item => item.id === id);

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({id, title, price, quantity: 1, image});
      }
      AsyncStorage.setItem('cart', JSON.stringify(state.items));
    },
    removeFromCart: (state, action) => {
      const {id} = action.payload;
      state.items = state.items.filter(item => item.id !== id);
      AsyncStorage.setItem('cart', JSON.stringify(state.items));
    },
    incrementQuantity: (state, action) => {
      const {id} = action.payload;
      const item = state.items.find(item => item.id === id);
      if (item) {
        item.quantity += 1;
      }
      AsyncStorage.setItem('cart', JSON.stringify(state.items));
    },
    decrementQuantity: (state, action) => {
      const {id} = action.payload;
      const item = state.items.find(item => item.id === id);
      if (item && item.quantity > 1) {
        item.quantity -= 1;
      } else {
        // If quantity is 1, remove the item from the cart
        state.items = state.items.filter(item => item.id !== id);
      }
      AsyncStorage.setItem('cart', JSON.stringify(state.items));
    },
    loadCartFromStorage: (state, action) => {
      const cartData = action.payload;
      if (cartData && Array.isArray(cartData)) {
        state.items = cartData;
      }
    },
  },
});
export const {addToCart, removeFromCart, incrementQuantity, decrementQuantity, loadCartFromStorage,} =
  cartSlice.actions;

export default cartSlice.reducer;
