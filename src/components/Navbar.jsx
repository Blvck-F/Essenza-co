import React from 'react'
import Modal from './Modal'
import { useState } from 'react'

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false)
    const toggleModal = () => setIsOpen(prev => !prev)
  return (
    <nav className='flex items-center justify-between px-6 py-4 md:px-15 bg-white shadow-md'>
        <a className='p-2 text-white font-bold text-lg rounded-xl bg-[#DA627D]' href="/">Essenza & Co.</a>
        <ul className='hidden md:flex space-x-6'>
            <li><a className='font-bold text-lg text-[#DA627D] hover:text-[#DA627D]/50 duration-500' href="#home">Accueil</a></li>
            <li><a className='font-bold text-lg text-[#DA627D] hover:text-[#DA627D]/50 duration-500' href="#about">À propos</a></li>
            <li><a className='font-bold text-lg text-[#DA627D] hover:text-[#DA627D]/50 duration-500' href="#contact">Contact</a></li>
        </ul>
        <button onClick={toggleModal} className='md:hidden cursor-pointer'>
            <i className="ri-menu-3-line text-2xl"></i>
        </button>

        {/* Overlay menu mobile */}
        {isOpen && (
            <div
            className="fixed inset-0 bg-black opacity-50 z-30"
            onClick={toggleModal}
            ></div>
        )}
        <Modal isOpen={isOpen} toggleModal={toggleModal} />
    </nav>
  )
}
