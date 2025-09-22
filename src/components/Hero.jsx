import React from 'react';

const Hero = () => {
    return (
        <section id="home" className="h-screen flex flex-col justify-center items-center text-center bg-gradient-to-r from-indigo-50 to-indigo-100 px-4">
            <h2 className="text-4xl md:text-6xl font-extrabold mb-4">
                Hi, I'm <span className="text-indigo-600">Masum</span>
            </h2>
            <p className="text-lg text-gray-700 max-w-xl mb-6">
                A passionate Junior Web Developer focused on building modern and user-friendly web applications.
            </p>
            <div className="flex gap-4">
                <a href="#projects" className="bg-indigo-600 text-white px-5 py-2 rounded-2xl shadow hover:bg-indigo-700 transition">
                    View My Work
                </a>
                <a href="#contact" className="bg-gray-200 px-5 py-2 rounded-2xl hover:bg-gray-300 transition">
                    Hire Me
                </a>
            </div>
        </section>
    );
};

export default Hero;