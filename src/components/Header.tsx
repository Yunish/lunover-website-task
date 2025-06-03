"use client";
import BurgerIcon from "@/icons/BurgerIcon";
import CloseIcon from "@/icons/CloseIcon";
import Link from "next/link";
import { useState } from "react";

function Header() {
    const [isOpen, setIsOpen] = useState<boolean>(false);
    return (
        <header className="relative text-white">
            <div
                className=" bg-black bg-no-repeat bg-right bg-cover"
            >
                <div className="absolute inset-0 w-full h-full">
                    <div
                        className="w-full h-full bg-cover bg-center"
                        style={{ backgroundImage: "url('/bgdropimg.jpg')", transform: "rotate(149deg)" }}
                    />
                </div>
                <section className="container mx-auto p-4 lg:p-6 flex justify-between items-center lg:items-start">
                    <Link href="/" className="text-lg lg:text-2xl leading-[125%] tracking-[-0.5%] font-bold">
                        FRI ENTRÉ
                    </Link>

                    <div className="hidden lg:block text-2xl leading-[125%] tracking-[-0.5%] font-bold uppercase text-center">
                        <p>KULTUR</p>
                        <p>FESTIVALEN</p>
                        <p className="text-sm font-semibold tracking-wide">13–17/8 2025</p>
                    </div>

                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="bg-black rounded-full p-2"
                        aria-label="Toggle Menu"
                    >
                        {isOpen ? (
                            <BurgerIcon />
                        ) : (
                            <CloseIcon />
                        )}
                    </button>
                </section>
            </div>


            {isOpen && (
                <nav className="bg-gray-700 h-screen">
                    <ul className="flex flex-col items-start space-y-2 p-4 text-sm">
                        <li><Link href="/about" onClick={() => setIsOpen(false)}>About</Link></li>
                        <li><Link href="/services" onClick={() => setIsOpen(false)}>Services</Link></li>
                        <li><Link href="/contact" onClick={() => setIsOpen(false)}>Contact</Link></li>
                    </ul>
                </nav>
            )}
        </header>
    )
}

export default Header