import React from 'react';

const Contact = () => {
    return (
        <section id="contact" className="py-20 px-5 bg-gray-50">
            <h3 className="text-3xl font-bold text-center mb-10">Contact Me</h3>
            <form className="max-w-lg mx-auto bg-white shadow rounded-2xl p-6 flex flex-col gap-4">
                <input type="text" placeholder="Your Name" className="border p-2 rounded focus:outline-indigo-600" />
                <input type="email" placeholder="Your Email" className="border p-2 rounded focus:outline-indigo-600" />
                <textarea placeholder="Your Message" className="border p-2 rounded h-32 focus:outline-indigo-600"></textarea>
                <button className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700">Send Message</button>
            </form>
            <div className="text-center mt-8 text-gray-600">
                <p>Email: masum.dev@gmail.com</p>
                <p>Phone: +8801XXXXXXXXX</p>
                <div className="flex justify-center gap-4 mt-2">
                    <a href="#" className="hover:text-indigo-600">LinkedIn</a>
                    <a href="#" className="hover:text-indigo-600">GitHub</a>
                </div>
            </div>
        </section>
    );
};

export default Contact;