import React from "react";
import { useOutletContext } from "react-router-dom";
import { X, ShoppingCart, Trash2 } from "lucide-react";

function Cart({isCartOpen, setIsCartOpen, cart, ondeleteCart}) {


  if (!isCartOpen) {
    return null;
  }


  return (

    <div className="fixed inset-0 z-110">


      <div
        className="absolute inset-0 bg-black/50"
        onClick={() => setIsCartOpen(false)}
      />



      <div
        className="
          absolute
          right-0
          top-0
          h-full
          w-full
          sm:w-400px
          bg-white
          shadow-2xl
          p-5
          overflow-y-auto
        "
      >


        <div className="flex items-center justify-between border-b pb-4">

          <div className="flex items-center gap-2">

            <ShoppingCart />

            <h1 className="text-xl font-bold">
              Welcome To Our Cart
            </h1>

          </div>


          <button
            onClick={() => setIsCartOpen(false)}
            className="p-2 rounded-full hover:bg-gray-100"
          >

            <X />

          </button>

        </div>



        <div className="mt-5">

          {cart.length === 0 ? (

            <div className="text-center py-10">

              <p className="text-gray-500">
                Your cart is empty
              </p>

            </div>

          ) : (

            <div className="space-y-4">

              {cart.map((item) => (
              
               
                <div
                  key={item.id}
                  className="flex gap-4 border-b pb-4"
                >

                  

             
                  <div>

                    <h2 className="font-bold">
                      {item.airline}
                    </h2>

                    <p className="text-gray-500">
                      PKR  {item.price_pkr}
                    </p>

                    <p className="text-sm">
                      Quantity: {item.quantity}
                    </p>
                    
                  </div>
                  <div className="">
                    <Trash2 onClick={()=>ondeleteCart(item.id)}/>
                  </div>

                </div>

              ))}

            </div>

          )}

        </div>

      </div>

    </div>

  );
}

export default Cart;