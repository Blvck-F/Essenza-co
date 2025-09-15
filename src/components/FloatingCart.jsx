import React, { useState } from 'react'
import { useCart } from '../context/CartContext'

export default function FloatingCart() {
  const { cartItems, clearCart } = useCart()
  const [isOpen, setIsOpen] = useState(false)

  const handleWhatsApp = () => {
    const message = cartItems.map(item => `- ${item.name} (${item.price})`).join('\n')
    const whatsappLink = `https://wa.me/221771234567?text=${encodeURIComponent(`Bonjour, je souhaite commander :\n${message}`)}`
    window.open(whatsappLink, '_blank')
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative bg-[#DA627D] text-white px-4 py-3 cursor-pointer rounded-full shadow-lg hover:bg-[#c3506a] transition"
      >
        <i className="ri-shopping-cart-2-fill text-xl"></i>
        {cartItems.length > 0 && (
          <span className="absolute -top-1 -right-1 bg-white text-[#DA627D] text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
            {cartItems.length}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute bottom-16 right-0 bg-white shadow-lg rounded-md w-80 p-4 max-h-96 overflow-y-auto">
          <h3 className="text-lg font-bold mb-3 text-gray-800">Votre panier</h3>
          {cartItems.length === 0 ? (
            <p className="text-sm text-gray-500">Aucun article ajouté.</p>
          ) : (
            <>
              <ul className="space-y-2">
                {cartItems.map((item, idx) => (
                  <li key={idx} className="border-b pb-2">
                    <p className="font-semibold">{item.name}</p>
                    <p className="text-sm text-gray-600">{item.price}</p>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-col gap-2">
                <button
                  onClick={handleWhatsApp}
                  className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
                >
                  Commander via WhatsApp
                </button>
                <button
                  onClick={clearCart}
                  className="text-sm text-red-500 hover:underline"
                >
                  Vider le panier
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  )
}
