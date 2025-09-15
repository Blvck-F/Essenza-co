import React from 'react'

export default function About() {
  return (
    <section className="w-full bg-white py-12 px-4">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-10">
        {/* Texte */}
        <div className="flex-1">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">
            À propos de <span className="text-[#DA627D]">Essenza & Co</span>
          </h2>
          <p className="text-gray-600 text-base leading-relaxed">
            Essenza & Co est bien plus qu'une simple boutique. C’est un univers dédié à la beauté, à l'élégance et aux petits détails qui font toute la différence. Nous sélectionnons avec soin des produits tels que des parfums, des montres, des boucles d’oreilles, et des senteurs d’ambiance, afin de sublimer votre quotidien.
          </p>
        </div>
      </div>
    </section>
  )
}
