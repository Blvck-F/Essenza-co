import React, { useState, useEffect } from 'react'
import Boucle1 from '../assets/Boucle-1.png'
import Boucle2 from '../assets/Boucle-2.png'
import Montre1 from '../assets/Montre-1.webp'
import Montre2 from '../assets/Montre-2.webp'
import Montre3 from '../assets/Montre-3.webp'
import Parfum2 from '../assets/Parfum-2.webp'
import Senteur1 from '../assets/Senteur-1.webp'
import Senteur2 from '../assets/Senteur-2.webp'

const images = [
  Boucle1,
  Boucle2,
  Montre1,
  Montre2,
  Montre3,
  Parfum2,
  Senteur1,
  Senteur2
]

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      )
    }, 3000)

    return () => clearInterval(interval)
  }, [currentIndex])

  return (
    <div className="w-full flex flex-col items-center gap-4 my-8 px-4">
      <div className="w-full max-w-[500px] h-[280px] overflow-hidden rounded-2xl bg-white">
        <img
          src={images[currentIndex]}
          alt={`Slide ${currentIndex}`}
          className="w-full h-full object-cover transition-all duration-700 ease-in-out"
        />
      </div>

      <div className="text-center max-w-[500px]">
        <h2 className="text-xl font-semibold text-gray-800 mb-2">
          Découvrez l'élégance au quotidien
        </h2>
        <p className="text-gray-600 text-sm leading-relaxed">
          Des montres raffinées, des parfums captivants et des accessoires tendance sélectionnés avec soin. Essenza & Co vous accompagne pour sublimer chaque instant.
        </p>
      </div>
    </div>
  )
}
