import React from 'react';

const Navbar = () => {
    return (
        <nav className="fixed top-0 w-full bg-white shadow-md z-50">
            <div className="container mx-auto flex justify-between items-center p-4">
                <h1 className="text-2xl font-bold text-indigo-600">Masum.dev</h1>
                <ul className="hidden md:flex gap-6 text-gray-700 font-medium">
                    {["Home", "About", "Skills", "Projects", "Contact"].map((link) => (
                        <li key={link}>
                            <a href={`#${link.toLowerCase()}`} className="hover:text-indigo-600 transition">
                                {link}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;