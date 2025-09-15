// src/pages/Details.jsx

import React from 'react'
import { useParams } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import products from '../data/products'

export default function Details() {
  const { id } = useParams()
  const { addToCart } = useCart()

  // Rechercher le produit correspondant à l'ID
  const product = products.find((p) => p.id === Number(id))

  if (!product) {
    return (
      <div className="text-center py-20 text-gray-600">
        <h2 className="text-2xl font-semibold">Produit non trouvé</h2>
        <p>Le produit avec l'identifiant <strong>{id}</strong> n'existe pas.</p>
      </div>
    )
  }

  return (
    <section className="max-w-5xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Image */}
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-auto max-h-[500px] object-contain rounded-lg shadow"
        />

        {/* Détails */}
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-4">{product.name}</h1>
          <p className="text-gray-600 mb-4">{product.description}</p>
          <p className="text-2xl font-semibold text-[#DA627D] mb-6">{product.price}</p>

          <button
            onClick={() => addToCart(product)}
            className="bg-[#DA627D] text-white px-6 py-3 rounded hover:bg-[#c3506a] transition duration-300"
          >
            Ajouter au panier
          </button>
        </div>
      </div>
    </section>
  )
}
