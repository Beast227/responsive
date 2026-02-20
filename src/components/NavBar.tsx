"use client"
import { Hamburger, HamburgerIcon, HamIcon, Menu, X } from "lucide-react";
import Image from "next/image"
import { useState } from "react"


function NavBar() {

    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen((prev) => !prev)
    }

    return (
        <nav className="flex text-xl items-center justify-between px-10 py-4">
            <div className="flex items-center gap-2">
                <p className="font-bold text-gray-700 text-2xl">lobe</p>
                <Image src="/pop.png" alt="image" height={32} width={32} />
            </div>

            <div className="hidden lg:gap-17 sm:gap-6 md:flex gap-10 text-gray-800">
                <button className="hover:text-neutral-500 cursor-pointer transition-all duration-500">Overview</button>
                <button className="hover:text-neutral-500 cursor-pointer transition-all duration-500">Examples</button>
                <button className="hover:text-neutral-500 cursor-pointer transition-all duration-500">Tour</button>
                <button className="hover:text-neutral-500 cursor-pointer transition-all duration-500">Blog</button>
                <button className="hover:text-neutral-500 cursor-pointer transition-all duration-500">Help</button>
            </div>

            <button className="hidden md:block bg-[#04ddb2] rounded-3xl p-3 px-6 font-bold cursor-pointer hover:bg-[#1ea389] transition-all duration-500">Download</button>


            {/* Hamburger Icon */}
            <button
                className="md:hidden text-2xl text-gray-800 font-bold rounded-lg relative"
                onClick={toggleMenu}
            >
                {
                    isOpen ? (
                        <X />
                    ) : (
                        <Menu />
                    )
                }

            </button>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="flex flex-col text-[#077c65] gap-4 items-center absolute top-14 right-3 bg-[#56f1d2]/50 backdrop-blur-md rounded-4xl p-3">

                    <button>Overview</button>
                    <button>Examples</button>
                    <button>Tour</button>
                    <button>Blog</button>
                    <button>Help</button>
                    <button className="bg-[#04ddb2] rounded-3xl p-3 px-6 font-bold text-white">Download</button>
                </div>
            )}
        </nav>
    )
}

export default NavBar