import {configureStore} from '@reduxjs/toolkit'
import cartReducer from '../src/feature/cart/cart'

export const store = configureStore({
    reducer: {
        cart: cartReducer
    }
})