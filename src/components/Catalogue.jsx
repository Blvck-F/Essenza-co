import React from 'react'
import { useNavigate } from 'react-router-dom'

import Boucle1 from '../assets/Boucle-1.png'
import Boucle2 from '../assets/Boucle-2.png'
import Montre1 from '../assets/Montre-1.webp'
import Montre2 from '../assets/Montre-2.webp'
import Montre3 from '../assets/Montre-3.webp'
import Parfum2 from '../assets/Parfum-2.webp'
import Senteur1 from '../assets/Senteur-1.webp'
import Senteur2 from '../assets/Senteur-2.webp'

const products = [
  {
    id: 1,
    name: "Boucles d'oreilles chic",
    description: "Des boucles élégantes parfaites pour toutes occasions.",
    price: "12 000 FCFA",
    image: Boucle1,
  },
  {
    id: 2,
    name: "Boucles d'oreilles modernes",
    description: "Design moderne et raffiné pour un style unique.",
    price: "15 000 FCFA",
    image: Boucle2,
  },
  {
    id: 3,
    name: "Montre en cuir classique",
    description: "Montre simple avec bracelet en cuir véritable.",
    price: "45 000 FCFA",
    image: Montre1,
  },
  {
    id: 4,
    name: "Montre sportive",
    description: "Montre robuste et sportive pour un usage quotidien.",
    price: "55 000 FCFA",
    image: Montre2,
  },
  {
    id: 5,
    name: "Montre élégante",
    description: "Montre sophistiquée pour un look raffiné.",
    price: "60 000 FCFA",
    image: Montre3,
  },
  {
    id: 6,
    name: "Parfum floral",
    description: "Parfum délicat avec notes florales pour femmes.",
    price: "20 000 FCFA",
    image: Parfum2,
  },
  {
    id: 7,
    name: "Senteur d'intérieur",
    description: "Diffusez une agréable senteur dans votre maison.",
    price: "10 000 FCFA",
    image: Senteur1,
  },
  {
    id: 8,
    name: "Senteur pour véhicule",
    description: "Parfum rafraîchissant pour voiture et espace clos.",
    price: "8 000 FCFA",
    image: Senteur2,
  },
]

export default function Catalogue() {
  const navigate = useNavigate()

  const handleClick = (productId) => {
    navigate(`/details/${productId}`)
  }

  return (
    <section className="max-w-7xl mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
        Notre Catalogue
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            onClick={() => handleClick(product.id)}
            className="cursor-pointer bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col"
            role="button"
            tabIndex={0}
            onKeyPress={(e) => {
              if (e.key === 'Enter') handleClick(product.id)
            }}
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-48 object-cover"
              loading="lazy"
            />
            <div className="p-4 flex flex-col flex-grow">
              <h3 className="text-lg font-semibold mb-2 text-gray-900">{product.name}</h3>
              <p className="text-gray-600 text-sm flex-grow">{product.description}</p>
              <p className="mt-4 font-bold text-[#DA627D]">{product.price}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
