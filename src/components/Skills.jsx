import React from 'react';

const Skills = () => {
    const skills = [
        "HTML", "CSS", "Tailwind CSS", "JavaScript", "React", "Node.js", "Git", "GitHub"
    ];
    return (
        <section id="skills" className="py-20 bg-gray-50 px-5">
            <h3 className="text-3xl font-bold text-center mb-10">Skills</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center max-w-4xl mx-auto">
                {skills.map(skill => (
                    <div key={skill} className="bg-white rounded-xl shadow p-6 hover:shadow-lg transition transform hover:-translate-y-1">
                        <p className="font-medium text-gray-700">{skill}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Skills;