import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, increaseQuantity, decreaseQuantity } from '../../feature/cart/cart';

function Cart() {
  const carts = useSelector(state => state.cart.carts);
  const dispatch = useDispatch();
  const [selectedItems, setSelectedItems] = useState([]);

  const handleCheckboxChange = (itemId) => {
    setSelectedItems(prev =>
      prev.includes(itemId)
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const deleteCartItems = () => {
    selectedItems.forEach(id => dispatch(removeFromCart(id)));
    setSelectedItems([]);
  };

  const subtotal = carts.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className='flex w-full'>
      <div className='w-[75rem] pt-10'>
        <div className='flex flex-col h-28 justify-center gap-2 px-5'>
          <p className='text-4xl'>Shopping Cart</p>
          <p className='text-base text-blue-700 hover:text-blue-600 cursor-pointer' onClick={deleteCartItems}>
            Delete selected items
          </p>
          <p className='text-base font-bold flex justify-end mb-10'>Price</p>
        </div>

        {carts.map((item) => (
          <div key={item.id} className='flex pl-5 h-50 mb-5 px-5'>
            <div className='flex justify-center pr-3 h-full'>
              <input
                type="checkbox"
                checked={selectedItems.includes(item.id)}
                onChange={() => handleCheckboxChange(item.id)}
              />
            </div>
            <div className='h-50 w-50 flex justify-center items-center'>
              <img src={item.image} className='object-cover' alt={item.name} />
            </div>
            <div className='pl-5 w-[50rem]'>
              <p className='text-lg font-bold h-16'>{item.description} <br/> {item.name}</p>
              <p className='text-base font-bold'>by {item.company}</p>
              <p className='text-green-700 text-sm'>In Stock</p>
              <div className='mt-2 flex justify-between items-center w-24 bg-orange-700 text-white text-base font-bold px-4 py-1 rounded-2xl'>
                <p className='font-bold text-xl cursor-pointer' onClick={() => dispatch(decreaseQuantity(item.id))}>-</p>
                <p className='font-bold'>{item.quantity}</p>
                <p className='font-bold text-xl cursor-pointer' onClick={() => dispatch(increaseQuantity(item.id))}>+</p>
              </div>
            </div>
            <div className='w-[9rem] flex justify-end font-bold text-xl'>$ {item.price}</div>
          </div>
        ))}

        <div className='flex justify-end gap-1 h-16 px-5'>
          <p className='text-xl'>Subtotal:</p>
          <p className='text-xl font-bold'>$ {subtotal.toFixed(2)}</p>
        </div>
      </div>

      <div className='w-[20rem] flex flex-col pl-3 pt-5'>
        <div className='flex gap-1 h-8'>
          <p className='text-xl'>Subtotal:</p>
          <p className='text-xl font-bold'>$ {subtotal.toFixed(2)}</p>
        </div>
        <div className='flex gap-1'>
          <input type="checkbox" className='cursor-pointer' />
          <p className='text-base'>This order contains a gift</p>
        </div>
        <button className='flex justify-center items-center w-64 rounded-2xl font-bold bg-orange-700 py-2 mt-3'>
          Proceed to checkout
        </button>
      </div>
    </div>
  );
}

export default Cart;
