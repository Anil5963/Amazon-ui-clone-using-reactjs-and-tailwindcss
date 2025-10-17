import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import Layout from './Layout.jsx'
import Cart from './component/cart/Cart.jsx'
import Home from './component/Home/Home.jsx'
import Product from './component/productlisting/Product.jsx'
import { Provider } from 'react-redux'
import { store } from './store.js'

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element= {<Layout />}>
      <Route path='' element = {<Home />}/>
      <Route path = "product" element = {<Product />} />
      <Route path = "cart" element = {<Cart />} />
    </Route>
  )
)

createRoot(document.getElementById('root')).render(
  <Provider store = {store}>
    <RouterProvider router = {router} />
  </Provider>,
)
