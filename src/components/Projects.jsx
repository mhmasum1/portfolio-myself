import React from 'react';

const Projects = () => {
    const projects = [
        {
            title: 'GreenPulse Dashboard',
            desc: 'Smart electricity usage dashboard with tips.',
            demo: '#',
            code: '#'
        },
        {
            title: 'Mango E-commerce Site',
            desc: 'Online mango selling website with product pages.',
            demo: '#',
            code: '#'
        },
        {
            title: 'Smart Irrigation IoT',
            desc: 'Automated irrigation system using sensors.',
            demo: '#',
            code: '#'
        }
    ];
    return (
        <section id="projects" className="py-20 px-5 container mx-auto">
            <h3 className="text-3xl font-bold text-center mb-10">Projects</h3>
            <div className="grid md:grid-cols-3 gap-8">
                {projects.map((project) => (
                    <div key={project.title} className="bg-white shadow rounded-2xl p-5 hover:shadow-xl transition transform hover:-translate-y-1">
                        <h4 className="text-xl font-semibold mb-2">{project.title}</h4>
                        <p className="text-gray-600 mb-4">{project.desc}</p>
                        <div className="flex gap-3">
                            <a href={project.demo} className="bg-indigo-600 text-white px-3 py-1 rounded hover:bg-indigo-700">Live</a>
                            <a href={project.code} className="bg-gray-200 px-3 py-1 rounded hover:bg-gray-300">Code</a>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Projects;