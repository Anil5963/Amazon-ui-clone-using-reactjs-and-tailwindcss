import { createSlice } from "@reduxjs/toolkit";

const savedCart = JSON.parse(localStorage.getItem("carts")) || [];

const initialState = {
    carts: savedCart
};

export const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        updateCart: (state, action) => {
            const item = action.payload;
            const existingItem = state.carts.find(i => i.id === item.id);

            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                state.carts.push({ ...item, quantity: 1 });
            }

            localStorage.setItem("carts", JSON.stringify(state.carts));
        },

        removeFromCart: (state, action) => {
            state.carts = state.carts.filter(i => i.id !== action.payload);
            localStorage.setItem("carts", JSON.stringify(state.carts));
        },

        increaseQuantity: (state, action) => {
            const item = state.carts.find(i => i.id === action.payload);
            if (item) item.quantity += 1;
            localStorage.setItem('carts', JSON.stringify(state.carts));
        },

        decreaseQuantity: (state, action) => {
            const item = state.carts.find(i => i.id === action.payload);
            if (item && item.quantity > 1) item.quantity -= 1;
            localStorage.setItem('carts', JSON.stringify(state.carts));
        },

    }
});

export const { updateCart, removeFromCart, increaseQuantity, decreaseQuantity } = cartSlice.actions;
export default cartSlice.reducer;
