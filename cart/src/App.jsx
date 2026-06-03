// import { useState } from "react";

// function Cart(){
//   const [cart, setCart]= useState([
//     {id: 1, name: 'Shirt', price: 20, quantity: 1},
//     {id: 2, name: 'Skirt', price: 50, quantity: 3}
//     const update
//   ])
//   return(
//     <div>
//       <p>
//         {cart.map((s)=> {
//           <span>{s}</span>
//         })}
//       </p>
//     </div>
//   )
// }

// export default function App() {
//   return (
//     <>
//     <Cart/>
//     </>
//   )
// }

import { useState } from 'react';

const ShoppingCart = () => {
  // 1. Structure state as an array of objects
  const [cart, setCart] = useState([
    { id: 1, name: 'T-Shirt', price: 20, quantity: 0 },
    { id: 2, name: 'Sneakers', price: 80, quantity: 1 },
  ]);

  // 2. Update quantity safely using map()
  const updateQuantity = (id, amount) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        // Prevent negative quantities
        const newQuantity = item.quantity + amount;
        return { ...item, quantity: newQuantity < 1 ? 1 : newQuantity };
      }
      return item; // Leave other items exactly as they are
    }));
  };

  // 3. Calculate total price correctly using reduce()
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Your Cart</h2>
      {cart.map(item => (
        <div key={item.id} className="flex justify-between items-center mb-2 p-2 border-b">
          <div>
            <p className="font-semibold">{item.name}</p>
            <p className="text-gray-600">${item.price} each</p>
          </div>
          
          {/* Controls for individual item */}
          <div className="flex items-center gap-3">
            <button 
              className="px-2 py-1 bg-gray-200 rounded"
              onClick={() => updateQuantity(item.id, -1)}
            >
              -
            </button>
            <span className="font-bold">{item.quantity}</span>
            <button 
              className="px-2 py-1 bg-gray-200 rounded"
              onClick={() => updateQuantity(item.id, 1)}
            >
              +
            </button>
            <p className="w-16 text-right font-medium">${item.price * item.quantity}</p>
          </div>
        </div>
      ))}

      <div className="mt-4 text-right font-bold text-lg">
        Total: ${totalPrice}
      </div>
    </div>
  );
};

export default ShoppingCart;
